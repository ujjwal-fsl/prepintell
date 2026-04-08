import { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  action?: ReactNode;
}

export default function PageContainer({ children, title, subtitle, action }: PageContainerProps) {
  return (
    <div className="space-y-6">
      {(title || action) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            {title && (
              <h2 className="font-display text-2xl font-bold text-surface-900">{title}</h2>
            )}
            {subtitle && (
              <p className="text-surface-500 mt-1">{subtitle}</p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
