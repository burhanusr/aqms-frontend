import Header from './header';
import Sidebar from './sidebar';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative z-10 flex h-screen overflow-hidden">
      {/* Sidebar placeholder */}
      <Sidebar />

      {/* Main content area with padding */}
      <div className="flex w-full min-w-0 flex-auto overflow-hidden py-2 pr-4 pl-4">
        {/* Container with rounded corners and border */}
        <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border bg-white shadow-lg">
          <Header />

          {/* Scrollable main content */}
          <main className="flex-auto overflow-y-auto px-6 py-4">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
