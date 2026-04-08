interface ProgressBarProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export default function ProgressBar({ 
  value, 
  max = 100, 
  size = 'md', 
  showLabel = false,
  className = '' 
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4'
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`flex-1 bg-surface-100 rounded-full overflow-hidden ${sizes[size]}`}>
        <div 
          className="progress-bar h-full rounded-full bg-gradient-to-r from-accent to-indigo-400"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-sm font-medium text-surface-600 w-12 text-right">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
}
