import type { QueryClient } from '@tanstack/react-query';
import { Link, Outlet, createRootRouteWithContext } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

// Context router — queryClient dimasuk ke createRouter() dalam main.tsx
export type RouterContext = {
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <nav className="border-b">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-6 px-4 py-3">
          <Link to="/" className="font-semibold tracking-tight">
            Bespin
          </Link>
          <Link
            to="/todos"
            className="text-muted-foreground transition-colors data-[status=active]:font-medium data-[status=active]:text-foreground"
          >
            Todos
          </Link>
        </div>
      </nav>
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <TanStackRouterDevtools initialIsOpen={false} />
    </div>
  );
}
