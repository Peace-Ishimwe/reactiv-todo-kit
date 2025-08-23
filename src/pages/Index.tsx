import { TodoApp } from '@/components/todo/TodoApp';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <TodoApp className="pt-8 pb-16" />
      
      {/* Footer */}
      <footer className="text-center text-muted-foreground text-sm pb-8">
        <p>Built with React, TypeScript, and Tailwind CSS</p>
        <p className="mt-1">Component-based architecture inspired by React's design principles</p>
      </footer>
    </div>
  );
};

export default Index;
