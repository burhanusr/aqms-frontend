import {
  CloudIcon,
  Home,
  Layers,
  PanelLeftCloseIcon,
  PanelLeftOpen,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useMatchRoute } from '@tanstack/react-router';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const matchRoute = useMatchRoute();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Devices', href: '/devices', icon: Layers },
    { name: 'Parameters', href: '/parameters', icon: CloudIcon },
  ];

  return (
    <aside className="sticky top-0 h-screen flex-shrink-0 bg-transparent">
      <div
        className={`flex h-full flex-col transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-68'
        }`}
      >
        {/* Header */}
        <div
          className={`flex h-22 flex-shrink-0 items-center px-4 ${isCollapsed ? 'justify-center' : 'justify-between'}`}
        >
          <div
            className={`flex items-center gap-3 overflow-hidden transition-all duration-300 ${
              isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'
            }`}
          >
            <div className="flex flex-col whitespace-nowrap">
              <span className="text-lg font-bold">AQM System</span>
            </div>
          </div>

          <div
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-muted-foreground hover:text-primary cursor-pointer"
          >
            {isCollapsed ? (
              <PanelLeftOpen className="size-5" />
            ) : (
              <PanelLeftCloseIcon className="size-5" />
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/'
                ? matchRoute({ to: '/', fuzzy: false })
                : matchRoute({ to: item.href });

            return (
              <Link
                key={item.name}
                to={item.href}
                title={isCollapsed ? item.name : ''}
                className={`group focus-visible:ring-primary relative flex items-center gap-3 rounded-lg px-4 py-2.5 transition-all focus-visible:ring-2 focus-visible:outline-none ${
                  isActive
                    ? 'text-primary bg-white font-medium shadow-md ring'
                    : 'text-muted-foreground hover:text-primary border-primary'
                } ${isCollapsed ? 'justify-center' : ''} `}
              >
                {/* Active indicator (stuck pill) */}
                {isActive && (
                  <span className="bg-primary absolute top-1/2 left-0 h-6 w-1 -translate-y-1/2 rounded-r-full shadow-sm transition-all duration-300 ease-out" />
                )}

                {/* Hover preview indicator */}
                {!isActive && (
                  <span className="bg-primary/40 absolute top-1/2 left-0 h-4 w-1 -translate-y-1/2 rounded-r-full opacity-0 transition-all duration-200 ease-out group-hover:opacity-100" />
                )}

                <Icon
                  className={`h-5 w-5 flex-shrink-0 transition-colors ${
                    isActive
                      ? 'text-primary'
                      : 'text-muted-foreground group-hover:text-primary'
                  } `}
                />

                {!isCollapsed && (
                  <span className="whitespace-nowrap transition-transform group-hover:translate-x-[1px]">
                    {item.name}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
      </div>
    </aside>
  );
}
