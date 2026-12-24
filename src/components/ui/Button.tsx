import type { ReactNode } from "react";
import { TransitionLink } from "@/components/PageTransition";

type ButtonVariant = "primary" | "secondary" | "inverted";
type ButtonSize = "sm" | "md";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps & {
  href: string;
  onClick?: () => void;
  tabIndex?: number;
};

type NativeButtonProps = BaseProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  ariaLabel?: string;
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-purple-600 text-white hover:bg-purple-700 border border-transparent",
  secondary:
    "bg-white text-foreground border border-border-subtle hover:bg-surface-elevated",
  inverted:
    "bg-white text-[#14121D] border border-transparent hover:bg-purple-50",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[34px] px-4 py-1.5 text-[13px]",
  md: "min-h-11 px-6 py-2.5 text-sm",
};

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
  } = props;

  const classes = `inline-flex max-w-full items-center justify-center gap-2 rounded-full text-center font-sans font-semibold transition-colors duration-150 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    return (
      <TransitionLink
        href={props.href}
        onClick={props.onClick}
        tabIndex={props.tabIndex}
        className={classes}
      >
        {children}
      </TransitionLink>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
