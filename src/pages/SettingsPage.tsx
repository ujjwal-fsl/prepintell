
import PageContainer from '../components/layout/PageContainer';
import { useAuth } from '../hooks/useAuth';


export default function SettingsPage() {
  const { user } = useAuth();
  
  return (
    <PageContainer>
      <div className="p-4 bg-white rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4">Settings</h1>
        <p>Settings configuration for {user?.email || 'User'}</p>
      </div>
    </PageContainer>
  );
}