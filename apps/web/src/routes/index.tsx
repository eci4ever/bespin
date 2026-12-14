import { useQuery, useQueryClient } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router';
import { RefreshCw } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';

export const Route = createFileRoute('/')({
  component: Index,
});

const healthQueryOptions = {
  queryKey: ['health'] as const,
  queryFn: async () => {
    const res = await api.api.health.$get();
    return res.ok;
  },
};

const dbHealthQueryOptions = {
  queryKey: ['health', 'db'] as const,
  queryFn: async () => {
    const res = await api.api.health.db.$get();
    if (!res.ok) throw new Error('Gagal mendapatkan status DB');
    return res.json();
  },
};

function Index() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="grid flex-1 place-items-center px-4 py-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-6xl font-bold tracking-tight">Bespin</h1>
          <p className="max-w-md text-balance text-muted-foreground">
            Monorepo: Hono (Bun) · Drizzle + Postgres · TanStack Router + Query · shadcn/ui.
          </p>
          <Button render={<Link to="/todos" />}>Lihat Todos</Button>
        </div>
      </section>
      <StatusFooter />
    </div>
  );
}

function StatusFooter() {
  const queryClient = useQueryClient();
  const health = useQuery(healthQueryOptions);
  const dbHealth = useQuery(dbHealthQueryOptions);

  const refresh = () => queryClient.invalidateQueries({ queryKey: ['health'] });

  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-4 py-3">
        <StatusPill label="API" up={health.data === true} pending={health.isPending} />
        <StatusPill label="DB" up={dbHealth.data?.ok === true} pending={dbHealth.isPending} />
        {dbHealth.data?.ok ? (
          <span className="ml-1 text-xs tabular-nums text-muted-foreground">
            {dbHealth.data.latencyMs} ms
          </span>
        ) : null}
        <Button
          variant="ghost"
          size="icon-sm"
          className="ml-auto"
          onClick={refresh}
          aria-label="Segarkan status"
        >
          <RefreshCw className={cn(health.isFetching && 'animate-spin')} />
        </Button>
      </div>
    </footer>
  );
}

function StatusPill({ label, up, pending }: { label: string; up: boolean; pending: boolean }) {
  if (pending) {
    return (
      <Badge variant="outline" className="gap-1.5">
        <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground" />
        {label}
      </Badge>
    );
  }
  return up ? (
    <Badge variant="outline" className="gap-1.5">
      <span className="size-1.5 rounded-full bg-primary" />
      {label}
    </Badge>
  ) : (
    <Badge variant="destructive" className="gap-1.5">
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </Badge>
  );
}
