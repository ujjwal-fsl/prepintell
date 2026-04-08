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
