import Link from "next/link";
import type {
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
  ReactNode,
} from "react";
import { ArrowRight } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "on-dark" | "secondary-on-dark";
type ButtonSize = "default" | "sm";

const baseClasses =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-[180ms] ease-[var(--ease-studio)] disabled:cursor-not-allowed disabled:opacity-60";

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-[0.875rem] leading-[1.25]",
  default: "px-6 py-3 text-[0.9375rem] leading-[1.25]",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-brand text-on-dark hover:bg-brand-deep active:bg-brand-deep",
  secondary:
    "border border-control-border bg-canvas text-ink hover:border-ink hover:bg-surface active:bg-surface",
  "on-dark":
    "bg-canvas text-brand-deep hover:bg-surface active:bg-on-dark-muted",
  "secondary-on-dark":
    "border border-on-dark-muted/60 bg-transparent text-on-dark hover:border-on-dark hover:bg-on-dark/10",
};

interface SharedStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = SharedStyleProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonAsLink = SharedStyleProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external?: boolean;
  };

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = "primary",
    size = "default",
    className = "",
    children,
  } = props;

  const classes =
    `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`.trim();

  if ("href" in props && typeof props.href === "string") {
    const {
      href,
      external,
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      ...rest
    } = props;
    void _v;
    void _s;
    void _c;
    void _ch;

    if (external || href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <a href={href} className={classes} {...rest}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const {
    type = "button",
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    ...rest
  } = props as ButtonAsButton;
  void _v;
  void _s;
  void _c;
  void _ch;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

interface TextLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  onDark?: boolean;
  withArrow?: boolean;
  tabIndex?: number;
}

export function TextLink({
  href,
  children,
  className = "",
  onDark = false,
  withArrow = true,
  tabIndex,
}: TextLinkProps) {
  const colorClasses = onDark
    ? "text-on-dark decoration-on-dark-muted hover:decoration-on-dark"
    : "text-ink decoration-control-border hover:text-brand hover:decoration-brand";

  const shared =
    `group inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem] font-semibold leading-[1.25] underline underline-offset-4 transition-colors duration-[180ms] ease-[var(--ease-studio)] ${colorClasses} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-[180ms] ease-[var(--ease-studio)] group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );

  if (href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={shared} tabIndex={tabIndex}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={shared} tabIndex={tabIndex}>
      {content}
    </Link>
  );
}
