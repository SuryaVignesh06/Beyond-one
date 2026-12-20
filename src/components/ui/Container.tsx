import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  size?: "default" | "narrow" | "wide";
  className?: string;
}

const sizeClasses: Record<NonNullable<ContainerProps["size"]>, string> = {
  narrow: "max-w-3xl",
  default: "max-w-[78rem]",
  wide: "max-w-[90rem]",
};

export function Container({
  children,
  size = "default",
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 ${sizeClasses[size]} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
