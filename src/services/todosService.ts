import { supabase } from '../lib/supabase';
import { Todo, TodoType } from '../types';

export const todosService = {
  async getTodos(userId: string): Promise<Todo[]> {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getActiveTodos(userId: string): Promise<Todo[]> {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', userId)
      .eq('completed', false)
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) throw error;
    return data || [];
  },

  async addTodo(userId: string, text: string, type: TodoType = 'normal'): Promise<Todo> {
    const { data, error } = await supabase
      .from('todos')
      .insert({
        user_id: userId,
        text,
        type,
        completed: false
      })
      .select()
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async toggleTodo(userId: string, todoId: string, skipSync = false): Promise<Todo> {
    // Get current state first
    const { data: current } = await supabase
      .from('todos')
      .select('completed, type, text, score')
      .eq('id', todoId)
      .eq('user_id', userId)
      .maybeSingle();

    if (!current) throw new Error('Todo not found');

    const newCompleted = !current.completed;

    const updates: Record<string, any> = {
      completed: newCompleted,
      completed_at: newCompleted ? new Date().toISOString() : null
    };

    // If completing a test-type todo without score, we don't auto-complete
    if (current.type === 'test' && newCompleted && !current.score) {
      return current as Todo;
    }

    const { data, error } = await supabase
      .from('todos')
      .update(updates)
      .eq('id', todoId)
      .eq('user_id', userId)
      .select()
      .maybeSingle();

    if (error) throw error;

    // Auto-sync: if completing a revise task, trigger revision log creation
    if (!skipSync && newCompleted && current.type === 'revise') {
      // This will be handled by the hook calling this service
    }

    return data;
  },

  async completeTestTodo(
    userId: string, 
    todoId: string, 
    score: number, 
    maxScore: number
  ): Promise<Todo> {
    const { data, error } = await supabase
      .from('todos')
      .update({
        completed: true,
        score,
        max_score: maxScore,
        completed_at: new Date().toISOString()
      })
      .eq('id', todoId)
      .eq('user_id', userId)
      .select()
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async deleteTodo(userId: string, todoId: string): Promise<void> {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', todoId)
      .eq('user_id', userId);

    if (error) throw error;
  }
};
