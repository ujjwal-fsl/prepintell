import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from './useAuth';
import { chaptersService } from '../services/chaptersService';
import { revisionsService } from '../services/revisionsService';
import { todosService } from '../services/todosService';
import { ChapterWithProgress, Subject, SubjectProgressData } from '../types';

export function useChapters() {
  const { user } = useAuth();
  const [chapters, setChapters] = useState<ChapterWithProgress[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch subjects ALWAYS
      const subjectsData = await chaptersService.getSubjects();

      let chaptersData: ChapterWithProgress[] = [];

      // Fetch chapters ONLY if user exists
      if (user) {
        chaptersData = await chaptersService.getChaptersWithProgress(user.id);
      }

      console.log('User:', user);
      console.log('Subjects:', subjectsData);
      console.log('Chapters:', chaptersData);

      setSubjects(subjectsData);
      setChapters(chaptersData);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateProgress = useCallback(async (
    chapterId: string, 
    field: 'theory_done' | 'pyq_done', 
    value: boolean
  ) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      await chaptersService.updateChapterProgress(user.id, chapterId, field, value);
      
      // Optimistic update
      setChapters(prev => prev.map(ch => {
        if (ch.id !== chapterId) return ch;
        
        const existingProgress = ch.progress || {
          id: '',
          chapter_id: chapterId,
          user_id: user.id,
          theory_done: false,
          pyq_done: false,
          updated_at: new Date().toISOString()
        };
        
        return {
          ...ch,
          progress: {
            ...existingProgress,
            [field]: value,
            updated_at: new Date().toISOString()
          }
        };
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update progress');
      throw err;
    }
  }, [user]);

  const markRevisedToday = useCallback(async (chapterId: string) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      await revisionsService.addRevision(user.id, chapterId);
      
      // Update local state
      setChapters(prev => prev.map(ch => 
        ch.id === chapterId 
          ? { ...ch, revised_today: true, revision_count: (ch.revision_count || 0) + 1, last_revised_at: new Date().toISOString() }
          : ch
      ));

      // Complete matching revise todos
      const chapter = chapters.find(c => c.id === chapterId);
      if (chapter) {
        const activeTodos = await todosService.getTodos(user.id);
        const matchingTodo = activeTodos.find(t => 
          t.type === 'revise' && 
          !t.completed && 
          t.text.toLowerCase().includes(chapter.name.toLowerCase())
        );
        
        if (matchingTodo) {
          await todosService.toggleTodo(user.id, matchingTodo.id, true);
        }
      }
    } catch (err) {
      // Already revised today is not an error we want to show
      if (err instanceof Error && err.message.includes('Already revised')) {
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to mark revision');
      throw err;
    }
  }, [user, chapters]);

  const subjectProgress = useMemo((): SubjectProgressData[] => {
    return subjects.map(subject => {
      const subjectChapters = chapters.filter(c => c.subject_id === subject.id);
      
      if (subjectChapters.length === 0) {
        return { ...subject, progress: 0, total_chapters: 0, completed_chapters: 0 };
      }
      
      const totalProgress = subjectChapters.reduce((sum, ch) => {
        if (!ch.progress) return sum;
        const p = ((ch.progress.theory_done ? 1 : 0) + (ch.progress.pyq_done ? 1 : 0)) / 2 * 100;
        return sum + p;
      }, 0);
      
      const avgProgress = Math.round(totalProgress / subjectChapters.length);
      const completedCount = subjectChapters.filter(c => {
        if (!c.progress) return false;
        return c.progress.theory_done && c.progress.pyq_done;
      }).length;
      
      return {
        ...subject,
        progress: avgProgress,
        total_chapters: subjectChapters.length,
        completed_chapters: completedCount
      };
    });
  }, [subjects, chapters]);

  return {
    chapters,
    subjects,
    loading,
    error,
    subjectProgress,
    updateProgress,
    markRevisedToday,
    refetch: fetchData
  };
}
