import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TOAST_ICONS } from '@/constants/toast-icons';
import type { ToastConfig } from '@/types/toast';

interface ToastItemProps {
  config: Readonly<ToastConfig>;
  onDismiss?: () => void;
}

/** Visual renderer shared by the live sample and future triggered notifications. */
export function ToastItem({ config, onDismiss }: ToastItemProps) {
  const Icon = TOAST_ICONS[config.type];
  return (
    <Card
      className="w-full min-w-0 max-w-87.5 flex-row items-start gap-3 rounded-xl p-4 shadow-lg ring-0"
      style={{
        backgroundColor: config.backgroundColor,
        color: config.textColor,
      }}
    >
      {config.showIcon && (
        <Icon
          aria-hidden="true"
          data-slot="toast-icon"
          className="mt-0.5 size-5 shrink-0"
        />
      )}
      <div className="min-w-0 flex-1 space-y-1 wrap-anywhere">
        {config.title && (
          <p className="whitespace-pre-wrap text-sm font-semibold leading-5">
            {config.title}
          </p>
        )}
        {config.message && (
          <p className="whitespace-pre-wrap text-sm leading-5">
            {config.message}
          </p>
        )}
      </div>
      {config.showCloseButton && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Dismiss notification"
          disabled={!onDismiss}
          onClick={onDismiss}
          className="-mt-1 -mr-1 shrink-0 text-inherit hover:bg-black/10 hover:text-inherit disabled:opacity-100"
        >
          <X aria-hidden="true" />
        </Button>
      )}
    </Card>
  );
}
