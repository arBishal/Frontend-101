"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/app/lib/cn";

type Heading = { id: string; text: string };

export default function ConceptToc() {
  const pathname = usePathname();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  // Read the section labels from the rendered page so the TOC mirrors the prose
  // with no per-page wiring. On client-side navigation the new page can mount a
  // tick after this effect runs, so a MutationObserver re-scans when the content
  // lands. The functional update bails when the headings are unchanged, so demo
  // DOM churn doesn't trigger re-renders.
  useEffect(() => {
    const main = document.getElementById("main-content");
    if (!main) return;
    const scan = () => {
      const next = Array.from(main.querySelectorAll<HTMLElement>("[data-toc]"))
        .filter((n) => n.id)
        .map((n) => ({ id: n.id, text: n.textContent?.trim() ?? "" }));
      setHeadings((prev) =>
        prev.length === next.length && prev.every((h, i) => h.id === next[i].id)
          ? prev
          : next,
      );
    };
    scan();
    const observer = new MutationObserver(scan);
    observer.observe(main, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname]);

  // Scroll-spy: highlight whichever section is near the top of the viewport.
  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const topMost = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (topMost) setActiveId(topMost.target.id);
      },
      // Trip the active state once a heading reaches the upper third.
      { rootMargin: "0px 0px -66% 0px" },
    );
    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  // Page scroll progress, drawn onto the divider. rAF-throttled passive listener
  // so reading layout stays off the scroll path.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 100;
      setProgress(Math.min(100, Math.max(0, pct)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (headings.length === 0) return null;

  return (
    <aside className="top-bar h-body sticky hidden w-64 shrink-0 overflow-y-auto py-8 pr-6 pl-6 xl:block">
      {/* The left divider doubles as the reading-progress bar: a full-height
          track (matching the left rail's border) with an emerald fill that
          grows down the page as you scroll. */}
      <div className="bg-default absolute top-0 left-0 h-full w-px">
        <div
          className="w-full bg-emerald-500"
          style={{ height: `${progress}%` }}
        />
      </div>

      <ul className="flex flex-col gap-1">
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={activeId === id ? "location" : undefined}
              className={cn(
                "block py-1 text-base transition-colors",
                activeId === id
                  ? "text-strong"
                  : "text-muted hover:text-strong",
              )}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
