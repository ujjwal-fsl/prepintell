import { supabase } from '../lib/supabase';
import { Chapter, ChapterProgress, ChapterWithProgress, Subject } from '../types';

export const chaptersService = {
  async getSubjects(): Promise<Subject[]> {
    const { data, error } = await supabase
      .from('subjects')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Subjects fetch error:', error);
      return [];
    }

    return data || [];
  },

  async getChapters(): Promise<Chapter[]> {
    const { data, error } = await supabase
      .from('chapters')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async getChaptersBySubject(subjectId: string): Promise<Chapter[]> {
    const { data, error } = await supabase
      .from('chapters')
      .select('*')
      .eq('subject_id', subjectId)
      .order('order_index', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async getChapterProgress(userId: string): Promise<ChapterProgress[]> {
    const { data, error } = await supabase
      .from('chapter_progress')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;
    return data || [];
  },

  async updateChapterProgress(
    userId: string,
    chapterId: string,
    field: 'theory_done' | 'pyq_done',
    value: boolean
  ): Promise<ChapterProgress> {
    // Upsert pattern
    const { data: existing } = await supabase
      .from('chapter_progress')
      .select('id')
      .eq('user_id', userId)
      .eq('chapter_id', chapterId)
      .maybeSingle();

    if (existing) {
      const { data, error } = await supabase
        .from('chapter_progress')
        .update({ [field]: value, updated_at: new Date().toISOString() })
        .eq('id', existing.id)
        .select()
        .maybeSingle();

      if (error) throw error;
      return data;
    } else {
      const { data, error } = await supabase
        .from('chapter_progress')
        .insert({
          user_id: userId,
          chapter_id: chapterId,
          theory_done: field === 'theory_done' ? value : false,
          pyq_done: field === 'pyq_done' ? value : false
        })
        .select()
        .maybeSingle();

      if (error) throw error;
      return data;
    }
  },

  async getChaptersWithProgress(userId: string): Promise<ChapterWithProgress[]> {
    const [chapters, progressList] = await Promise.all([
      this.getChapters(),
      this.getChapterProgress(userId)
    ]);

    const progressMap = new Map(progressList.map(p => [p.chapter_id, p]));

    // Get revision counts
    const { data: revisions } = await supabase
      .from('revision_logs')
      .select('chapter_id')
      .eq('user_id', userId);

    const revisionCounts = new Map<string, number>();
    revisions?.forEach(r => {
      revisionCounts.set(r.chapter_id, (revisionCounts.get(r.chapter_id) || 0) + 1);
    });

    // Get last revision dates
    const { data: lastRevisions } = await supabase
      .from('revision_logs')
      .select('chapter_id, revised_at')
      .eq('user_id', userId)
      .order('revised_at', { ascending: false });

    const lastRevisionMap = new Map<string, string>();
    lastRevisions?.forEach(r => {
      if (!lastRevisionMap.has(r.chapter_id)) {
        lastRevisionMap.set(r.chapter_id, r.revised_at);
      }
    });

    // Check today's revisions

    const { data: todaysRevisions } = await supabase
      .from('revision_logs')
      .select('chapter_id')
      .eq('user_id', userId)
      .gte('revised_at', new Date().toISOString().split('T')[0]);

    const todaysSet = new Set(todaysRevisions?.map(r => r.chapter_id));

    return chapters.map(chapter => ({
      ...chapter,
      progress: progressMap.get(chapter.id) || null,
      revision_count: revisionCounts.get(chapter.id) || 0,
      last_revised_at: lastRevisionMap.get(chapter.id) || null,
      revised_today: todaysSet.has(chapter.id)
    }));
  }
};
