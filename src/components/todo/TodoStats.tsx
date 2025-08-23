import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { TodoStats as TodoStatsType } from '@/types/todo';

interface TodoStatsProps {
  stats: TodoStatsType;
  onClearCompleted: () => void;
}

export const TodoStats = ({ stats, onClearCompleted }: TodoStatsProps) => {
  return (
    <Card className="p-4 shadow-card border-0 bg-gradient-subtle">
      <div className="flex items-center justify-between">
        <div className="flex gap-6 text-sm">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              {stats.total}
            </span>
            <span className="text-muted-foreground">Total</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-success">
              {stats.completed}
            </span>
            <span className="text-muted-foreground">Done</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-warning">
              {stats.active}
            </span>
            <span className="text-muted-foreground">Active</span>
          </div>
        </div>
        
        {stats.completed > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearCompleted}
            className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear Completed
          </Button>
        )}
      </div>
    </Card>
  );
};