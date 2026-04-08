import { supabase } from '../lib/supabase';
import { RevisionLog } from '../types';

export const revisionsService = {
  async getRevisions(userId: string, limit = 100): Promise<RevisionLog[]> {
    const { data, error } = await supabase
      .from('revision_logs')
      .select('*')
      .eq('user_id', userId)
      .order('revised_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  },

  async getRevisionsByChapter(userId: string, chapterId: string): Promise<RevisionLog[]> {
    const { data, error } = await supabase
      .from('revision_logs')
      .select('*')
      .eq('user_id', userId)
      .eq('chapter_id', chapterId)
      .order('revised_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getRevisionCount(userId: string, chapterId: string): Promise<number> {
    const { count, error } = await supabase
      .from('revision_logs')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('chapter_id', chapterId);

    if (error) throw error;
    return count || 0;
  },

  async addRevision(
    userId: string, 
    chapterId: string, 
    notes: string = ''
  ): Promise<RevisionLog> {
    const today = new Date().toISOString().split('T')[0];
    
    // Check if already revised today
    const { data: existing } = await supabase
      .from('revision_logs')
      .select('id')
      .eq('user_id', userId)
      .eq('chapter_id', chapterId)
      .gte('revised_at', today)
      .limit(1)
      .maybeSingle();

    if (existing) {
      throw new Error('Already revised this chapter today');
    }

    const { data, error } = await supabase
      .from('revision_logs')
      .insert({
        user_id: userId,
        chapter_id: chapterId,
        notes,
        revised_at: new Date().toISOString()
      })
      .select()
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async getRecentRevisions(userId: string, days: number = 30): Promise<RevisionLog[]> {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
    
    const { data, error } = await supabase
      .from('revision_logs')
      .select('*')
      .eq('user_id', userId)
      .gte('revised_at', since)
      .order('revised_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }
};
