import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Icon from '../ui/Icon';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: () => void;
}

const navItems = [
  { id: '/', label: 'Dashboard', icon: 'dashboard' },
  { id: '/chapters', label: 'Chapters', icon: 'book' },
  { id: '/tests', label: 'Tests', icon: 'test' },
  { id: '/revisions', label: 'Revisions', icon: 'refresh' },
  { id: '/exams', label: 'Exams', icon: 'calendar' },
  { id: '/todos', label: 'To-Do', icon: 'check' },
  { id: '/settings', label: 'Settings', icon: 'settings' },
];

export default function Sidebar({ isOpen, onClose, onNavigate }: SidebarProps) {
  const { signOut, profile } = useAuth();

  const handleNavClick = () => {
    onClose();
    onNavigate?.();
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-surface-200">
        <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-dark rounded-xl flex items-center justify-center shadow-lg shadow-accent/20">
          <span className="text-white font-display font-bold text-lg">P</span>
        </div>
        <div>
          <h1 className="font-display font-bold text-surface-900 text-lg leading-tight">PrepIntel</h1>
          <p className="text-xs text-surface-400">Preparation OS</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto" role="navigation" aria-label="Main navigation">
        {navItems.map(item => (
          <NavLink
            key={item.id}
            to={item.id}
            end={item.id === '/'}
            onClick={handleNavClick}
            className={({ isActive }) => `
              nav-link relative flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all
              ${isActive 
                ? 'bg-accent-light text-accent font-medium active' 
                : 'text-surface-500 hover:bg-surface-100 hover:text-surface-700'
              }
            `}
          >
            <Icon name={item.icon} size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className="p-4 border-t border-surface-200 space-y-3">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-50">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-white font-medium text-sm">
            {profile?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-surface-900 truncate">{profile?.name || 'User'}</p>
            <p className="text-xs text-surface-400 truncate">{profile?.email}</p>
          </div>
        </div>
        
        <button
          onClick={signOut}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-surface-500 hover:text-danger hover:bg-danger-light transition-colors"
        >
          <Icon name="logout" size={18} />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 h-screen bg-white border-r border-surface-200 fixed left-0 top-0 z-40">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer */}
      <aside 
        className={`lg:hidden fixed left-0 top-0 h-screen w-72 bg-white z-50 transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="dialog"
        aria-label="Navigation menu"
      >
        <SidebarContent />
      </aside>
    </>
  );
}
