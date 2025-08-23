import { TodoForm } from './TodoForm';
import { TodoList } from './TodoList';
import { TodoStats } from './TodoStats';
import { useTodos } from '@/hooks/useTodos';
import { TodoAppProps } from '@/types/todo';
import { cn } from '@/lib/utils';

export const TodoApp = ({ className }: TodoAppProps) => {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, stats } = useTodos();

  return (
    <div className={cn("max-w-2xl mx-auto p-6 space-y-6", className)}>
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
          Reactiv Todo
        </h1>
        <p className="text-muted-foreground text-lg">
          A beautiful, component-based todo application built with React & TypeScript
        </p>
      </div>

      {/* Add Todo Form */}
      <TodoForm onAdd={addTodo} />

      {/* Stats */}
      {todos.length > 0 && (
        <TodoStats stats={stats} onClearCompleted={clearCompleted} />
      )}

      {/* Todo List */}
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  );
};