import { ReactNode } from 'react';

interface AppPageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function AppPageHeader({
  title,
  description,
  children,
}: AppPageHeaderProps) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        {description && (
          <p className="mt-1 text-sm text-gray-600">{description}</p>
        )}
      </div>

      <div className="flex items-center gap-2">{children}</div>
    </div>
  );
}
