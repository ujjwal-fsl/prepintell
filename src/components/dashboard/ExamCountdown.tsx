import { useDashboard } from '../../hooks/useDashboard';
import Card from '../ui/Card';
import Icon from '../ui/Icon';
import Badge from '../ui/Badge';

export default function ExamCountdown() {
  const { nearestExam, countdownDays } = useDashboard();

  if (!nearestExam) {
    return (
      <Card hover className="animate-fade-in-up stagger-1">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center">
            <Icon name="calendar" size={20} className="text-accent" />
          </div>
          <h3 className="font-display font-semibold text-surface-900">Exam Countdown</h3>
        </div>
        <p className="text-surface-500 text-sm">No upcoming exams scheduled</p>
        <Badge variant="info" className="mt-3">Add an exam in Settings</Badge>
      </Card>
    );
  }

  return (
    <Card hover className="bg-gradient-to-br from-accent-light to-white border-accent/20 animate-fade-in-up stagger-1">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-accent/20">
          <Icon name="calendar" size={20} className="text-white" />
        </div>
        <h3 className="font-display font-semibold text-surface-900">Next Exam</h3>
      </div>
      <p className="text-surface-900 font-display text-xl font-bold mb-1 line-clamp-2">
        {nearestExam.name}
      </p>
      <div className="flex items-baseline gap-2 mt-4">
        <span className="font-display text-5xl font-bold text-accent">
          {countdownDays !== null ? countdownDays : '--'}
        </span>
        <span className="text-surface-500 text-lg">days remaining</span>
      </div>
      <p className="text-sm text-surface-400 mt-2">
        Target: {new Date(nearestExam.date).toLocaleDateString('en-US', { 
          month: 'long', day: 'numeric', year: 'numeric' 
        })}
      </p>
    </Card>
  );
}
