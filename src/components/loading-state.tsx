import { Loader2Icon } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = 'Loading...' }: LoadingStateProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4">
      <Loader2Icon className="text-primary h-12 w-12 animate-spin" />
      <p className="text-muted-foreground text-sm">{message}</p>
    </div>
  );
}
