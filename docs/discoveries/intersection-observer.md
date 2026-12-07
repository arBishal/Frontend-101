# IntersectionObserver

## What it is

`IntersectionObserver` is a browser API that tells you **when an element enters or leaves the viewport** (or another scroll container), asynchronously.

You give it a callback and tell it which element(s) to `observe()`. The browser then fires your callback only when an observed element's visibility crosses a threshold, for example when it first becomes visible or becomes fully hidden. Each callback receives an array of `entry` objects, and the useful field is `entry.isIntersecting`, a boolean for whether the element is currently in view.

```js
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    console.log(entry.target, entry.isIntersecting);
  }
});
observer.observe(someElement);
```

## Why we use it

The alternative is a `scroll` event listener that measures positions with `getBoundingClientRect()` on every tick. That is worse on two counts:

- **Performance.** A scroll handler runs on every scroll event, and reading layout inside it forces the browser to recompute layout each time. `IntersectionObserver` fires only on visibility *changes* and runs off the scroll path, so it stays cheap.
- **Simplicity.** You get a ready-made `isIntersecting` boolean instead of computing and comparing coordinates yourself.

Common uses: lazy-loading images, infinite scroll, scroll-triggered animations, and showing/hiding UI based on whether another element is on screen (our case).

## How we use it in our project

`app/components/ConceptToc.tsx` uses it for **scroll-spy**: the "on this page" rail highlights whichever section heading is currently near the top of the viewport as you read down a concept page.

```js
useEffect(() => {
  if (headings.length === 0) return;
  const observer = new IntersectionObserver(
    (entries) => {
      const topMost = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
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
```

- It observes every section heading on the page.
- Among the headings currently intersecting, it picks the topmost one and marks it active (`setActiveId`), which the rail renders with highlighted text.
- The `rootMargin` of `0px 0px -66% 0px` pulls the viewport's bottom edge up by 66%, so a heading only counts as "active" once it reaches the upper third of the screen, which feels right while reading.

Net effect: the rail's highlight tracks your reading position down the page.

### Two details worth remembering

- **Cleanup.** The effect returns `observer.disconnect()` so the observer stops when the component unmounts or the effect re-runs. Without it we would leak an observer each time.
- **Re-observe when the content changes.** The effect depends on the derived `headings`, which are re-read from the DOM on navigation, so the observer always targets the current page's headings instead of stale nodes.

## API notes

The constructor takes an optional second argument with options:

- `root` — the scrolling ancestor to measure against. Defaults to the viewport.
- `rootMargin` — grow or shrink the trigger area, e.g. `"100px"` to fire 100px early.
- `threshold` — a number (or array) from 0 to 1 for how much of the element must be visible to count. `0` means any pixel, `1` means fully visible.

## References

- [MDN: Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
