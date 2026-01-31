import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Parameter } from '@/types/parameter.types';

interface ParameterDeleteDialogProps {
  target: Parameter | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function ParameterDeleteDialog({
  target,
  onClose,
  onConfirm,
}: ParameterDeleteDialogProps) {
  return (
    <AlertDialog open={!!target} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete parameter?</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete{' '}
            <b>
              {target?.name} ({target?.code})
            </b>
            ? This action cannot be undone and will remove all associated
            breakpoints.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="cursor-pointer">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            className="cursor-pointer bg-red-600 hover:bg-red-700"
            onClick={onConfirm}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
