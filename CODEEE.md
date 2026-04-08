Below is the complete project structure with all files for a production-ready SaaS application.

Project Structure
prepintel/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── .env.example
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── types/
│   │   └── index.ts
│   ├── lib/
│   │   └── supabase.ts
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useChapters.ts
│   │   ├── useTodos.ts
│   │   ├── useTests.ts
│   │   ├── useExams.ts
│   │   ├── useRevisions.ts
│   │   └── useDashboard.ts
│   ├── services/
│   │   ├── authService.ts
│   │   ├── chaptersService.ts
│   │   ├── todosService.ts
│   │   ├── testsService.ts
│   │   ├── examsService.ts
│   │   └── revisionsService.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   └── PageContainer.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   └── Checkbox.tsx
│   │   ├── dashboard/
│   │   │   ├── ExamCountdown.tsx
│   │   │   ├── SubjectProgress.tsx
│   │   │   ├── ActivityHeatmap.tsx
│   │   │   ├── TodaysFocus.tsx
│   │   │   └── ActiveTodosWidget.tsx
│   │   └── auth/
│   │       ├── LoginForm.tsx
│   │       └── ProtectedRoute.tsx
│   └── pages/
│       ├── LoginPage.tsx
│       ├── DashboardPage.tsx
│       ├── ChaptersPage.tsx
│       ├── TestsPage.tsx
│       ├── RevisionsPage.tsx
│       ├── ExamsPage.tsx
│       ├── TodosPage.tsx
│       └── SettingsPage.tsx


Configuration Files-

package.json:
{
  "name": "prepintel",
  "private": true,
  "version": "3.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.39.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.21.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.3.3",
    "vite": "^5.0.8"
  }
}

vite.config.ts:
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true
  }
});

tsconfig.json:
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}

tsconfig.node.json:
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}

tailwind.config.js:
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        ui: ['DM Sans', 'sans-serif'],
      },
      colors: {
        surface: {
          50: '#f8f9fc',
          100: '#f1f3f9',
          200: '#e4e7ef',
          300: '#cdd2e0',
          400: '#9ca5be',
          500: '#6b7694',
          600: '#4d5874',
          700: '#384058',
          800: '#272e42',
          900: '#181e2e',
        },
        accent: {
          DEFAULT: '#6366f1',
          light: '#eef2ff',
          dark: '#4338ca',
        },
        success: {
          DEFAULT: '#10b981',
          light: '#ecfdf5',
        },
        warning: {
          DEFAULT: '#f59e0b',
          light: '#fffbeb',
        },
        danger: {
          DEFAULT: '#ef4444',
          light: '#fef2f2',
        }
      }
    },
  },
  plugins: [],
};

postcss.config.js:
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

.env.example:
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

index.html:
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="PrepIntel - Preparation Operating System for JEE/NEET Aspirants" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <title>PrepIntel - Preparation OS</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>


Source Files-

src/index.css:
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #fafbff;
  --fg: #181e2e;
  --muted: #6b7694;
  --accent: #6366f1;
  --card: #ffffff;
  --border: #e4e7ef;
  --surface: #f8f9fc;
}

* {
  font-family: 'DM Sans', sans-serif;
}

h1, h2, h3, h4, h5, h6, .font-display {
  font-family: 'Space Grotesk', sans-serif;
}

body {
  background: var(--bg);
  color: var(--fg);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--muted);
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.5s ease-out forwards;
}

.animate-slide-in-left {
  animation: slideInLeft 0.4s ease-out forwards;
}

.animate-scale-in {
  animation: scaleIn 0.3s ease-out forwards;
}

.stagger-1 { animation-delay: 0.05s; opacity: 0; }
.stagger-2 { animation-delay: 0.1s; opacity: 0; }
.stagger-3 { animation-delay: 0.15s; opacity: 0; }
.stagger-4 { animation-delay: 0.2s; opacity: 0; }
.stagger-5 { animation-delay: 0.25s; opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Custom checkbox */
.custom-checkbox {
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid var(--border);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s ease;
  position: relative;
  flex-shrink: 0;
}

.custom-checkbox:checked {
  background: var(--accent);
  border-color: var(--accent);
}

.custom-checkbox:checked::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 2px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.custom-checkbox:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Nav link indicator */
.nav-link::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 0;
  background: var(--accent);
  border-radius: 0 2px 2px 0;
  transition: height 0.2s ease;
}

.nav-link.active::before,
.nav-link:hover::before {
  height: 24px;
}

/* Progress bar animation */
.progress-bar {
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Modal backdrop */
.modal-backdrop {
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

/* Button press effect */
.btn-press:active {
  transform: scale(0.97);
}

src/main.tsx:
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './contexts/AuthContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

src/App.tsx:
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ChaptersPage from './pages/ChaptersPage';
import TestsPage from './pages/TestsPage';
import RevisionsPage from './pages/RevisionsPage';
import ExamsPage from './pages/ExamsPage';
import TodosPage from './pages/TodosPage';
import SettingsPage from './pages/SettingsPage';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import { useState } from 'react';

const App = () => {
  const { user, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent-dark animate-pulse" />
          <p className="text-surface-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {user ? (
        <>
          <Sidebar onNavigate={() => setSidebarOpen(false)} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <Header onMenuClick={() => setSidebarOpen(true)} />
          
          <main className="lg:ml-64 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Routes>
                <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
                <Route path="/chapters" element={<ProtectedRoute><ChaptersPage /></ProtectedRoute>} />
                <Route path="/tests" element={<ProtectedRoute><TestsPage /></ProtectedRoute>} />
                <Route path="/revisions" element={<ProtectedRoute><RevisionsPage /></ProtectedRoute>} />
                <Route path="/exams" element={<ProtectedRoute><ExamsPage /></ProtectedRoute>} />
                <Route path="/todos" element={<ProtectedRoute><TodosPage /></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </main>
        </>
      ) : (
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      )}
    </div>
  );
};

export default App;


Types-

src/types/index.ts:
// User & Profile Types
export interface Profile {
  id: string;
  user_id: string;
  name: string;
  email: string;
  target_exam_id: string | null;
  created_at: string;
  updated_at: string;
}

// Subject Types
export interface Subject {
  id: string;
  name: string;
  icon: string;
  order: number;
  created_at: string;
}

// Chapter Types
export interface Chapter {
  id: string;
  subject_id: string;
  name: string;
  order: number;
  created_at: string;
}

export interface ChapterProgress {
  id: string;
  chapter_id: string;
  user_id: string;
  theory_done: boolean;
  pyq_done: boolean;
  updated_at: string;
}

export interface ChapterWithProgress extends Chapter {
  progress?: ChapterProgress | null;
  revision_count?: number;
  last_revised_at?: string | null;
  revised_today?: boolean;
}

// Revision Types
export interface RevisionLog {
  id: string;
  chapter_id: string;
  user_id: string;
  notes: string;
  revised_at: string;
  created_at: string;
}

// Todo Types
export type TodoType = 'normal' | 'revise' | 'test';

export interface Todo {
  id: string;
  user_id: string;
  text: string;
  type: TodoType;
  completed: boolean;
  score?: number | null;
  max_score?: number | null;
  created_at: string;
  completed_at?: string | null;
}

// Test Types
export interface Test {
  id: string;
  user_id: string;
  name: string;
  score: number;
  max_score: number;
  subject: string;
  date: string;
  created_at: string;
}

// Exam Types
export interface Exam {
  id: string;
  user_id: string;
  name: string;
  date: string;
  created_at: string;
}

// Computed Types
export interface SubjectProgressData extends Subject {
  progress: number;
  total_chapters: number;
  completed_chapters: number;
}

export interface FocusItem {
  type: 'weak' | 'task' | 'revision';
  text: string;
  priority: 'high' | 'medium' | 'low';
  chapterId?: string;
}

// Form Types
export interface TodoFormData {
  text: string;
  type: TodoType;
}

export interface TestFormData {
  name: string;
  score: number;
  max_score: number;
  subject: string;
}

export interface ExamFormData {
  name: string;
  date: string;
}

export interface ProfileFormData {
  name: string;
  email: string;
  target_exam_id: string;
}


Supabase Client-

src/lib/supabase.ts:
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);


