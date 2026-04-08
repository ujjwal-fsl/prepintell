import { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'default' | 'revise' | 'test' | 'high' | 'medium' | 'low' | 'weak' | 'task' | 'revision' | 'success' | 'warning' | 'info';
  children: ReactNode;
  className?: string;
}

const variants = {
  default: 'bg-surface-100 text-surface-600',
  revise: 'bg-accent-light text-accent',
  test: 'bg-success-light text-success',
  high: 'bg-danger-light text-danger',
  medium: 'bg-warning-light text-warning',
  low: 'bg-surface-100 text-surface-500',
  weak: 'bg-danger-light text-danger',
  task: 'bg-accent-light text-accent',
  revision: 'bg-warning-light text-warning',
  success: 'bg-success-light text-success',
  warning: 'bg-warning-light text-warning',
  info: 'bg-blue-50 text-blue-600'
};

export default function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
