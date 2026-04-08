import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { examsService } from '../services/examsService';
import { Exam, ExamFormData } from '../types';

export function useExams() {
  const { user } = useAuth();
  const [exams, setExams] = useState<Exam[]>([]);
  const [nearestExam, setNearestExam] = useState<Exam | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchExams = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const [allExams, nearest] = await Promise.all([
        examsService.getExams(user.id),
        examsService.getNearestFutureExam(user.id)
      ]);
      
      setExams(allExams);
      setNearestExam(nearest);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load exams');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  const addExam = useCallback(async (formData: ExamFormData) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      const newExam = await examsService.addExam(user.id, {
        name: formData.name,
        date: formData.date
      });
      setExams(prev => [...prev, newExam]);
      
      // Update nearest exam if needed
      const examDate = new Date(formData.date);
      if (examDate > new Date()) {
        if (!nearestExam || examDate < new Date(nearestExam.date)) {
          setNearestExam(newExam);
        }
      }
      
      return newExam;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add exam');
      throw err;
    }
  }, [user, nearestExam]);

  return {
    exams,
    nearestExam,
    loading,
    error,
    addExam,
    refetch: fetchExams
  };
}
