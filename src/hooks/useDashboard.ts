import { useMemo } from 'react';
import { useChapters } from './useChapters';
import { useTodos } from './useTodos';
import { useExams } from './useExams';
import { FocusItem } from '../types';

export function useDashboard() {
  const { chapters, subjectProgress, loading: chaptersLoading } = useChapters();
  const { activeTodos } = useTodos();
  const { nearestExam } = useExams();

  const todaysFocus = useMemo((): FocusItem[] => {
    const items: FocusItem[] = [];
    
    // Weak chapters (not revised in 14+ days or never, but theory done)
    const weakChapters = chapters
      .filter(c => {
        if (!c.last_revised_at && c.progress?.theory_done) return true;
        if (!c.last_revised_at) return false;
        const daysSince = Math.floor(
          (Date.now() - new Date(c.last_revised_at).getTime()) / 86400000
        );
        return daysSince > 14 && c.progress?.theory_done;
      })
      .slice(0, 2);
    
    weakChapters.forEach(c => {
      items.push({ 
        type: 'weak', 
        text: `Review ${c.name}`, 
        priority: 'high',
        chapterId: c.id 
      });
    });

    // Pending tasks (non-revision tasks)
    const pendingTasks = activeTodos.filter(t => t.type !== 'revise').slice(0, 1);
    pendingTasks.forEach(t => {
      items.push({ type: 'task', text: t.text, priority: 'medium' });
    });

    // Revision suggestion (low revision count, theory done)
    const dueForRevision = chapters
      .filter(c => 
        c.last_revised_at && 
        (c.revision_count || 0) < 3 && 
        c.progress?.theory_done
      )
      .sort((a, b) => 
        new Date(a.last_revised_at!).getTime() - new Date(b.last_revised_at!).getTime()
      )
      .slice(0, 1);
    
    dueForRevision.forEach(c => {
      items.push({ 
        type: 'revision', 
        text: `Revise ${c.name} (${c.revision_count || 0}x done)`, 
        priority: 'low',
        chapterId: c.id 
      });
    });

    return items.slice(0, 3);
  }, [chapters, activeTodos]);

  const countdownDays = useMemo(() => {
    if (!nearestExam) return null;
    return Math.ceil(
      (new Date(nearestExam.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    );
  }, [nearestExam]);

  return {
    subjectProgress,
    activeTodos,
    todaysFocus,
    nearestExam,
    countdownDays,
    loading: chaptersLoading
  };
}
