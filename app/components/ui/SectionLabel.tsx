import { Link2 } from "lucide-react";
import { cn } from "@/app/lib/cn";

type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
  // Section labels double as deep-link anchors. Opt out where the label isn't a
  // navigable section (e.g. inside Takeaway).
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
    <p
      id={id}
      data-toc={id ? "" : undefined}
      className={cn(
        "font-mono font-medium tracking-wide text-zinc-600 uppercase dark:text-zinc-300",
        id && "group scroll-mt-20",
        className,
      )}
    >
      {children}
      {id && (
        <a
          href={`#${id}`}
          aria-label={`Link to the ${children} section`}
          className="text-subtle hover:text-strong ml-2 inline-flex align-middle opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Link2 className="size-3.5" aria-hidden="true" />
        </a>
      )}
    </p>
  );
}
