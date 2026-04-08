import { useRevisions } from '../../hooks/useRevisions';
import Card from '../ui/Card';
import Icon from '../ui/Icon';
import { useMemo } from 'react';

export default function ActivityHeatmap() {
  const { revisions } = useRevisions();

  const heatmapData = useMemo(() => {
    const weeks = 12;
    const daysPerWeek = 7;
    const data = Array.from({ length: weeks * daysPerWeek }, (_, i) => ({
      date: new Date(Date.now() - (weeks * daysPerWeek - i) * 24 * 60 * 60 * 1000),
      count: 0
    }));

    // Count revisions per day
    revisions.forEach((rev: any) => {
      const revDate = new Date(rev.revised_at).toDateString();
      const cellIndex = data.findIndex(d => d.date.toDateString() === revDate);
      if (cellIndex >= 0) {
        data[cellIndex].count++;
      }
    });

    return data;
  }, [revisions]);

  const getIntensityColor = (count: number) => {
    if (count === 0) return 'bg-surface-100';
    if (count <= 1) return 'bg-emerald-200';
    if (count <= 2) return 'bg-emerald-300';
    if (count <= 3) return 'bg-emerald-400';
    return 'bg-emerald-500';
  };

  return (
    <Card className="animate-fade-in-up stagger-3">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-warning-light flex items-center justify-center">
          <Icon name="clock" size={20} className="text-warning" />
        </div>
        <h3 className="font-display font-semibold text-surface-900">Activity Overview</h3>
      </div>
      <div className="overflow-x-auto -mx-2 px-2">
        <div 
          className="grid gap-1" 
          style={{ gridTemplateColumns: `repeat(${heatmapData.length / 7}, 1fr)` }}
        >
          {heatmapData.map((day, i) => (
            <div
              key={i}
              className={`aspect-square rounded-sm cursor-default transition-transform hover:scale-130 hover:z-10 ${getIntensityColor(day.count)}`}
              title={`${day.date.toLocaleDateString()}: ${day.count} activities`}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-end gap-1.5 mt-3 text-xs text-surface-400">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map(n => (
          <div key={n} className={`w-3 h-3 rounded-sm ${getIntensityColor(n)}`} />
        ))}
        <span>More</span>
      </div>
    </Card>
  );
}
