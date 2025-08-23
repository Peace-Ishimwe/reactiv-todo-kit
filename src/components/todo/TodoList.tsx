import { TodoItem } from './TodoItem';
import { TodoListProps } from '@/types/todo';

export const TodoList = ({ todos, onToggle, onDelete, onEdit }: TodoListProps) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4 opacity-20">📝</div>
        <h3 className="text-xl font-semibold text-muted-foreground mb-2">
          No todos yet
        </h3>
        <p className="text-muted-foreground">
          Add your first todo above to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};