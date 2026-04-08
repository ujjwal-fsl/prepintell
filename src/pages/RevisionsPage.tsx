import PageContainer from '../components/layout/PageContainer';
import { useRevisions } from '../hooks/useRevisions';
import { useChapters } from '../hooks/useChapters';
import Card from '../components/ui/Card';
import Select from '../components/ui/Select';

import Icon from '../components/ui/Icon';
import { useState, useMemo } from 'react';

export default function RevisionsPage() {
  const { revisions, stats, loading } = useRevisions();
  const { chapters, subjects } = useChapters();
  const [selectedSubject, setSelectedSubject] = useState('all');

  const getChapterName = (chapterId: string) => {
    return chapters.find(c => c.id === chapterId)?.name || 'Unknown';
  };

  const getSubjectFromChapter = (chapterId: string) => {
    const chapter = chapters.find(c => c.id === chapterId);
    if (!chapter) return null;
    return subjects.find(s => s.id === chapter.subject_id);
  };

  const chapterMap = useMemo(() => {
    const map = new Map();
    chapters.forEach(c => map.set(c.id, c));
    return map;
  }, [chapters]);

  const filteredRevisions = useMemo(() => {
    return revisions.filter(revision => {
      if (selectedSubject === 'all') return true;
      const chapter = chapterMap.get(revision.chapter_id);
      return chapter?.subject_id === selectedSubject;
    });
  }, [revisions, selectedSubject, chapterMap]);

  const groupedByDate = useMemo(() => {
    const groups: Record<string, typeof revisions> = {};
    filteredRevisions.forEach(rev => {
      const dateKey = new Date(rev.revised_at).toLocaleDateString('en-US', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
      });
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(rev);
    });
    return groups;
  }, [filteredRevisions]);

  const subjectBgColors: Record<string, string> = {
    math: 'bg-blue-100',
    physics: 'bg-amber-100',
    chemistry: 'bg-green-100'
  };

  return (
    <PageContainer 
      title="Revision History" 
      subtitle={`${stats.total} total revisions logged`}
      action={
        <Select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          options={[
            { value: 'all', label: 'All Subjects' },
            ...subjects.map(s => ({
              value: s.id,
              label: `${s.icon} ${s.name}`
            }))
          ]}
          className="w-48"
        />
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card padding="sm">
          <p className="text-sm text-surface-500 mb-1">This Week</p>
          <p className="font-display text-3xl font-bold text-surface-900">{stats.thisWeek}</p>
        </Card>
        <Card padding="sm">
          <p className="text-sm text-surface-500 mb-1">This Month</p>
          <p className="font-display text-3xl font-bold text-surface-900">{stats.thisMonth}</p>
        </Card>
        <Card padding="sm">
          <p className="text-sm text-surface-500 mb-1">Unique Chapters</p>
          <p className="font-display text-3xl font-bold text-accent">{stats.uniqueChapters}</p>
        </Card>
        <Card padding="sm">
          <p className="text-sm text-surface-500 mb-1">Avg per Day</p>
          <p className="font-display text-3xl font-bold text-success">
            {(stats.total / 30).toFixed(1)}
          </p>
        </Card>
      </div>

      {/* Timeline */}
      <Card padding="none">
        {loading ? (
          <div className="p-8 space-y-4 animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-16 bg-surface-100 rounded-xl" />
            ))}
          </div>
        ) : filteredRevisions.length === 0 ? (
          <div className="text-center py-16">
            <Icon name="refresh" size={56} className="mx-auto text-surface-300 mb-4" />
            <p className="text-surface-500 font-medium">No revisions found for this subject</p>
            <p className="text-sm text-surface-400 mt-1">Start marking chapters as revised to see history here</p>
          </div>
        ) : (
          <div className="divide-y divide-surface-100 max-h-[600px] overflow-y-auto">
            {Object.entries(groupedByDate).map(([date, revs]) => (
              <div key={date}>
                <div className="px-6 py-3 bg-surface-50 sticky top-0 z-10">
                  <p className="text-sm font-semibold text-surface-600">{date}</p>
                </div>
                <div className="divide-y divide-surface-50">
                  {revs.map((rev, idx) => {
                    const subject = getSubjectFromChapter(rev.chapter_id);
                    return (
                      <div 
                        key={rev.id} 
                        className="px-6 py-4 flex items-center gap-4 hover:bg-surface-50 transition-colors animate-fade-in-up"
                        style={{ animationDelay: `${idx * 0.03}s`, opacity: 0 }}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${
                          subjectBgColors[subject?.id || ''] || 'bg-surface-100'
                        }`}>
                          {subject?.icon || '?'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-surface-800 truncate">
                            {getChapterName(rev.chapter_id)}
                          </p>
                          <p className="text-sm text-surface-400">{subject?.name}</p>
                        </div>
                        <span className="text-sm text-surface-500 flex-shrink-0">
                          {new Date(rev.revised_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </PageContainer>
  );
}
