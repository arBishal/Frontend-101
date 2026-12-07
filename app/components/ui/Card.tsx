import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/app/lib/cn";

type CardProps = ComponentProps<"div"> & { href?: string };

const base = "rounded-lg border border-default p-5 sm:p-6";

export default function Card({
  href,
  className,
  children,
  ...props
}: CardProps) {
  const classes = cn(base, className);

  if (href) {
    if (href.startsWith("http")) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}
