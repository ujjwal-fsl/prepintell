import { useDashboard } from '../../hooks/useDashboard';
import Card from '../ui/Card';
import Icon from '../ui/Icon';
import Badge from '../ui/Badge';

const typeIcons: Record<string, string> = {
  weak: 'alert',
  task: 'check',
  revision: 'refresh'
};

const priorityColors: Record<string, string> = {
  high: 'text-danger',
  medium: 'text-accent',
  low: 'text-surface-400'
};

export default function TodaysFocus() {
  const { todaysFocus } = useDashboard();

  return (
    <Card className="animate-fade-in-up stagger-4">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
          <Icon name="clock" size={20} className="text-purple-600" />
        </div>
        <h3 className="font-display font-semibold text-surface-900">Today's Focus</h3>
      </div>
      <div className="space-y-3">
        {todaysFocus.length === 0 ? (
          <p className="text-sm text-surface-400 text-center py-4">
            All caught up! Great work today.
          </p>
        ) : (
          todaysFocus.map((item, i) => (
            <div 
              key={`${item.type}-${i}`} 
              className="flex items-start gap-3 p-3 rounded-xl bg-surface-50 hover:bg-surface-100 transition-colors"
            >
              <div className="mt-0.5">
                <Icon 
                  name={typeIcons[item.type] || 'clock'} 
                  size={16} 
                  className={priorityColors[item.priority]} 
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-surface-700">{item.text}</p>
                <Badge variant={item.type} className="mt-1.5">{item.type}</Badge>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
