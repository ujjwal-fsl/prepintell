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
