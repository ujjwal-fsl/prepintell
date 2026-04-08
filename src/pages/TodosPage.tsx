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
                
                <Badge variant={todo.type === 'normal' ? 'default' : todo.type as any}>{todo.type}</Badge>
                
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
