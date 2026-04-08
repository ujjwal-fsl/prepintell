import { useState, useMemo } from 'react';
import PageContainer from '../components/layout/PageContainer';
import { useChapters } from '../hooks/useChapters';
import Card from '../components/ui/Card';
import Checkbox from '../components/ui/Checkbox';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import ProgressBar from '../components/ui/ProgressBar';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';

export default function ChaptersPage() {
  const { chapters, subjects, subjectProgress, updateProgress, markRevisedToday, loading } = useChapters();
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChapters = useMemo(() => {
    console.log('Selected Subject:', selectedSubject);
    console.log('Chapters:', chapters);

    return chapters.filter(ch => {
      const matchesSubject = selectedSubject === 'all' || ch.subject_id === selectedSubject;
      const matchesSearch = ch.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSubject && matchesSearch;
    }).sort((a, b) => a.order_index - b.order_index);
  }, [chapters, selectedSubject, searchQuery]);

  const groupedChapters = useMemo(() => {
    return subjects.map(subject => ({
      subject,
      chapters: filteredChapters.filter(ch => ch.subject_id === subject.id)
    })).filter(group => group.chapters.length > 0);
  }, [subjects, filteredChapters]);

  const getLastRevisedDisplay = (lastRevisedAt: string | null | undefined) => {
    if (!lastRevisedAt) return { text: 'Never', colorClass: 'text-danger' };
    const daysDiff = Math.floor((Date.now() - new Date(lastRevisedAt).getTime()) / 86400000);
    if (daysDiff === 0) return { text: 'Today', colorClass: 'text-success' };
    if (daysDiff === 1) return { text: 'Yesterday', colorClass: 'text-success' };
    if (daysDiff <= 7) return { text: `${daysDiff} days ago`, colorClass: 'text-success' };
    if (daysDiff <= 17) return { text: `${daysDiff} days ago`, colorClass: 'text-warning' };
    return { text: `${daysDiff} days ago`, colorClass: 'text-danger' };
  };

  const getProgressPercentage = (ch: typeof chapters[number]) => {
    if (!ch.progress) return 0;
    return ((ch.progress.theory_done ? 1 : 0) + (ch.progress.pyq_done ? 1 : 0)) / 2 * 100;
  };

  if (loading) {
    return (
      <PageContainer title="Chapters" subtitle="Track your progress across all subjects">
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 bg-surface-100 rounded-2xl" />
          ))}
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer 
      title="Chapters" 
      subtitle="Track your progress across all subjects"
      action={
        <div className="flex items-center gap-3">
          <Input
            placeholder="Search chapters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-48 sm:w-64"
          />
          <Select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            options={[
              { value: 'all', label: 'All Subjects' },
              ...subjects.map(s => ({ value: s.id, label: `${s.icon} ${s.name}` }))
            ]}
            className="w-40"
          />
        </div>
      }
    >
      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {subjectProgress.map(subject => (
          <Card key={subject.id} padding="sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{subject.icon}</span>
              <span className="text-sm font-medium text-surface-600">{subject.name}</span>
            </div>
            <p className="font-display text-2xl font-bold text-surface-900">{subject.progress}%</p>
            <p className="text-xs text-surface-400 mt-1">
              {subject.completed_chapters}/{subject.total_chapters} complete
            </p>
          </Card>
        ))}
      </div>

      {/* Chapters table by subject */}
      {groupedChapters.map(group => {
        const subject = group.subject;
        const subjectChapters = group.chapters;

        return (
          <Card key={subject.id} padding="none" className="overflow-hidden">
            <div className="px-6 py-4 bg-surface-50 border-b border-surface-200 flex items-center gap-3">
              <span className="text-xl">{subject.icon}</span>
              <h3 className="font-display font-semibold text-surface-900">{subject.name}</h3>
              <Badge className="ml-auto">{subjectChapters.length} chapters</Badge>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-surface-100">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Chapter</th>
                    <th className="text-center px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Theory</th>
                    <th className="text-center px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">PYQ</th>
                    <th className="text-center px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Revisions</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Last Revised</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Progress</th>
                    <th className="text-center px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {subjectChapters.map(chapter => {
                    const lastRevised = getLastRevisedDisplay(chapter.last_revised_at);
                    const progress = getProgressPercentage(chapter);
                    
                    return (
                      <tr 
                        key={chapter.id} 
                        className="border-b border-surface-50 last:border-b-0 hover:bg-surface-50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <span className="font-medium text-surface-800">{chapter.name}</span>
                          <span className="text-xs text-surface-400 ml-2">#{chapter.order_index}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Checkbox
                            checked={chapter.progress?.theory_done || false}
                            onChange={(e) => updateProgress(chapter.id, 'theory_done', e.target.checked)}
                            aria-label={`Theory done for ${chapter.name}`}
                          />
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Checkbox
                            checked={chapter.progress?.pyq_done || false}
                            onChange={(e) => updateProgress(chapter.id, 'pyq_done', e.target.checked)}
                            aria-label={`PYQ done for ${chapter.name}`}
                          />
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-medium ${
                            (chapter.revision_count || 0) >= 3 ? 'bg-success-light text-success' :
                            (chapter.revision_count || 0) >= 1 ? 'bg-warning-light text-warning' :
                            'bg-surface-100 text-surface-500'
                          }`}>
                            {chapter.revision_count || 0}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`text-sm font-medium ${lastRevised.colorClass}`}>
                            {lastRevised.text}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <ProgressBar value={progress} size="sm" showLabel />
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Button
                            size="sm"
                            variant={chapter.revised_today ? 'secondary' : 'primary'}
                            disabled={chapter.revised_today}
                            onClick={() => markRevisedToday(chapter.id)}
                          >
                            {chapter.revised_today ? 'Done Today' : 'Mark Revised'}
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        );
      })}

      {filteredChapters.length === 0 && (
        <Card className="text-center py-12">
          <Icon name="book" size={48} className="mx-auto text-surface-300 mb-4" />
          <p className="text-surface-500">No chapters found matching your criteria</p>
        </Card>
      )}
    </PageContainer>
  );
}
