import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold tracking-tight">Bespin</h1>
      <p className="text-muted-foreground">
        Scaffold monorepo: Hono (Bun) · Drizzle + Postgres · TanStack Router + Query · shadcn/ui.
      </p>
      <div>
        <Link
          to="/todos"
          className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Buka Todos
        </Link>
      </div>
    </div>
  );
}
