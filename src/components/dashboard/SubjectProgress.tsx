import { useDashboard } from '../../hooks/useDashboard';
import Card from '../ui/Card';
import Icon from '../ui/Icon';
import ProgressBar from '../ui/ProgressBar';

export default function SubjectProgress() {
  const { subjectProgress, loading } = useDashboard();

  if (loading) {
    return (
      <Card className="animate-fade-in-up stagger-2">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-surface-100 animate-pulse" />
          <div className="h-5 w-32 bg-surface-100 rounded animate-pulse" />
        </div>
        <div className="space-y-5">
          {[1, 2, 3].map(i => (
            <div key={i} className="space-y-2">
              <div className="h-4 w-24 bg-surface-100 rounded animate-pulse" />
              <div className="h-2.5 bg-surface-100 rounded-full animate-pulse" />
            </div>
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card className="animate-fade-in-up stagger-2">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-success-light flex items-center justify-center">
          <Icon name="book" size={20} className="text-success" />
        </div>
        <h3 className="font-display font-semibold text-surface-900">Subject Progress</h3>
      </div>
      <div className="space-y-5">
        {subjectProgress.map(subject => (
          <div key={subject.id}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{subject.icon}</span>
                <span className="font-medium text-surface-800">{subject.name}</span>
              </div>
              <span className="text-sm font-semibold text-surface-600">{subject.progress}%</span>
            </div>
            <ProgressBar value={subject.progress} showLabel={false} />
            <p className="text-xs text-surface-400 mt-1.5">
              {subject.completed_chapters}/{subject.total_chapters} chapters complete
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
