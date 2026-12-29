import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { TranslationKey } from "@/const";
import { useTranslation } from "@/hooks";
import { cn } from "@/utils";

const loadingVariants = cva(
  "animate-spin rounded-full border-2 border-solid border-current border-r-transparent",
  {
    variants: {
      size: {
        sm: "h-4 w-4",
        md: "h-6 w-6",
        lg: "h-8 w-8",
        xl: "h-12 w-12",
      },
      variant: {
        default: "text-primary",
        muted: "text-muted-foreground",
        white: "text-primary-foreground",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default",
    },
  },
);

const loadingOverlayVariants = cva(
  "fixed inset-0 z-50 flex items-center justify-center",
  {
    variants: {
      background: {
        default: "bg-background/80 backdrop-blur-sm",
        transparent: "bg-transparent",
        solid: "bg-background",
      },
    },
    defaultVariants: {
      background: "default",
    },
  },
);

export interface LoadingProps extends VariantProps<typeof loadingVariants> {
  className?: string;
  "aria-label"?: string;
}

export interface LoadingOverlayProps extends VariantProps<
  typeof loadingOverlayVariants
> {
  size?: LoadingProps["size"];
  variant?: LoadingProps["variant"];
  className?: string;
  "aria-label"?: string;
}

const Loading = React.forwardRef<HTMLDivElement, LoadingProps>(
  ({ className, size, variant, "aria-label": ariaLabel, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(loadingVariants({ size, variant }), className)}
        role="status"
        aria-label={ariaLabel || "Loading"}
        {...props}
      >
        <span className="sr-only">Loading...</span>
      </div>
    );
  },
);

const LoadingOverlay = React.forwardRef<HTMLDivElement, LoadingOverlayProps>(
  (
    {
      className,
      background,
      size = "xl",
      variant = "default",
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(loadingOverlayVariants({ background }), className)}
        role="dialog"
        aria-label={ariaLabel || "Loading"}
        aria-modal="true"
        {...props}
      >
        <Loading size={size} variant={variant} />
      </div>
    );
  },
);

const CreateListLoading = React.forwardRef<HTMLDivElement, LoadingOverlayProps>(
  (
    {
      className,
      background,
      size = "xl",
      variant = "default",
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) => {
    const { t } = useTranslation();
    return (
      <div
        ref={ref}
        className={cn(loadingOverlayVariants({ background }), className)}
        role="dialog"
        aria-label={ariaLabel || t(TranslationKey.LOADING)}
        aria-modal="true"
        {...props}
      >
        <div className="flex flex-col items-center justify-center gap-2">
          <Loading size={size} variant={variant} />
          <div
            aria-live="polite"
            className="flex flex-col items-center justify-center gap-2"
          >
            <p>{t(TranslationKey.CREATE_LIST_PROCESSING_DATA)}</p>
            <p className="text-muted-foreground">
              {t(TranslationKey.CREATE_LIST_TAKE_MINUTES)}
            </p>
          </div>
        </div>
      </div>
    );
  },
);

interface LoadingBubblesProps {
  label?: string;
}

const LoadingBubbles = ({ label }: LoadingBubblesProps) => {
  return (
    <div className="bg-muted inline-flex max-w-full items-center gap-3 rounded-lg px-4 py-3">
      <div className="flex shrink-0 items-center gap-1.5">
        <span
          className="bg-muted-foreground/60 h-2 w-2 animate-bounce rounded-full"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="bg-muted-foreground/60 h-2 w-2 animate-bounce rounded-full"
          style={{ animationDelay: "160ms" }}
        />
        <span
          className="bg-muted-foreground/60 h-2 w-2 animate-bounce rounded-full"
          style={{ animationDelay: "320ms" }}
        />
      </div>
      {label && (
        <span
          className="text-muted-foreground truncate text-sm"
          data-testid="loading-bubbles-label"
        >
          {label}
        </span>
      )}
    </div>
  );
};

Loading.displayName = "Loading";
LoadingOverlay.displayName = "LoadingOverlay";
CreateListLoading.displayName = "CreateListLoading";
LoadingBubbles.displayName = "LoadingBubbles";

export { CreateListLoading, Loading, LoadingBubbles, LoadingOverlay };
