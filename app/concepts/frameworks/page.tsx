import {
  MousePointerClick,
  RefreshCw,
  Puzzle,
  Route,
  ExternalLink,
} from "lucide-react";
import {
  siReact,
  siVuedotjs,
  siAngular,
  siSvelte,
  siNextdotjs,
  siNuxt,
} from "simple-icons";
import { getConcept, conceptMetadata } from "@/app/lib/concepts";
import { cn } from "@/app/lib/cn";
import Takeaway from "@/app/components/ui/Takeaway";
import SectionLabel from "@/app/components/ui/SectionLabel";
import ConceptHeader from "@/app/components/ConceptHeader";
import ProblemCards from "@/app/components/ProblemCards";
import FrameworkDemo from "./FrameworkDemo";

const problems = [
  {
    icon: MousePointerClick,
    title: "DOM manipulation",
    description:
      "Creating, updating, and removing HTML elements by hand is tedious and easy to get wrong. A framework does it for you.",
  },
  {
    icon: RefreshCw,
    title: "State to UI sync",
    description:
      "When the data changes, the screen has to change with it. Frameworks track that relationship so you never wire it up yourself.",
  },
  {
    icon: Puzzle,
    title: "Component reuse",
    description: "Build a button once, use it everywhere.",
  },
  {
    icon: Route,
    title: "Routing and structure",
    description:
      "Real apps need navigation, shared layouts, and data loading. Rather than invent conventions for each one, you inherit a set that already works.",
  },
];

type Framework = {
  name: string;
  icon: { hex: string; path: string };
  philosophy: string;
  users: string[];
  url: string;
  colorOverride?: string;
  darkInvert?: boolean;
};

const frameworks: Framework[] = [
  {
    name: "React",
    icon: siReact,
    philosophy:
      "The most widely used, so the most jobs, tutorials, and ready-made pieces. You build from components and add routing and data-fetching yourself (or reach for Next.js).",
    users: ["Meta", "Netflix", "Airbnb"],
    url: "https://react.dev",
  },
  {
    name: "Next.js",
    icon: siNextdotjs,
    philosophy:
      "React plus the parts it leaves out: routing based on your file structure, server rendering for speed and search engines, and backend code in the same project. It is what this site is built with.",
    users: ["Vercel", "TikTok", "Notion"],
    url: "https://nextjs.org",
    darkInvert: true,
  },
  {
    name: "Vue",
    icon: siVuedotjs,
    philosophy:
      "Known for a gentle learning curve and unusually clear docs. A common first framework.",
    users: ["Alibaba", "GitLab", "Nintendo"],
    url: "https://vuejs.org",
  },
  {
    name: "Nuxt.js",
    icon: siNuxt,
    philosophy:
      "Vue's answer to Next.js: file-based routing, server rendering, and less setup to wire together.",
    users: ["Backmarket", "Ecosia"],
    url: "https://nuxt.com",
  },
  {
    name: "Angular",
    icon: siAngular,
    colorOverride: "#DD0031",
    philosophy:
      "Everything in one box, routing, forms, and data handling, with firm conventions. More to learn up front, less to assemble yourself. Common at large companies.",
    users: ["Google", "Microsoft", "IBM"],
    url: "https://angular.dev",
  },
  {
    name: "Svelte",
    icon: siSvelte,
    philosophy:
      "Does its work in a compile step when you build the app, rather than in the browser, so it ships very little code. Praised for how little boilerplate it asks for.",
    users: ["The New York Times", "GoDaddy"],
    url: "https://svelte.dev",
  },
];

export const metadata = conceptMetadata("frameworks");
const concept = getConcept("frameworks");

