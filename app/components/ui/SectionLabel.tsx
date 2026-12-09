import { Link2 } from "lucide-react";
import { cn } from "@/app/lib/cn";

type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
  // Section headings double as deep-link anchors + TOC entries. Opt out where
  // the heading isn't a navigable section.
  anchor?: boolean;
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function SectionLabel({
  children,
  className,
  anchor = true,
}: SectionLabelProps) {
  // Only string labels can derive a stable slug; anything richer skips the anchor.
  const id =
    anchor && typeof children === "string" ? slugify(children) : undefined;

  return (
    <h2
      id={id}
      data-toc={id ? "" : undefined}
      className={cn(
        "text-strong flex gap-3 text-xl font-semibold lg:text-2xl",
        id && "group scroll-mt-20",
        className,
      )}
    >
      {/* Emerald accent bar — the site's one accent, marking each section. */}
      <span
        aria-hidden="true"
        className="w-1 shrink-0 rounded-full bg-emerald-500"
      />
      <span>
        {children}
        {id && (
          <a
            href={`#${id}`}
            aria-label={`Link to the ${children} section`}
            className="text-subtle hover:text-strong ml-2 inline-flex align-middle opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Link2 className="size-4" aria-hidden="true" />
          </a>
        )}
      </span>
    </h2>
  );
}
