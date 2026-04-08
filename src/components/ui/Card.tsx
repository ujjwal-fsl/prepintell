import { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8'
};

export default function Card({ 
  children, 
  hover = false, 
  padding = 'md', 
  className = '', 
  ...props 
}: CardProps) {
  return (
    <div 
      className={`bg-white rounded-2xl border border-surface-200 ${
        hover ? 'card-hover' : ''
      } ${paddings[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
