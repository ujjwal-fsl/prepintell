import { supabase } from '../lib/supabase';
import { Test } from '../types';

export const testsService = {
  async getTests(userId: string): Promise<Test[]> {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async addTest(userId: string, testData: Omit<Test, 'id' | 'user_id' | 'created_at'>): Promise<Test> {
    const { data, error } = await supabase
      .from('tests')
      .insert({
        user_id: userId,
        ...testData
      })
      .select()
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async deleteTest(userId: string, testId: string): Promise<void> {
    const { error } = await supabase
      .from('tests')
      .delete()
      .eq('id', testId)
      .eq('user_id', userId);

    if (error) throw error;
  }
};