export default function FrameworksPage() {
  return (
    <div className="flex flex-col gap-8 text-sm lg:text-base">
      <ConceptHeader title={concept.title} subtitle={concept.description} />

      <div className="space-y-3 text-sm lg:text-base">
        <SectionLabel>What is a framework?</SectionLabel>
        <p>
          Writing vanilla HTML and JavaScript is like giving a driver
          turn-by-turn directions: turn here, update this element, now remove
          that one. A framework is like getting in and saying “take me to the
          airport.” You say where you want to end up, and it handles the route.
        </p>
        <p>
          That is what a framework is: a pre-built foundation that handles the
          repetitive, error-prone parts of building a UI, from DOM updates to
          state management to routing. Instead of telling the browser{" "}
          <em className="text-strong">how</em> to change the page step by step,
          you describe <em className="text-strong">what</em> it should look
          like, and the framework works out the steps.
        </p>
      </div>

      <div className="space-y-3 text-sm lg:text-base">
        <SectionLabel>Why it matters</SectionLabel>
        <p>
          Without a framework, you create, update, and remove HTML elements by
          hand every time the data changes. For a lone counter that is fine. For
          a real app juggling forms, navigation, and live data, it turns into a
          tangle of DOM code where every new feature risks breaking the last.
        </p>
        <p>
          A framework is not magic. Under the hood it is a JavaScript library
          with a well-chosen set of abstractions that keep the UI in step with
          the data and hand you reusable structure instead of a blank page. This
          entire site runs on <strong className="text-strong">Next.js</strong>,
          which is built on <strong className="text-strong">React</strong>.
        </p>
        <ProblemCards problems={problems} className="gap-4 sm:grid-cols-2" />
      </div>

      <div>
        <SectionLabel className="mb-4">See the difference</SectionLabel>
        <p className="mb-4">
          Below is the same todo list built twice: once in vanilla JavaScript,
          once in React. The live list is at the top; under it, the two
          implementations sit side by side (tabbed on narrow screens). Before
          you read them: which version do you think is shorter, and by how much?
        </p>
        <FrameworkDemo />
      </div>

      <div className="space-y-3 text-sm lg:text-base">
        <SectionLabel>What to notice</SectionLabel>
        <p>
          The live demo is the same in both worlds: a todo list you can add to,
          complete, and delete. The code underneath is where they part ways.
        </p>
        <ul className="list-inside list-disc space-y-1.5 font-mono text-xs lg:text-sm">
          <li>
            <strong>Vanilla JS</strong>, about 70 lines: you create each DOM
            element, wire an event listener to every button, toggle classes and
            inline styles, remove nodes, and recount the total yourself. Roughly
            50 of those lines are the single &ldquo;add a todo&rdquo; handler.
          </li>
          <li>
            <strong>React</strong>, about 40 lines: you update an array in state
            and return JSX. Add, complete, and delete are three short functions,
            a dozen lines between them.
          </li>
        </ul>
        <p>
          Same behavior, less than half the hand-written wiring, and that gap
          only widens as the UI grows. The framework lets you spend your
          attention on <em className="text-strong">what</em> to show instead of{" "}
          <em className="text-strong">how</em> to update the page.
        </p>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <SectionLabel>The framework landscape</SectionLabel>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Last reviewed July 2026
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4 font-sans leading-normal sm:grid-cols-2">
          {frameworks.map(
            ({
              name,
              icon,
              philosophy,
              users,
              url,
              colorOverride,
              darkInvert,
            }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-default space-y-3 rounded-lg border p-5 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className={cn(
                        "size-5 shrink-0",
                        darkInvert && "dark:invert",
                      )}
                      style={{ fill: colorOverride ?? `#${icon.hex}` }}
                    >
                      <path d={icon.path} />
                    </svg>
                    <p className="text-strong font-semibold">{name}</p>
                  </div>
                  <ExternalLink className="size-3.5 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100 dark:text-zinc-500" />
                </div>
                <p className="text-subtle text-sm">{philosophy}</p>
                <div className="flex flex-wrap gap-1.5">
                  {users.map((user) => (
                    <span
                      key={user}
                      className="bg-inset text-muted rounded px-2 py-0.5 font-mono text-xs"
                    >
                      {user}
                    </span>
                  ))}
                </div>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ),
          )}
        </div>
      </div>

      <p className="text-subtle text-sm">
        * React is technically a UI library, not a framework: it handles
        rendering but leaves routing, data fetching, and structure to you. We
        include it here because it&rsquo;s the foundation most frameworks (like
        Next.js) are built on.
      </p>

      <div className="space-y-3 text-sm lg:text-base">
        <SectionLabel>Which one should you pick?</SectionLabel>
        <p>
          The best framework is the one your team knows and your project needs.
          They all solve the same core problems in different ways; what varies
          is how much code they ship, how much there is to learn, how big the
          community is, and how many decisions the framework makes for you.
        </p>
        <p>
          There is no single &ldquo;best&rdquo;. Pick one, learn it well, and
          the concepts will transfer when you try another.
        </p>
      </div>

      <Takeaway>
        A framework keeps your UI in sync with your data, so you describe what
        the screen should show instead of writing every step to update it.
      </Takeaway>
    </div>
  );
}
