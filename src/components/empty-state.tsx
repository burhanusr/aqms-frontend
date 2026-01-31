import { Inbox } from 'lucide-react';
import { ComponentType, ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ComponentType<{ className?: string }>;
  title?: string;
  description?: string;
  children?: ReactNode;
}

export function EmptyState({
  icon: Icon = Inbox,
  title = 'No items found',
  description = 'Get started by adding your first item.',
  children,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4 p-8 text-center">
      <div className="bg-muted rounded-full border p-6 shadow-md">
        <Icon className="text-muted-foreground h-12 w-12" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="text-muted-foreground max-w-sm text-sm">{description}</p>
      </div>
      {children && <div className="pt-2">{children}</div>}
    </div>
  );
}
