import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TOAST_ICONS } from '@/constants/toast-icons';
import type { ToastConfig } from '@/types/toast';

interface ToastItemProps {
  config: Readonly<ToastConfig>;
  onDismiss?: () => void;
}

/** Shared renderer for the builder and exported React implementation. */
export function ToastItem({ config, onDismiss }: ToastItemProps) {
  const Icon = TOAST_ICONS[config.type];
  return (
    <Card
      className="tb-toast"
      style={{
        backgroundColor: config.backgroundColor,
        color: config.textColor,
      }}
    >
      {config.showIcon && (
        <Icon
          aria-hidden="true"
          data-slot="toast-icon"
          className="tb-toast-icon"
          strokeWidth={1.75}
        />
      )}
      <div className="tb-toast-text">
        {config.title && (
          <p className="tb-toast-title whitespace-pre-wrap">
            {config.title}
          </p>
        )}
        {config.message && (
          <p className="tb-toast-message whitespace-pre-wrap">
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
          className="tb-toast-close"
        >
          <X aria-hidden="true" />
        </Button>
      )}
    </Card>
  );
}
