import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Plus } from 'lucide-react';
import { TodoFormProps } from '@/types/todo';

export const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <Card className="p-6 shadow-card bg-gradient-subtle border-0">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <Input
          type="text"
          placeholder="Add a new todo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 h-12 text-base border-border/50 focus:border-primary transition-smooth"
        />
        <Button 
          type="submit" 
          disabled={!text.trim()}
          className="h-12 px-6 bg-gradient-primary hover:shadow-glow transition-smooth disabled:opacity-50"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add
        </Button>
      </form>
    </Card>
  );
};