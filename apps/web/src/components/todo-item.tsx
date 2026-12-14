import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

export type TodoItemProps = {
  todo: { id: number; title: string; completed: boolean };
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
};

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="flex items-center gap-3 py-2">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={(checked) => onToggle(todo.id, checked === true)}
        aria-label={`Tanda ${todo.title}`}
      />
      <span
        className={cn('flex-1 text-sm', todo.completed && 'text-muted-foreground line-through')}
      >
        {todo.title}
      </span>
      <Button variant="ghost" size="sm" onClick={() => onDelete(todo.id)}>
        Padam
      </Button>
    </div>
  );
}
