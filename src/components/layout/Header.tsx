import { useLocation } from 'react-router-dom';
import Icon from '../ui/Icon';

interface HeaderProps {
  onMenuClick: () => void;
}

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/chapters': 'Chapters',
  '/tests': 'Tests',
  '/revisions': 'Revisions',
  '/exams': 'Exams',
  '/todos': 'To-Do List',
  '/settings': 'Settings'
};

export default function Header({ onMenuClick }: HeaderProps) {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'PrepIntel';

  return (
    <header className="lg:hidden sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-surface-200 px-4 py-3 flex items-center justify-between">
      <button 
        onClick={onMenuClick}
        className="p-2 -ml-2 rounded-lg hover:bg-surface-100 transition-colors"
        aria-label="Open menu"
      >
        <Icon name="menu" size={22} />
      </button>
      <h1 className="font-display font-semibold text-surface-900">{title}</h1>
      <div className="w-10" /> {/* Spacer for centering */}
    </header>
  );
}
