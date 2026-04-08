import { supabase } from '../lib/supabase';
import { Exam } from '../types';

export const examsService = {
  async getExams(userId: string): Promise<Exam[]> {
    const { data, error } = await supabase
      .from('exams')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async getNearestFutureExam(userId: string): Promise<Exam | null> {
    const now = new Date().toISOString();
    
    const { data, error } = await supabase
      .from('exams')
      .select('*')
      .eq('user_id', userId)
      .gt('date', now)
      .order('date', { ascending: true })
      .limit(1)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async addExam(userId: string, examData: Omit<Exam, 'id' | 'user_id' | 'created_at'>): Promise<Exam> {
    const { data, error } = await supabase
      .from('exams')
      .insert({
        user_id: userId,
        ...examData
      })
      .select()
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async deleteExam(userId: string, examId: string): Promise<void> {
    const { error } = await supabase
      .from('exams')
      .delete()
      .eq('id', examId)
      .eq('user_id', userId);

    if (error) throw error;
  }
};
