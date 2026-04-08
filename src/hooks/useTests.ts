import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { testsService } from '../services/testsService';
import { Test, TestFormData } from '../types';

export function useTests() {
  const { user } = useAuth();
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTests = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await testsService.getTests(user.id);
      setTests(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tests');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchTests();
  }, [fetchTests]);

  const addTest = useCallback(async (formData: TestFormData) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      const newTest = await testsService.addTest(user.id, {
        name: formData.name,
        score: formData.score,
        max_score: formData.max_score,
        subject: formData.subject,
        date: new Date().toISOString()
      });
      setTests(prev => [newTest, ...prev]);
      return newTest;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add test');
      throw err;
    }
  }, [user]);

  const stats = {
    total: tests.length,
    average: tests.length > 0 
      ? Math.round(tests.reduce((sum, t) => sum + (t.score / t.max_score * 100), 0) / tests.length)
      : 0,
    best: tests.length > 0 
      ? Math.max(...tests.map(t => Math.round(t.score / t.max_score * 100)))
      : 0
  };

  return {
    tests,
    loading,
    error,
    stats,
    addTest,
    refetch: fetchTests
  };
}