Context-

src/contexts/AuthContext.tsx:
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { Profile } from '../types';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setProfile(null);
    }
  };

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signInWithEmail = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin
      }
    });
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    setSession(null);
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id);
    }
  };

  const value: AuthContextType = {
    user,
    profile,
    session,
    loading,
    signInWithEmail,
    signInWithGoogle,
    signOut,
    refreshProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}


Services Layer-

src/services/authService.ts:
import { supabase } from '../lib/supabase';
import { Profile } from '../types';

export const authService = {
  async getProfile(userId: string): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) throw error;
    return data;
  },

  async updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile> {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async createProfile(userId: string, email: string, name?: string): Promise<Profile> {
    const { data, error } = await supabase
      .from('profiles')
      .insert({
        user_id: userId,
        email,
        name: name || email.split('@')[0]
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

src/services/chaptersService.ts:
import { supabase } from '../lib/supabase';
import { Chapter, ChapterProgress, ChapterWithProgress, Subject } from '../types';

export const chaptersService = {
  async getSubjects(): Promise<Subject[]> {
    const { data, error } = await supabase
      .from('subjects')
      .select('*')
      .order('order');

    if (error) throw error;
    return data || [];
  },

  async getChapters(): Promise<Chapter[]> {
    const { data, error } = await supabase
      .from('chapters')
      .select('*')
      .order('order');

    if (error) throw error;
    return data || [];
  },

  async getChaptersBySubject(subjectId: string): Promise<Chapter[]> {
    const { data, error } = await supabase
      .from('chapters')
      .select('*')
      .eq('subject_id', subjectId)
      .order('order');

    if (error) throw error;
    return data || [];
  },

  async getChapterProgress(userId: string): Promise<ChapterProgress[]> {
    const { data, error } = await supabase
      .from('chapter_progress')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;
    return data || [];
  },

  async updateChapterProgress(
    userId: string,
    chapterId: string,
    field: 'theory_done' | 'pyq_done',
    value: boolean
  ): Promise<ChapterProgress> {
    // Upsert pattern
    const { data: existing } = await supabase
      .from('chapter_progress')
      .select('id')
      .eq('user_id', userId)
      .eq('chapter_id', chapterId)
      .single();

    if (existing) {
      const { data, error } = await supabase
        .from('chapter_progress')
        .update({ [field]: value, updated_at: new Date().toISOString() })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      const { data, error } = await supabase
        .from('chapter_progress')
        .insert({
          user_id: userId,
          chapter_id: chapterId,
          theory_done: field === 'theory_done' ? value : false,
          pyq_done: field === 'pyq_done' ? value : false
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  },

  async getChaptersWithProgress(userId: string): Promise<ChapterWithProgress[]> {
    const [chapters, progressList] = await Promise.all([
      this.getChapters(),
      this.getChapterProgress(userId)
    ]);

    const progressMap = new Map(progressList.map(p => [p.chapter_id, p]));

    // Get revision counts
    const { data: revisions } = await supabase
      .from('revision_logs')
      .select('chapter_id')
      .eq('user_id', userId);

    const revisionCounts = new Map<string, number>();
    revisions?.forEach(r => {
      revisionCounts.set(r.chapter_id, (revisionCounts.get(r.chapter_id) || 0) + 1);
    });

    // Get last revision dates
    const { data: lastRevisions } = await supabase
      .from('revision_logs')
      .select('chapter_id, revised_at')
      .eq('user_id', userId)
      .order('revised_at', { ascending: false });

    const lastRevisionMap = new Map<string, string>();
    lastRevisions?.forEach(r => {
      if (!lastRevisionMap.has(r.chapter_id)) {
        lastRevisionMap.set(r.chapter_id, r.revised_at);
      }
    });

    // Check today's revisions
    const today = new Date().toDateString();
    const { data: todaysRevisions } = await supabase
      .from('revision_logs')
      .select('chapter_id')
      .eq('user_id', userId)
      .gte('revised_at', new Date().toISOString().split('T')[0]);

    const todaysSet = new Set(todaysRevisions?.map(r => r.chapter_id));

    return chapters.map(chapter => ({
      ...chapter,
      progress: progressMap.get(chapter.id) || null,
      revision_count: revisionCounts.get(chapter.id) || 0,
      last_revised_at: lastRevisionMap.get(chapter.id) || null,
      revised_today: todaysSet.has(chapter.id)
    }));
  }
};

src/services/todosService.ts:
import { supabase } from '../lib/supabase';
import { Todo, TodoType } from '../types';

export const todosService = {
  async getTodos(userId: string): Promise<Todo[]> {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getActiveTodos(userId: string): Promise<Todo[]> {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', userId)
      .eq('completed', false)
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) throw error;
    return data || [];
  },

  async addTodo(userId: string, text: string, type: TodoType = 'normal'): Promise<Todo> {
    const { data, error } = await supabase
      .from('todos')
      .insert({
        user_id: userId,
        text,
        type,
        completed: false
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async toggleTodo(userId: string, todoId: string, skipSync = false): Promise<Todo> {
    // Get current state first
    const { data: current } = await supabase
      .from('todos')
      .select('completed, type, text')
      .eq('id', todoId)
      .eq('user_id', userId)
      .single();

    if (!current) throw new Error('Todo not found');

    const newCompleted = !current.completed;

    const updates: Record<string, any> = {
      completed: newCompleted,
      completed_at: newCompleted ? new Date().toISOString() : null
    };

    // If completing a test-type todo without score, we don't auto-complete
    if (current.type === 'test' && newCompleted && !current.score) {
      return current as Todo;
    }

    const { data, error } = await supabase
      .from('todos')
      .update(updates)
      .eq('id', todoId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;

    // Auto-sync: if completing a revise task, trigger revision log creation
    if (!skipSync && newCompleted && current.type === 'revise') {
      // This will be handled by the hook calling this service
    }

    return data;
  },

  async completeTestTodo(
    userId: string, 
    todoId: string, 
    score: number, 
    maxScore: number
  ): Promise<Todo> {
    const { data, error } = await supabase
      .from('todos')
      .update({
        completed: true,
        score,
        max_score: max_score,
        completed_at: new Date().toISOString()
      })
      .eq('id', todoId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteTodo(userId: string, todoId: string): Promise<void> {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', todoId)
      .eq('user_id', userId);

    if (error) throw error;
  }
};

src/services/testsService.ts:
import { supabase } from '../lib/supabase';
import { Test } from '../types';

export const testsService = {
  async getTests(userId: string): Promise<Test[]> {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async addTest(userId: string, testData: Omit<Test, 'id' | 'user_id' | 'created_at'>): Promise<Test> {
    const { data, error } = await supabase
      .from('tests')
      .insert({
        user_id: userId,
        ...testData
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteTest(userId: string, testId: string): Promise<void> {
    const { error } = await supabase
      .from('tests')
      .delete()
      .eq('id', testId)
      .eq('user_id', userId);

    if (error) throw error;
  }
};

src/services/examsService.ts:
import { supabase } from '../lib/supabase';
import { Exam } from '../types';

export const examsService = {
  async getExams(userId: string): Promise<Exam[]> {
    const { data, error } = await supabase
      .from('exams')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async getNearestFutureExam(userId: string): Promise<Exam | null> {
    const now = new Date().toISOString();
    
    const { data, error } = await supabase
      .from('exams')
      .select('*')
      .eq('user_id', userId)
      .gt('date', now)
      .order('date', { ascending: true })
      .limit(1)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async addExam(userId: string, examData: Omit<Exam, 'id' | 'user_id' | 'created_at'>): Promise<Exam> {
    const { data, error } = await supabase
      .from('exams')
      .insert({
        user_id: userId,
        ...examData
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteExam(userId: string, examId: string): Promise<void> {
    const { error } = await supabase
      .from('exams')
      .delete()
      .eq('id', examId)
      .eq('user_id', userId);

    if (error) throw error;
  }
};

src/services/revisionsService.ts:
import { supabase } from '../lib/supabase';
import { RevisionLog } from '../types';

export const revisionsService = {
  async getRevisions(userId: string, limit = 100): Promise<RevisionLog[]> {
    const { data, error } = await supabase
      .from('revision_logs')
      .select('*')
      .eq('user_id', userId)
      .order('revised_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  },

  async getRevisionsByChapter(userId: string, chapterId: string): Promise<RevisionLog[]> {
    const { data, error } = await supabase
      .from('revision_logs')
      .select('*')
      .eq('user_id', userId)
      .eq('chapter_id', chapterId)
      .order('revised_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getRevisionCount(userId: string, chapterId: string): Promise<number> {
    const { count, error } = await supabase
      .from('revision_logs')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('chapter_id', chapterId);

    if (error) throw error;
    return count || 0;
  },

  async addRevision(
    userId: string, 
    chapterId: string, 
    notes: string = ''
  ): Promise<RevisionLog> {
    const today = new Date().toISOString().split('T')[0];
    
    // Check if already revised today
    const { data: existing } = await supabase
      .from('revision_logs')
      .select('id')
      .eq('user_id', userId)
      .eq('chapter_id', chapterId)
      .gte('revised_at', today)
      .limit(1)
      .maybeSingle();

    if (existing) {
      throw new Error('Already revised this chapter today');
    }

    const { data, error } = await supabase
      .from('revision_logs')
      .insert({
        user_id: userId,
        chapter_id: chapterId,
        notes,
        revised_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getRecentRevisions(userId: string, days: number = 30): Promise<RevisionLog[]> {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
    
    const { data, error } = await supabase
      .from('revision_logs')
      .select('*')
      .eq('user_id', userId)
      .gte('revised_at', since)
      .order('revised_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }
};


Hooks Layer-

src/hooks/useAuth.ts:
import { useAuth as useAuthContext } from '../contexts/AuthContext';

export const useAuth = () => {
  return useAuthContext();
};

src/hooks/useChapters.ts:
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from './useAuth';
import { chaptersService } from '../services/chaptersService';
import { revisionsService } from '../services/revisionsService';
import { todosService } from '../services/todosService';
import { ChapterWithProgress, Subject, SubjectProgressData } from '../types';

export function useChapters() {
  const { user } = useAuth();
  const [chapters, setChapters] = useState<ChapterWithProgress[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const [chaptersData, subjectsData] = await Promise.all([
        chaptersService.getChaptersWithProgress(user.id),
        chaptersService.getSubjects()
      ]);
      
      setChapters(chaptersData);
      setSubjects(subjectsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load chapters');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateProgress = useCallback(async (
    chapterId: string, 
    field: 'theory_done' | 'pyq_done', 
    value: boolean
  ) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      await chaptersService.updateChapterProgress(user.id, chapterId, field, value);
      
      // Optimistic update
      setChapters(prev => prev.map(ch => {
        if (ch.id !== chapterId) return ch;
        
        const existingProgress = ch.progress || {
          id: '',
          chapter_id: chapterId,
          user_id: user.id,
          theory_done: false,
          pyq_done: false,
          updated_at: new Date().toISOString()
        };
        
        return {
          ...ch,
          progress: {
            ...existingProgress,
            [field]: value,
            updated_at: new Date().toISOString()
          }
        };
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update progress');
      throw err;
    }
  }, [user]);

  const markRevisedToday = useCallback(async (chapterId: string) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      await revisionsService.addRevision(user.id, chapterId);
      
      // Update local state
      setChapters(prev => prev.map(ch => 
        ch.id === chapterId 
          ? { ...ch, revised_today: true, revision_count: (ch.revision_count || 0) + 1, last_revised_at: new Date().toISOString() }
          : ch
      ));

      // Complete matching revise todos
      const chapter = chapters.find(c => c.id === chapterId);
      if (chapter) {
        const activeTodos = await todosService.getTodos(user.id);
        const matchingTodo = activeTodos.find(t => 
          t.type === 'revise' && 
          !t.completed && 
          t.text.toLowerCase().includes(chapter.name.toLowerCase())
        );
        
        if (matchingTodo) {
          await todosService.toggleTodo(user.id, matchingTodo.id, true);
        }
      }
    } catch (err) {
      // Already revised today is not an error we want to show
      if (err instanceof Error && err.message.includes('Already revised')) {
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to mark revision');
      throw err;
    }
  }, [user, chapters]);

  const subjectProgress = useMemo((): SubjectProgressData[] => {
    return subjects.map(subject => {
      const subjectChapters = chapters.filter(c => c.subject_id === subject.id);
      
      if (subjectChapters.length === 0) {
        return { ...subject, progress: 0, total_chapters: 0, completed_chapters: 0 };
      }
      
      const totalProgress = subjectChapters.reduce((sum, ch) => {
        if (!ch.progress) return sum;
        const p = ((ch.progress.theory_done ? 1 : 0) + (ch.progress.pyq_done ? 1 : 0)) / 2 * 100;
        return sum + p;
      }, 0);
      
      const avgProgress = Math.round(totalProgress / subjectChapters.length);
      const completedCount = subjectChapters.filter(c => {
        if (!c.progress) return false;
        return c.progress.theory_done && c.progress.pyq_done;
      }).length;
      
      return {
        ...subject,
        progress: avgProgress,
        total_chapters: subjectChapters.length,
        completed_chapters: completedCount
      };
    });
  }, [subjects, chapters]);

  return {
    chapters,
    subjects,
    loading,
    error,
    subjectProgress,
    updateProgress,
    markRevisedToday,
    refetch: fetchData
  };
}

src/hooks/useTodos.ts:
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { todosService } from '../services/todosService';
import { Todo, TodoType, TodoFormData } from '../types';

export function useTodos() {
  const { user } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await todosService.getTodos(user.id);
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load todos');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = useCallback(async (formData: TodoFormData) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      const newTodo = await todosService.addTodo(user.id, formData.text, formData.type);
      setTodos(prev => [newTodo, ...prev]);
      return newTodo;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add todo');
      throw err;
    }
  }, [user]);

  const toggleTodo = useCallback(async (todoId: string, skipSync = false) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      const updated = await todosService.toggleTodo(user.id, todoId, skipSync);
      setTodos(prev => prev.map(t => t.id === todoId ? updated : t));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo');
      throw err;
    }
  }, [user]);

  const completeTestTodo = useCallback(async (todoId: string, score: number, maxScore: number) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      const updated = await todosService.completeTestTodo(user.id, todoId, score, maxScore);
      setTodos(prev => prev.map(t => t.id === todoId ? updated : t));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to complete test todo');
      throw err;
    }
  }, [user]);

  const deleteTodo = useCallback(async (todoId: string) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      await todosService.deleteTodo(user.id, todoId);
      setTodos(prev => prev.filter(t => t.id !== todoId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete todo');
      throw err;
    }
  }, [user]);

  const activeTodos = todos.filter(t => !t.completed).slice(0, 5);

  return {
    todos,
    activeTodos,
    loading,
    error,
    addTodo,
    toggleTodo,
    completeTestTodo,
    deleteTodo,
    refetch: fetchTodos
  };
}

src/hooks/useTests.ts:
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { testsService } from '../services/testsService';
import { Test, TestFormData } from '../types';

export function useTests() {
  const { user } = useAuth();
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTests = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await testsService.getTests(user.id);
      setTests(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tests');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchTests();
  }, [fetchTests]);

  const addTest = useCallback(async (formData: TestFormData) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      const newTest = await testsService.addTest(user.id, {
        name: formData.name,
        score: formData.score,
        max_score: formData.maxScore,
        subject: formData.subject,
        date: new Date().toISOString()
      });
      setTests(prev => [newTest, ...prev]);
      return newTest;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add test');
      throw err;
    }
  }, [user]);

  const stats = {
    total: tests.length,
    average: tests.length > 0 
      ? Math.round(tests.reduce((sum, t) => sum + (t.score / t.max_score * 100), 0) / tests.length)
      : 0,
    best: tests.length > 0 
      ? Math.max(...tests.map(t => Math.round(t.score / t.max_score * 100)))
      : 0
  };

  return {
    tests,
    loading,
    error,
    stats,
    addTest,
    refetch: fetchTests
  };
}

src/hooks/useExams.ts:
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { examsService } from '../services/examsService';
import { Exam, ExamFormData } from '../types';

export function useExams() {
  const { user } = useAuth();
  const [exams, setExams] = useState<Exam[]>([]);
  const [nearestExam, setNearestExam] = useState<Exam | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchExams = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const [allExams, nearest] = await Promise.all([
        examsService.getExams(user.id),
        examsService.getNearestFutureExam(user.id)
      ]);
      
      setExams(allExams);
      setNearestExam(nearest);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load exams');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  const addExam = useCallback(async (formData: ExamFormData) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      const newExam = await examsService.addExam(user.id, {
        name: formData.name,
        date: formData.date
      });
      setExams(prev => [...prev, newExam]);
      
      // Update nearest exam if needed
      const examDate = new Date(formData.date);
      if (examDate > new Date()) {
        if (!nearestExam || examDate < new Date(nearestExam.date)) {
          setNearestExam(newExam);
        }
      }
      
      return newExam;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add exam');
      throw err;
    }
  }, [user, nearestExam]);

  return {
    exams,
    nearestExam,
    loading,
    error,
    addExam,
    refetch: fetchExams
  };
}

src/hooks/useRevisions.ts:
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { revisionsService } from '../services/revisionsService';
import { RevisionLog } from '../types';

export function useRevisions() {
  const { user } = useAuth();
  const [revisions, setRevisions] = useState<RevisionLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterChapter, setFilterChapter] = useState<string>('all');

  const fetchRevisions = useCallback(async (chapterId?: string) => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      
      let data: RevisionLog[];
      if (chapterId && chapterId !== 'all') {
        data = await revisionsService.getRevisionsByChapter(user.id, chapterId);
      } else {
        data = await revisionsService.getRevisions(user.id, 200);
      }
      
      setRevisions(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load revisions');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchRevisions(filterChapter);
  }, [fetchRevisions, filterChapter]);

  const stats = {
    total: revisions.length,
    thisWeek: revisions.filter(r => {
      const diff = (Date.now() - new Date(r.revised_at).getTime()) / 86400000;
      return diff <= 7;
    }).length,
    thisMonth: revisions.filter(r => {
      const diff = (Date.now() - new Date(r.revised_at).getTime()) / 86400000;
      return diff <= 30;
    }).length,
    uniqueChapters: new Set(revisions.map(r => r.chapter_id)).size
  };

  return {
    revisions,
    filterChapter,
    setFilterChapter,
    loading,
    error,
    stats,
    refetch: fetchRevisions
  };
}

src/hooks/useDashboard.ts:
import { useMemo } from 'react';
import { useChapters } from './useChapters';
import { useTodos } from './useTodos';
import { useExams } from './useExams';
import { FocusItem } from '../types';

export function useDashboard() {
  const { chapters, subjects, subjectProgress, loading: chaptersLoading } = useChapters();
  const { activeTodos } = useTodos();
  const { nearestExam } = useExams();

  const todaysFocus = useMemo((): FocusItem[] => {
    const items: FocusItem[] = [];
    
    // Weak chapters (not revised in 14+ days or never, but theory done)
    const weakChapters = chapters
      .filter(c => {
        if (!c.last_revised_at && c.progress?.theory_done) return true;
        if (!c.last_revised_at) return false;
        const daysSince = Math.floor(
          (Date.now() - new Date(c.last_revised_at).getTime()) / 86400000
        );
        return daysSince > 14 && c.progress?.theory_done;
      })
      .slice(0, 2);
    
    weakChapters.forEach(c => {
      items.push({ 
        type: 'weak', 
        text: `Review ${c.name}`, 
        priority: 'high',
        chapterId: c.id 
      });
    });

    // Pending tasks (non-revision tasks)
    const pendingTasks = activeTodos.filter(t => t.type !== 'revise').slice(0, 1);
    pendingTasks.forEach(t => {
      items.push({ type: 'task', text: t.text, priority: 'medium' });
    });

    // Revision suggestion (low revision count, theory done)
    const dueForRevision = chapters
      .filter(c => 
        c.last_revised_at && 
        (c.revision_count || 0) < 3 && 
        c.progress?.theory_done
      )
      .sort((a, b) => 
        new Date(a.last_revised_at!).getTime() - new Date(b.last_revised_at!).getTime()
      )
      .slice(0, 1);
    
    dueForRevision.forEach(c => {
      items.push({ 
        type: 'revision', 
        text: `Revise ${c.name} (${c.revision_count || 0}x done)`, 
        priority: 'low',
        chapterId: c.id 
      });
    });

    return items.slice(0, 3);
  }, [chapters, activeTodos]);

  const countdownDays = useMemo(() => {
    if (!nearestExam) return null;
    return Math.ceil(
      (new Date(nearestExam.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    );
  }, [nearestExam]);

  return {
    subjectProgress,
    activeTodos,
    todaysFocus,
    nearestExam,
    countdownDays,
    loading: chaptersLoading
  };
}


Components-

src/components/ui/Button.tsx:
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none btn-press';
    
    const variants = {
      primary: 'bg-accent text-white hover:bg-accent-dark shadow-lg shadow-accent/20',
      secondary: 'bg-white text-surface-700 border border-surface-200 hover:bg-surface-50',
      danger: 'bg-danger text-white hover:bg-red-600',
      ghost: 'bg-transparent text-surface-600 hover:bg-surface-100'
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm gap-1.5',
      md: 'px-4 py-2.5 text-sm gap-2',
      lg: 'px-6 py-3 text-base gap-2'
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;

src/components/ui/Modal.tsx:
import { useEffect, useRef, ReactNode } from 'react';
import { Icon } from './Icon'; // We'll create a simple icon component or use inline SVG

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export default function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
      
      // Focus trap
      modalRef.current?.focus();
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg'
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        className={`bg-white rounded-2xl shadow-2xl w-full ${sizes[size]} animate-scale-in`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-surface-200">
          <h3 id="modal-title" className="font-display text-lg font-semibold text-surface-900">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="p-2 -mr-2 rounded-lg hover:bg-surface-100 transition-colors"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

src/components/ui/Badge.tsx:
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

src/components/ui/Input.tsx:
import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={props.id} className="block text-sm font-medium text-surface-700 mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full px-4 py-3 rounded-xl border bg-white text-sm transition-all
            ${error 
              ? 'border-danger focus:border-danger focus:ring-danger/20' 
              : 'border-surface-200 focus:border-accent focus:ring-2 focus:ring-accent/20'
            }
            outline-none placeholder:text-surface-400
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-sm text-danger">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;

src/components/ui/Select.tsx:
import { SelectHTMLAttributes, forwardRef } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={props.id} className="block text-sm font-medium text-surface-700 mb-2">
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={`w-full px-4 py-3 rounded-xl border bg-white text-sm transition-all cursor-pointer
            ${error 
              ? 'border-danger focus:border-danger focus:ring-danger/20' 
              : 'border-surface-200 focus:border-accent focus:ring-2 focus:ring-accent/20'
            }
            outline-none
            ${className}
          `}
          {...props}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && (
          <p className="mt-1.5 text-sm text-danger">{error}</p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';
export default Select;

src/components/ui/Card.tsx:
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

src/components/ui/ProgressBar.tsx:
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

src/components/ui/Checkbox.tsx:
import { InputHTMLAttributes, forwardRef } from 'react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = '', ...props }, ref) => {
    return (
      <label className={`inline-flex items-center gap-3 cursor-pointer group ${className}`}>
        <input
          ref={ref}
          type="checkbox"
          className="custom-checkbox"
          {...props}
        />
        {label && (
          <span className="text-sm text-surface-700 group-hover:text-surface-900 transition-colors">
            {label}
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
export default Checkbox;

src/components/ui/Icon.tsx:
interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

const icons: Record<string, JSX.Element> = {
  dashboard: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
  ),
  book: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>
  ),
  test: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14,2 14,8 20,8"/><path d="M10 13l2 2 4-4"/></svg>
  ),
  refresh: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23,4 23,10 17,10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
  ),
  calendar: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
  ),
  check: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></svg>
  ),
  settings: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
  ),
  menu: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
  ),
  plus: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/></svg>
  ),
  trash: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3,6 5,6 21,6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
  ),
  clock: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
  ),
  alert: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>
  ),
  filter: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/></svg>
  ),
  user: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  logout: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16,17 21,12 16,7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
  )
};

export default function Icon({ name, size = 20, className = '' }: IconProps) {
  const icon = icons[name];
  
  if (!icon) {
    return null;
  }
  
  return (
    <span 
      className={`inline-flex items-center justify-center ${className}`} 
      style={{ width: size, height: size }}
    >
      {icon}
    </span>
  );
}


Layout Components-

src/components/layout/Sidebar.tsx:
import { NavLink, useLocation } from 'react-router-dom';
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
  const location = useLocation();
  const { user, signOut, profile } = useAuth();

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

src/components/layout/Header.tsx:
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

src/components/layout/PageContainer.tsx:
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


Auth Components-

src/components/auth/ProtectedRoute.tsx:
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent-dark animate-pulse" />
          <p className="text-surface-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

src/components/auth/LoginForm.tsx:
import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';
import Input from '../ui/Input';

export default function LoginForm() {
  const { signInWithEmail, signInWithGoogle } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { error } = await signInWithEmail(email, password);
      if (error) {
        setError(error.message === 'Invalid login credentials' 
          ? 'Invalid email or password' 
          : error.message);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (err) {
      setError('Failed to sign in with Google');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-surface-50 to-white p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent to-accent-dark rounded-2xl shadow-xl shadow-accent/30 mb-4">
            <span className="text-white font-display font-bold text-2xl">P</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-surface-900">PrepIntel</h1>
          <p className="text-surface-500 mt-2">Sign in to your preparation dashboard</p>
        </div>

        {/* Login form */}
        <div className="bg-white rounded-2xl shadow-xl shadow-surface-200/50 p-8 border border-surface-200">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-4 rounded-xl bg-danger-light text-danger text-sm">
                {error}
              </div>
            )}

            <Input
              id="email"
              type="email"
              label="Email address"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />

            <Input
              id="password"
              type="password"
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-surface-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-surface-400">Or continue with</span>
            </div>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="w-full"
            onClick={handleGoogleLogin}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign in with Google
          </Button>
        </div>

        <p className="text-center text-sm text-surface-400 mt-6">
          Don't have an account? Contact your administrator.
        </p>
      </div>
    </div>
  );
}


Dashboard Components-

src/components/dashboard/ExamCountdown.tsx:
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

src/components/dashboard/SubjectProgress.tsx:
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

src/components/dashboard/TodaysFocus.tsx:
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

src/components/dashboard/ActiveTodosWidget.tsx:
import { useTodos } from '../../hooks/useTodos';
import Card from '../ui/Card';
import Icon from '../ui/Icon';
import Badge from '../ui/Badge';
import Checkbox from '../ui/Checkbox';

export default function ActiveTodosWidget() {
  const { activeTodos, toggleTodo, deleteTodo } = useTodos();

  return (
    <Card className="animate-fade-in-up stagger-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center">
          <Icon name="check" size={20} className="text-accent" />
        </div>
        <h3 className="font-display font-semibold text-surface-900">Active Tasks</h3>
        <Badge className="ml-auto">{activeTodos.length}</Badge>
      </div>
      <div className="space-y-2">
        {activeTodos.length === 0 ? (
          <p className="text-sm text-surface-400 text-center py-4">No pending tasks</p>
        ) : (
          activeTodos.map(todo => (
            <div 
              key={todo.id} 
              className="group flex items-center gap-3 p-2.5 rounded-lg hover:bg-surface-50 transition-colors"
            >
              <Checkbox
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                aria-label={`Mark "${todo.text}" as complete`}
              />
              <span className="flex-1 text-sm truncate text-surface-700">
                {todo.text}
              </span>
              <Badge variant={todo.type}>{todo.type}</Badge>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-danger-light text-surface-400 hover:text-danger transition-all"
                aria-label="Delete task"
              >
                <Icon name="trash" size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}

src/components/dashboard/ActivityHeatmap.tsx:
import { useRevisions } from '../../hooks/usevisions';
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
    revisions.forEach(rev => {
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

Pages-

src/pages/LoginPage.tsx:
import LoginForm from '../components/auth/LoginForm';

export default function LoginPage() {
  return <LoginForm />;
}

src/pages/DashboardPage.tsx:
import PageContainer from '../components/layout/PageContainer';
import ExamCountdown from '../components/dashboard/ExamCountdown';
import SubjectProgress from '../components/dashboard/SubjectProgress';
import ActivityHeatmap from '../components/dashboard/ActivityHeatmap';
import TodaysFocus from '../components/dashboard/TodaysFocus';
import ActiveTodosWidget from '../components/dashboard/ActiveTodosWidget';
import { useAuth } from '../hooks/useAuth';

export default function DashboardPage() {
  const { profile } = useAuth();

  return (
    <PageContainer 
      title={`Welcome back, ${profile?.name || 'there'}`}
      subtitle="Here's your preparation overview"
    >
      <div className="grid lg:grid-cols-8 gap-6">
        {/* Left column */}
        <div className="lg:col-span-5 space-y-6">
          <ExamCountdown />
          <SubjectProgress />
          <ActivityHeatmap />
        </div>

        {/* Right column */}
        <div className="lg:col-span-3 space-y-6">
          <TodaysFocus />
          <ActiveTodosWidget />
        </div>
      </div>
    </PageContainer>
  );
}

src/pages/ChaptersPage.tsx:
import { useState, useMemo } from 'react';
import PageContainer from '../components/layout/PageContainer';
import { useChapters } from '../hooks/useChapters';
import Card from '../components/ui/Card';
import Checkbox from '../components/ui/Checkbox';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import ProgressBar from '../components/ui/ProgressBar';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';

export default function ChaptersPage() {
  const { chapters, subjects, subjectProgress, updateProgress, markRevisedToday, loading } = useChapters();
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChapters = useMemo(() => {
    return chapters.filter(ch => {
      const matchesSubject = selectedSubject === 'all' || ch.subject_id === selectedSubject;
      const matchesSearch = ch.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSubject && matchesSearch;
    }).sort((a, b) => a.order - b.order);
  }, [chapters, selectedSubject, searchQuery]);

  const groupedChapters = useMemo(() => {
    const groups: Record<string, typeof chapters> = {};
    filteredChapters.forEach(ch => {
      if (!groups[ch.subject_id]) groups[ch.subject_id] = [];
      groups[ch.subject_id].push(ch);
    });
    return groups;
  }, [filteredChapters]);

  const getLastRevisedDisplay = (lastRevisedAt: string | null | undefined) => {
    if (!lastRevisedAt) return { text: 'Never', colorClass: 'text-danger' };
    const daysDiff = Math.floor((Date.now() - new Date(lastRevisedAt).getTime()) / 86400000);
    if (daysDiff === 0) return { text: 'Today', colorClass: 'text-success' };
    if (daysDiff === 1) return { text: 'Yesterday', colorClass: 'text-success' };
    if (daysDiff <= 7) return { text: `${daysDiff} days ago`, colorClass: 'text-success' };
    if (daysDiff <= 17) return { text: `${daysDiff} days ago`, colorClass: 'text-warning' };
    return { text: `${daysDiff} days ago`, colorClass: 'text-danger' };
  };

  const getProgressPercentage = (ch: typeof chapters[number]) => {
    if (!ch.progress) return 0;
    return ((ch.progress.theory_done ? 1 : 0) + (ch.progress.pyq_done ? 1 : 0)) / 2 * 100;
  };

  if (loading) {
    return (
      <PageContainer title="Chapters" subtitle="Track your progress across all subjects">
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 bg-surface-100 rounded-2xl" />
          ))}
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer 
      title="Chapters" 
      subtitle="Track your progress across all subjects"
      action={
        <div className="flex items-center gap-3">
          <Input
            placeholder="Search chapters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-48 sm:w-64"
          />
          <Select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            options={[
              { value: 'all', label: 'All Subjects' },
              ...subjects.map(s => ({ value: s.id, label: `${s.icon} ${s.name}` }))
            ]}
            className="w-40"
          />
        </div>
      }
    >
      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {subjectProgress.map(subject => (
          <Card key={subject.id} padding="sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{subject.icon}</span>
              <span className="text-sm font-medium text-surface-600">{subject.name}</span>
            </div>
            <p className="font-display text-2xl font-bold text-surface-900">{subject.progress}%</p>
            <p className="text-xs text-surface-400 mt-1">
              {subject.completed_chapters}/{subject.total_chapters} complete
            </p>
          </Card>
        ))}
      </div>

      {/* Chapters table by subject */}
      {Object.entries(groupedChapters).map(([subjectId, subjectChapters]) => {
        const subject = subjects.find(s => s.id === subjectId);
        if (!subject) return null;

        return (
          <Card key={subjectId} padding="none" className="overflow-hidden">
            <div className="px-6 py-4 bg-surface-50 border-b border-surface-200 flex items-center gap-3">
              <span className="text-xl">{subject.icon}</span>
              <h3 className="font-display font-semibold text-surface-900">{subject.name}</h3>
              <Badge className="ml-auto">{subjectChapters.length} chapters</Badge>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-surface-100">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Chapter</th>
                    <th className="text-center px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Theory</th>
                    <th className="text-center px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">PYQ</th>
                    <th className="text-center px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Revisions</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Last Revised</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Progress</th>
                    <th className="text-center px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {subjectChapters.map(chapter => {
                    const lastRevised = getLastRevisedDisplay(chapter.last_revised_at);
                    const progress = getProgressPercentage(chapter);
                    
                    return (
                      <tr 
                        key={chapter.id} 
                        className="border-b border-surface-50 last:border-b-0 hover:bg-surface-50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <span className="font-medium text-surface-800">{chapter.name}</span>
                          <span className="text-xs text-surface-400 ml-2">#{chapter.order}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Checkbox
                            checked={chapter.progress?.theory_done || false}
                            onChange={(e) => updateProgress(chapter.id, 'theory_done', e.target.checked)}
                            aria-label={`Theory done for ${chapter.name}`}
                          />
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Checkbox
                            checked={chapter.progress?.pyq_done || false}
                            onChange={(e) => updateProgress(chapter.id, 'pyq_done', e.target.checked)}
                            aria-label={`PYQ done for ${chapter.name}`}
                          />
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-medium ${
                            (chapter.revision_count || 0) >= 3 ? 'bg-success-light text-success' :
                            (chapter.revision_count || 0) >= 1 ? 'bg-warning-light text-warning' :
                            'bg-surface-100 text-surface-500'
                          }`}>
                            {chapter.revision_count || 0}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`text-sm font-medium ${lastRevised.colorClass}`}>
                            {lastRevised.text}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <ProgressBar value={progress} size="sm" showLabel />
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Button
                            size="sm"
                            variant={chapter.revised_today ? 'success' : 'primary'}
                            disabled={chapter.revised_today}
                            onClick={() => markRevisedToday(chapter.id)}
                          >
                            {chapter.revised_today ? 'Done Today' : 'Mark Revised'}
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        );
      })}

      {filteredChapters.length === 0 && (
        <Card className="text-center py-12">
          <Icon name="book" size={48} className="mx-auto text-surface-300 mb-4" />
          <p className="text-surface-500">No chapters found matching your criteria</p>
        </Card>
      )}
    </PageContainer>
  );
}

src/pages/TestsPage.tsx:
import { useState } from 'react';
import PageContainer from '../components/layout/PageContainer';
import { useTests } from '../hooks/useTests';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Badge from '../components/ui/Badge';
import Icon from '../components/ui/Icon';

export default function TestsPage() {
  const { tests, stats, addTest, loading } = useTests();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formScore, setFormScore] = useState('');
  const [formMaxScore, setFormMaxScore] = useState('');
  const [formSubject, setFormSubject] = useState('All');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formScore || !formMaxScore) return;
    
    await addTest({
      name: formName,
      score: parseInt(formScore),
      maxScore: parseInt(formMaxScore),
      subject: formSubject
    });
    
    resetForm();
    setIsModalOpen(false);
  };

  const resetForm = () => {
    setFormName('');
    setFormScore('');
    setFormMaxScore('');
    setFormSubject('All');
  };

  const getScoreVariant = (percentage: number) => {
    if (percentage >= 80) return 'success';
    if (percentage >= 60) return 'warning';
    return 'danger';
  };

  const getScoreBg = (percentage: number) => {
    if (percentage >= 80) return 'bg-success-light text-success';
    if (percentage >= 60) return 'bg-warning-light text-warning';
    return 'bg-danger-light text-danger';
  };

  return (
    <PageContainer 
      title="Tests" 
      subtitle="Track your test performance over time"
      action={
        <Button onClick={() => setIsModalOpen(true)}>
          <Icon name="plus" size={18} />
          Add Test
        </Button>
      }
    >
      {/* Stats */}
      {!loading && tests.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card padding="sm">
            <p className="text-sm text-surface-500 mb-1">Total Tests</p>
            <p className="font-display text-3xl font-bold text-surface-900">{stats.total}</p>
          </Card>
          <Card padding="sm">
            <p className="text-sm text-surface-500 mb-1">Avg Score</p>
            <p className="font-display text-3xl font-bold text-accent">{stats.average}%</p>
          </Card>
          <Card padding="sm">
            <p className="text-sm text-surface-500 mb-1">Best Score</p>
            <p className="font-display text-3xl font-bold text-success">{stats.best}%</p>
          </Card>
          <Card padding="sm">
            <p className="text-sm text-surface-500 mb-1">Recent Trend</p>
            <p className="font-display text-3xl font-bold text-warning">
              {tests.length >= 2 
                ? `${Math.round(tests[0].score / tests[0].max_score * 100) >= Math.round(tests[1].score / tests[1].max_score * 100) ? '+' : ''}${Math.abs(Math.round(tests[0].score / tests[0].max_score * 100) - Math.round(tests[1].score / tests[1].max_score * 100))}`
                : '-'}
            </p>
          </Card>
        </div>
      )}

      {/* Tests list */}
      <Card padding="none">
        {loading ? (
          <div className="p-8 space-y-4 animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-surface-100 rounded-xl" />
            ))}
          </div>
        ) : tests.length === 0 ? (
          <div className="text-center py-16">
            <Icon name="test" size={56} className="mx-auto text-surface-300 mb-4" />
            <p className="text-surface-500 font-medium">No tests recorded yet</p>
            <p className="text-sm text-surface-400 mt-1">Add your first test to start tracking performance</p>
          </div>
        ) : (
          <div className="divide-y divide-surface-100">
            {tests.map((test, idx) => {
              const percentage = Math.round(test.score / test.max_score * 100);
              return (
                <div 
                  key={test.id} 
                  className="p-6 flex items-center gap-6 hover:bg-surface-50 transition-colors animate-slide-in-left"
                  style={{ animationDelay: `${idx * 0.05}s`, opacity: 0 }}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${getScoreBg(percentage)}`}>
                    <span className="font-display text-lg font-bold">{percentage}%</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-surface-900 truncate">{test.name}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <Badge>{test.subject}</Badge>
                      <span className="text-sm text-surface-400">
                        {new Date(test.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-display text-lg font-bold text-surface-900">
                      {test.score}<span className="text-surface-400 font-normal text-sm">/{test.max_score}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Add test modal */}
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); resetForm(); }} title="Add New Test">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            id="test-name"
            label="Test Name"
            placeholder="e.g., JEE Main Mock Test 5"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            required
          />
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              id="test-score"
              label="Your Score"
              type="number"
              placeholder="185"
              value={formScore}
              onChange={(e) => setFormScore(e.target.value)}
              required
              min="0"
            />
            <Input
              id="test-max"
              label="Max Score"
              type="number"
              placeholder="300"
              value={formMaxScore}
              onChange={(e) => setFormMaxScore(e.target.value)}
              required
              min="1"
            />
          </div>

          <Select
            id="test-subject"
            label="Subject"
            value={formSubject}
            onChange={(e) => setFormSubject(e.target.value)}
            options={[
              { value: 'All', label: 'All Subjects' },
              { value: 'Mathematics', label: 'Mathematics' },
              { value: 'Physics', label: 'Physics' },
              { value: 'Chemistry', label: 'Chemistry' }
            ]}
          />

          <div className="flex gap-3 pt-2">
            <Button 
              type="button" 
              variant="secondary" 
              className="flex-1"
              onClick={() => { setIsModalOpen(false); resetForm(); }}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">Add Test</Button>
          </div>
        </form>
      </Modal>
    </PageContainer>
  );
}

src/pages/RevisionsPage.tsx:
import PageContainer from '../components/layout/PageContainer';
import { useRevisions } from '../hooks/useRevisions';
import { useChapters } from '../hooks/useChapters';
import Card from '../components/ui/Card';
import Select from '../components/ui/Select';
import Badge from '../components/ui/Badge';
import Icon from '../components/ui/Icon';
import { useMemo } from 'react';

export default function RevisionsPage() {
  const { revisions, filterChapter, setFilterChapter, stats, loading } = useRevisions();
  const { chapters, subjects } = useChapters();

  const getChapterName = (chapterId: string) => {
    return chapters.find(c => c.id === chapterId)?.name || 'Unknown';
  };

  const getSubjectFromChapter = (chapterId: string) => {
    const chapter = chapters.find(c => c.id === chapterId);
    if (!chapter) return null;
    return subjects.find(s => s.id === chapter.subject_id);
  };

  const groupedByDate = useMemo(() => {
    const groups: Record<string, typeof revisions> = {};
    revisions.forEach(rev => {
      const dateKey = new Date(rev.revised_at).toLocaleDateString('en-US', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
      });
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(rev);
    });
    return groups;
  }, [revisions]);

  const subjectBgColors: Record<string, string> = {
    math: 'bg-blue-100',
    physics: 'bg-amber-100',
    chemistry: 'bg-green-100'
  };

  return (
    <PageContainer 
      title="Revision History" 
      subtitle={`${stats.total} total revisions logged`}
      action={
        <Select
          value={filterChapter}
          onChange={(e) => setFilterChapter(e.target.value)}
          options={[
            { value: 'all', label: 'All Chapters' },
            ...chapters.slice(0, 20).map(ch => ({ value: ch.id, label: ch.name }))
          ]}
          className="w-48"
        />
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card padding="sm">
          <p className="text-sm text-surface-500 mb-1">This Week</p>
          <p className="font-display text-3xl font-bold text-surface-900">{stats.thisWeek}</p>
        </Card>
        <Card padding="sm">
          <p className="text-sm text-surface-500 mb-1">This Month</p>
          <p className="font-display text-3xl font-bold text-surface-900">{stats.thisMonth}</p>
        </Card>
        <Card padding="sm">
          <p className="text-sm text-surface-500 mb-1">Unique Chapters</p>
          <p className="font-display text-3xl font-bold text-accent">{stats.uniqueChapters}</p>
        </Card>
        <Card padding="sm">
          <p className="text-sm text-surface-500 mb-1">Avg per Day</p>
          <p className="font-display text-3xl font-bold text-success">
            {(stats.total / 30).toFixed(1)}
          </p>
        </Card>
      </div>

      {/* Timeline */}
      <Card padding="none">
        {loading ? (
          <div className="p-8 space-y-4 animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-16 bg-surface-100 rounded-xl" />
            ))}
          </div>
        ) : revisions.length === 0 ? (
          <div className="text-center py-16">
            <Icon name="refresh" size={56} className="mx-auto text-surface-300 mb-4" />
            <p className="text-surface-500 font-medium">No revisions found</p>
            <p className="text-sm text-surface-400 mt-1">Start marking chapters as revised to see history here</p>
          </div>
        ) : (
          <div className="divide-y divide-surface-100 max-h-[600px] overflow-y-auto">
            {Object.entries(groupedByDate).map(([date, revs]) => (
              <div key={date}>
                <div className="px-6 py-3 bg-surface-50 sticky top-0 z-10">
                  <p className="text-sm font-semibold text-surface-600">{date}</p>
                </div>
                <div className="divide-y divide-surface-50">
                  {revs.map((rev, idx) => {
                    const subject = getSubjectFromChapter(rev.chapter_id);
                    return (
                      <div 
                        key={rev.id} 
                        className="px-6 py-4 flex items-center gap-4 hover:bg-surface-50 transition-colors animate-fade-in-up"
                        style={{ animationDelay: `${idx * 0.03}s`, opacity: 0 }}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${
                          subjectBgColors[subject?.id || ''] || 'bg-surface-100'
                        }`}>
                          {subject?.icon || '?'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-surface-800 truncate">
                            {getChapterName(rev.chapter_id)}
                          </p>
                          <p className="text-sm text-surface-400">{subject?.name}</p>
                        </div>
                        <span className="text-sm text-surface-500 flex-shrink-0">
                          {new Date(rev.revised_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </PageContainer>
  );
}

src/pages/ExamsPage.tsx:
import { useState } from 'react';
import PageContainer from '../components/layout/PageContainer';
import { useExams } from '../hooks/useExams';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import Icon from '../components/ui/Icon';

export default function ExamsPage() {
  const { exams, addExam, loading } = useExams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formDate, setFormDate] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formDate) return;
    
    await addExam({ name: formName, date: formDate });
    
    setFormName('');
    setFormDate('');
    setIsModalOpen(false);
  };

  const sortedExams = [...exams].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return (
    <PageContainer 
      title="Exams" 
      subtitle="Manage your upcoming examinations"
      action={
        <Button onClick={() => setIsModalOpen(true)}>
          <Icon name="plus" size={18} />
          Add Exam
        </Button>
      }
    >
      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4 animate-pulse">
            {[1, 2].map(i => (
              <div key={i} className="h-32 bg-surface-100 rounded-2xl" />
            ))}
          </div>
        ) : sortedExams.length === 0 ? (
          <Card className="text-center py-16">
            <Icon name="calendar" size={56} className="mx-auto text-surface-300 mb-4" />
            <p className="text-surface-500 font-medium">No exams scheduled</p>
            <p className="text-sm text-surface-400 mt-1">Add your target exam to enable countdown</p>
          </Card>
        ) : (
          sortedExams.map((exam, idx) => {
            const isFuture = new Date(exam.date) > new Date();
            const daysUntil = Math.ceil((new Date(exam.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
            
            return (
              <Card 
                key={exam.id} 
                hover
                className={`animate-fade-in-up ${isFuture ? 'border-accent/30 shadow-lg shadow-accent/5' : 'opacity-70'}`}
                style={{ animationDelay: `${idx * 0.1}s`, opacity: 0 }}
              >
                <div className="flex items-start gap-5">
                  <div className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center flex-shrink-0 ${
                    isFuture ? 'bg-gradient-to-br from-accent to-accent-dark' : 'bg-surface-200'
                  }`}>
                    <span className={`text-xs font-medium uppercase ${
                      isFuture ? 'text-accent-100' : 'text-surface-500'
                    }`}>
                      {new Date(exam.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className={`font-display text-2xl font-bold ${
                      isFuture ? 'text-white' : 'text-surface-600'
                    }`}>
                      {new Date(exam.date).getDate()}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold text-surface-900">{exam.name}</h3>
                    <p className="text-surface-500 mt-1">
                      {new Date(exam.date).toLocaleDateString('en-US', { 
                        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
                      })}
                    </p>
                    
                    {isFuture && (
                      <div className="mt-4">
                        <Badge variant={daysUntil <= 30 ? 'high' : daysUntil <= 90 ? 'medium' : 'low'}>
                          {daysUntil} days remaining
                        </Badge>
                      </div>
                    )}
                    
                    {!isFuture && <Badge variant="default" className="mt-4">Completed</Badge>}
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* Add exam modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Exam">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            id="exam-name"
            label="Exam Name"
            placeholder="e.g., JEE Advanced 2025"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            required
          />
          
          <Input
            id="exam-date"
            label="Exam Date"
            type="date"
            value={formDate}
            onChange={(e) => setFormDate(e.target.value)}
            required
          />

          <div className="flex gap-3 pt-2">
            <Button 
              type="button" 
              variant="secondary" 
              className="flex-1"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">Add Exam</Button>
          </div>
        </form>
      </Modal>
    </PageContainer>
  );
}

src/pages/TodosPage.tsx:
import { useState } from 'react';
import PageContainer from '../components/layout/PageContainer';
import { useTodos } from '../hooks/useTodos';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Badge from '../components/ui/Badge';
import Checkbox from '../components/ui/Checkbox';
import Icon from '../components/ui/Icon';
import Modal from '../components/ui/Modal';

export default function TodosPage() {
  const { todos, addTodo, toggleTodo, deleteTodo, loading } = useTodos();
  const [newText, setNewText] = useState('');
  const [newType, setNewType] = useState<'normal' | 'revise' | 'test'>('normal');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    
    await addTodo({ text: newText.trim(), type: newType });
    setNewText('');
    setNewType('normal');
    setShowAddModal(false);
  };

  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  return (
    <PageContainer title="To-Do List" subtitle="Stay organized with tasks and reminders">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card padding="sm" className="text-center">
          <p className="text-2xl font-display font-bold text-surface-900">{stats.total}</p>
          <p className="text-xs text-surface-500 mt-1">Total Tasks</p>
        </Card>
        <Card padding="sm" className="text-center">
          <p className="text-2xl font-display font-bold text-accent">{stats.active}</p>
          <p className="text-xs text-surface-500 mt-1">Active</p>
        </Card>
        <Card padding="sm" className="text-center">
          <p className="text-2xl font-display font-bold text-success">{stats.completed}</p>
          <p className="text-xs text-surface-500 mt-1">Completed</p>
        </Card>
      </div>

      {/* Filter and add */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          {(['all', 'active', 'completed'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                filter === f 
                  ? 'bg-accent text-white' 
                  : 'bg-white text-surface-600 hover:bg-surface-100 border border-surface-200'
              }`}
            >
              {f} ({f === 'all' ? stats.total : f === 'active' ? stats.active : stats.completed})
            </button>
          ))}
        </div>
        
        <Button onClick={() => setShowAddModal(true)}>
          <Icon name="plus" size={18} />
          Add Task
        </Button>
      </div>

      {/* Todo list */}
      <Card padding="none">
        {loading ? (
          <div className="p-8 space-y-3 animate-pulse">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-14 bg-surface-100 rounded-xl" />
            ))}
          </div>
        ) : filteredTodos.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="check" size={48} className="mx-auto text-surface-300 mb-4" />
            <p className="text-surface-500 font-medium">
              {filter === 'completed' ? 'No completed tasks yet' : 'No tasks here'}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-surface-100">
            {filteredTodos.map((todo, idx) => (
              <li 
                key={todo.id} 
                className={`group flex items-center gap-4 p-4 hover:bg-surface-50 transition-colors ${
                  todo.completed ? 'opacity-60' : ''
                } animate-fade-in-up`}
                style={{ animationDelay: `${idx * 0.03}s`, opacity: 0 }}
              >
                <Checkbox
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
                />
                
                <div className="flex-1 min-w-0">
                  <p className={`font-medium ${todo.completed ? 'line-through text-surface-400' : 'text-surface-800'}`}>
                    {todo.text}
                  </p>
                  <p className="text-xs text-surface-400 mt-0.5">
                    Created {new Date(todo.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
                
                <Badge variant={todo.type}>{todo.type}</Badge>
                
                {todo.type === 'test' && todo.score !== undefined && todo.score !== null && (
                  <span className="text-sm font-semibold text-success">
                    {todo.score}/{todo.max_score || '--'}
                  </span>
                )}
                
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-danger-light text-surface-400 hover:text-danger transition-all flex-shrink-0"
                  aria-label="Delete task"
                >
                  <Icon name="trash" size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* Add todo modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Task">
        <form onSubmit={handleAdd} className="space-y-5">
          <Input
            id="todo-text"
            label="Task Description"
            placeholder="What needs to be done?"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            required
            autoFocus
          />
          
          <Select
            id="todo-type"
            label="Task Type"
            value={newType}
            onChange={(e) => setNewType(e.target.value as any)}
            options={[
              { value: 'normal', label: 'Normal Task' },
              { value: 'revise', label: 'Revision Task' },
              { value: 'test', label: 'Test Task' }
            ]}
          />

          <div className="flex gap-3 pt-2">
            <Button 
              type="button" 
              variant="secondary" 
              className="flex-1"
              onClick={() => setShowAddModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">Add Task</Button>
          </div>
        </form>
      </Modal>
    </PageContainer>
  );
}

src/pages/SettingsPage.tsx:
import { useState, useEffect } from 'react';
import PageContainer from '../components/layout/PageContainer';
import { useAuth } from '../hooks/useAuth';
import { useExams } from '../hooks/useExams';
import { authService } from '../services/authService