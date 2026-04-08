import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { revisionsService } from '../services/revisionsService';
import { RevisionLog } from '../types';

export function useRevisions() {
  const { user } = useAuth();
  const [revisions, setRevisions] = useState<RevisionLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterChapter, setFilterChapter] = useState<string>('all');

  const fetchRevisions = useCallback(async (chapterId?: string) => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      
      let data: RevisionLog[];
      if (chapterId && chapterId !== 'all') {
        data = await revisionsService.getRevisionsByChapter(user.id, chapterId);
      } else {
        data = await revisionsService.getRevisions(user.id, 200);
      }
      
      setRevisions(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load revisions');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchRevisions(filterChapter);
  }, [fetchRevisions, filterChapter]);

  const stats = {
    total: revisions.length,
    thisWeek: revisions.filter(r => {
      const diff = (Date.now() - new Date(r.revised_at).getTime()) / 86400000;
      return diff <= 7;
    }).length,
    thisMonth: revisions.filter(r => {
      const diff = (Date.now() - new Date(r.revised_at).getTime()) / 86400000;
      return diff <= 30;
    }).length,
    uniqueChapters: new Set(revisions.map(r => r.chapter_id)).size
  };

  return {
    revisions,
    filterChapter,
    setFilterChapter,
    loading,
    error,
    stats,
    refetch: fetchRevisions
  };
}
