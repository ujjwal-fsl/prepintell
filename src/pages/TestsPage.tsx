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
      max_score: parseInt(formMaxScore),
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
