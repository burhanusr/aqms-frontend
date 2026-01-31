import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { ReactNode } from 'react';

interface AppDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
}

interface AppDialogHeaderProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
}

interface AppDialogContentProps {
  children: ReactNode;
  loading?: boolean;
  loadingMessage?: string;
}

interface AppDialogFooterProps {
  children: ReactNode;
}

const sizeClasses: Record<NonNullable<AppDialogProps['size']>, string> = {
  sm: 'min-w-sm',
  md: 'min-w-md',
  lg: 'min-w-lg',
  xl: 'min-w-xl',
  '2xl': 'min-w-2xl',
  '3xl': 'min-w-3xl',
  '4xl': 'min-w-4xl',
  '5xl': 'min-w-5xl',
};

export function AppDialog({
  open,
  onOpenChange,
  children,
  size = '4xl',
}: AppDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`${sizeClasses[size]} flex max-h-[85vh] flex-col gap-0 p-0`}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}

/* -------------------- Header -------------------- */
export function AppDialogHeader({
  icon,
  title,
  subtitle,
}: AppDialogHeaderProps) {
  return (
    <DialogHeader className="border-b px-6 py-4">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            {icon}
          </div>
        )}

        <div>
          <DialogTitle className="text-xl font-bold">{title}</DialogTitle>

          {subtitle && (
            <DialogDescription className="text-muted-foreground text-sm">
              {subtitle}
            </DialogDescription>
          )}
        </div>
      </div>
    </DialogHeader>
  );
}

/* -------------------- Content -------------------- */
export function AppDialogContent({
  children,
  loading,
  loadingMessage = 'Loading...',
}: AppDialogContentProps) {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-4">
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="border-primary mb-3 h-8 w-8 animate-spin rounded-full border-4 border-r-transparent" />
            <p className="text-muted-foreground text-sm">{loadingMessage}</p>
          </div>
        </div>
      ) : (
        children
      )}
    </div>
  );
}

/* -------------------- Footer -------------------- */
export function AppDialogFooter({ children }: AppDialogFooterProps) {
  return <DialogFooter className="border-t px-6 py-4">{children}</DialogFooter>;
}
