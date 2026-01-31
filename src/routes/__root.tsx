import {
  AnyRouteMatch,
  HeadContent,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import { TanStackDevtools } from '@tanstack/react-devtools';

import appCss from '../styles.css?url';
import MainLayout from '@/components/layout/main-layout';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';

declare module '@tanstack/react-router' {
  type BreadcrumbItem = {
    label: string;
    to?: string;
  };

  type BreadcrumbValue =
    | BreadcrumbItem
    | BreadcrumbItem[]
    | ((match: AnyRouteMatch) => BreadcrumbItem | BreadcrumbItem[]);

  interface StaticDataRouteOption {
    breadcrumb?: BreadcrumbValue;
  }
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'TanStack Start Starter',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],

    notFoundComponent: () => (
      <div className="flex h-screen items-center justify-center">
        <h1 className="text-2xl font-semibold text-gray-600">Page not found</h1>
      </div>
    ),
  }),

  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient();

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-gray-100">
        <QueryClientProvider client={queryClient}>
          <MainLayout>{children}</MainLayout>
          <Toaster position="top-right" />

          <TanStackDevtools
            config={{ position: 'bottom-right' }}
            plugins={[
              {
                name: 'TanStack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />
        </QueryClientProvider>

        <Scripts />
      </body>
    </html>
  );
}
