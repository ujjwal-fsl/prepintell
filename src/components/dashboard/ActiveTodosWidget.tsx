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
              <Badge variant={todo.type === 'normal' ? 'default' : todo.type as any}>{todo.type}</Badge>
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
