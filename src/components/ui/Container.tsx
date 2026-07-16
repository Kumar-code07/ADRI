import { cn } from "@/lib/utils";

/** Centered content column with the shared page gutters. */
export function Container({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-content px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </Tag>
  );
}
