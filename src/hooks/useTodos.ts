import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { todosService } from '../services/todosService';
import { Todo, TodoFormData } from '../types';

export function useTodos() {
  const { user } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await todosService.getTodos(user.id);
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load todos');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = useCallback(async (formData: TodoFormData) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      const newTodo = await todosService.addTodo(user.id, formData.text, formData.type);
      setTodos(prev => [newTodo, ...prev]);
      return newTodo;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add todo');
      throw err;
    }
  }, [user]);

  const toggleTodo = useCallback(async (todoId: string, skipSync = false) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      const updated = await todosService.toggleTodo(user.id, todoId, skipSync);
      setTodos(prev => prev.map(t => t.id === todoId ? updated : t));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo');
      throw err;
    }
  }, [user]);

  const completeTestTodo = useCallback(async (todoId: string, score: number, maxScore: number) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      const updated = await todosService.completeTestTodo(user.id, todoId, score, maxScore);
      setTodos(prev => prev.map(t => t.id === todoId ? updated : t));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to complete test todo');
      throw err;
    }
  }, [user]);

  const deleteTodo = useCallback(async (todoId: string) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      await todosService.deleteTodo(user.id, todoId);
      setTodos(prev => prev.filter(t => t.id !== todoId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete todo');
      throw err;
    }
  }, [user]);

  const activeTodos = todos.filter(t => !t.completed).slice(0, 5);

  return {
    todos,
    activeTodos,
    loading,
    error,
    addTodo,
    toggleTodo,
    completeTestTodo,
    deleteTodo,
    refetch: fetchTodos
  };
}
