import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';

import { TodoItem } from '@/components/todo-item';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api';

const todosQueryOptions = {
  queryKey: ['todos'] as const,
  queryFn: async () => {
    const res = await api.api.todos.$get();
    if (!res.ok) throw new Error('Gagal memuatkan todos');
    return res.json();
  },
};

export const Route = createFileRoute('/todos')({
  loader: ({ context }) => context.queryClient.ensureQueryData(todosQueryOptions),
  component: TodosPage,
});

function TodosPage() {
  const { data: todos } = useSuspenseQuery(todosQueryOptions);
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');

  const invalidate = () => queryClient.invalidateQueries({ queryKey: todosQueryOptions.queryKey });

  const createMutation = useMutation({
    mutationFn: async (input: { title: string }) => {
      const res = await api.api.todos.$post({ json: input });
      if (!res.ok) throw new Error('Gagal menambah todo');
      return res.json();
    },
    onSuccess: invalidate,
  });

  const toggleMutation = useMutation({
    mutationFn: async (input: { id: number; completed: boolean }) => {
      const res = await api.api.todos[':id'].$patch({
        param: { id: String(input.id) },
        json: { completed: input.completed },
      });
      if (!res.ok) throw new Error('Gagal mengemas kini todo');
      return res.json();
    },
    onSuccess: invalidate,
  });

  const deleteMutation = useMutation({
    mutationFn: async (input: { id: number }) => {
      const res = await api.api.todos[':id'].$delete({ param: { id: String(input.id) } });
      if (!res.ok) throw new Error('Gagal memadam todo');
      return res.json();
    },
    onSuccess: invalidate,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    createMutation.mutate({ title: trimmed });
    setTitle('');
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8">
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Todos</CardTitle>
          <CardDescription>
            Data sebenar dari Postgres melalui API Hono (RPC type-safe).
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Todo baru…"
              aria-label="Todo baru"
            />
            <Button type="submit" disabled={createMutation.isPending || !title.trim()}>
              Tambah
            </Button>
          </form>

          <div className="flex flex-col divide-y">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={(id, completed) => toggleMutation.mutate({ id, completed })}
                onDelete={(id) => deleteMutation.mutate({ id })}
              />
            ))}
          </div>

          {todos.length === 0 && (
            <p className="text-sm text-muted-foreground">Tiada todo lagi — tambah satu di atas.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
