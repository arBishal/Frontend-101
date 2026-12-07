"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Loader2, Search, RotateCcw } from "lucide-react";
import Button from "@/app/components/ui/Button";
import Input from "@/app/components/ui/Input";
import Card from "@/app/components/ui/Card";
import InspectorPanel from "@/app/components/ui/InspectorPanel";
import { cn } from "@/app/lib/cn";

type Status = "idle" | "loading" | "success" | "error";

type PokemonApiResponse = {
  name: string;
  sprites: { front_default: string };
  types: { type: { name: string } }[];
};

type PokemonData = {
  name: string;
  sprite: string;
  types: string[];
};

const typeColors: Record<string, string> = {
  fire: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  water: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  grass:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  electric:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  poison:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  bug: "bg-lime-100 text-lime-700 dark:bg-lime-900/30 dark:text-lime-400",
  normal: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  flying: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400",
  psychic: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  ground:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
};

const defaultTypeColor =
  "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300";

const statusColors: Record<Status, string> = {
  idle: "text-subtle",
  loading: "text-amber-700 dark:text-amber-400",
  success: "text-emerald-700 dark:text-emerald-400",
  error: "text-red-600 dark:text-red-400",
};

// Plain-language explanation of what each state means, so the reader can follow
// what's happening without decoding the raw status word. Colored per state via
// statusColors above. "idle" is the empty state — nothing fetched yet.
const stateMessage: Record<Status, string> = {
  idle: "Nothing fetched yet. The request hasn't been sent.",
  loading: "Sending the request and waiting for the server to respond…",
  success: "The server responded successfully, and the data is on screen.",
  error: "The request failed. No data came back.",
};

export default function ApiDemo() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<PokemonData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [simulateDelay, setSimulateDelay] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  async function handleFetch() {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return;

    if (!/^[a-z0-9-]+$/.test(trimmed)) {
      setError("Invalid input. Use letters, numbers, or hyphens only.");
      setStatus("error");
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const requestUrl = `https://pokeapi.co/api/v2/pokemon/${trimmed}`;
    setUrl(requestUrl);
    setStatus("loading");
    setData(null);
    setError(null);
    setResponseTime(null);

    const start = performance.now();

    if (simulateDelay) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }

    if (controller.signal.aborted) return;

    try {
      const response = await fetch(requestUrl, { signal: controller.signal });
      const elapsed = Math.round(performance.now() - start);
      setResponseTime(elapsed);

      if (!response.ok) {
        throw new Error("Pokemon not found");
      }

      const json = (await response.json()) as PokemonApiResponse;
      setData({
        name: json.name,
        sprite: json.sprites.front_default,
        types: json.types.map((t) => t.type.name),
      });
      setStatus("success");
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      const elapsed = Math.round(performance.now() - start);
      setResponseTime(elapsed);
      setError("Pokemon not found. Try another name or ID.");
      setStatus("error");
    }
  }

  function handleClear() {
    abortRef.current?.abort();
    setStatus("idle");
    setData(null);
    setError(null);
    setUrl(null);
    setResponseTime(null);
  }

  return (
    <div className="flex flex-col gap-4 font-sans leading-normal sm:flex-row">
      {/* Request Card */}
      <Card className="w-full space-y-5">
        <div className="flex gap-2">
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleFetch()}
            placeholder="Example: Snorlax"
            className="min-w-0 flex-1"
            aria-label="Pokemon name or ID"
          />
          <Button
            onClick={handleFetch}
            disabled={status === "loading" || !query.trim()}
            className="px-4 py-2 text-sm"
          >
            <Search className="size-4" />
            Fetch
          </Button>
        </div>

        {/* Plain-language state — its color tracks the state as it changes */}
        <div className="flex items-center justify-between gap-3">
          <p className={cn("text-sm transition-colors", statusColors[status])}>
            {stateMessage[status]}
          </p>
          {status !== "idle" && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Reset to empty state"
              className="shrink-0 rounded-md p-1 text-zinc-400 transition-colors hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200"
            >
              <RotateCcw className="size-4" />
            </button>
          )}
        </div>

        {/* Result area */}
        <div className="flex min-h-32 items-center justify-center">
          {status === "idle" && (
            <p className="text-subtle text-center text-sm">
              Enter a Pokémon name or ID and hit Fetch.
            </p>
          )}

          {status === "loading" && (
            <div className="text-muted flex items-center gap-2 text-sm">
              <Loader2 className="size-4 animate-spin" />
              Fetching...
            </div>
          )}

          {status === "success" && data && (
            <div className="flex items-center gap-4">
              {data.sprite && (
                <Image
                  src={data.sprite}
                  alt={data.name}
                  width={128}
                  height={128}
                  className="size-24 shrink-0 md:size-32"
                  style={{ imageRendering: "pixelated" }}
                  unoptimized
                />
              )}
              <div className="space-y-2">
                <p className="text-strong text-base font-semibold capitalize">
                  {data.name}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {data.types.map((type) => (
                    <span
                      key={type}
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs font-medium capitalize",
                        typeColors[type] ?? defaultTypeColor,
                      )}
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {status === "error" && (
            <p className="text-center text-sm text-red-500 dark:text-red-400">
              {error}
            </p>
          )}
        </div>
      </Card>

      {/* Network Inspector */}
      <InspectorPanel title="Network Inspector">
        <label className="text-muted mb-4 flex cursor-pointer items-center gap-2 text-xs select-none">
          <input
            type="checkbox"
            checked={simulateDelay}
            onChange={(e) => setSimulateDelay(e.target.checked)}
            className="accent-zinc-100"
          />
          Simulate Slow Network
        </label>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between gap-3">
            <span className="text-muted">status</span>
            <span className={statusColors[status]}>&quot;{status}&quot;</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-muted">method</span>
            <span className="text-emerald-700 dark:text-emerald-400">
              &quot;GET&quot;
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-muted">url</span>
            <span
              className="max-w-32 truncate text-right text-emerald-700 dark:text-emerald-400"
              title={url ?? undefined}
            >
              {url ? (
                `".../${url.split("/").pop()}"`
              ) : (
                <span className="text-subtle">&mdash;</span>
              )}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-muted">time</span>
            <span className="text-sky-700 dark:text-sky-400">
              {responseTime !== null ? (
                `${responseTime}ms`
              ) : (
                <span className="text-subtle">&mdash;</span>
              )}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-muted">response</span>
            <span className="text-muted">
              {status === "success" && (
                <span className="text-emerald-700 dark:text-emerald-400">
                  {"{ name, types, sprites }"}
                </span>
              )}
              {status === "error" && (
                <span className="text-red-600 dark:text-red-400">404</span>
              )}
              {(status === "idle" || status === "loading") && <>&mdash;</>}
            </span>
          </div>
        </div>
      </InspectorPanel>
    </div>
  );
}
