"use client";

import { useState, useId } from "react";
import Image from "next/image";
import { Heart, UserPlus, UserCheck } from "lucide-react";
import Button from "@/app/components/ui/Button";
import Input from "@/app/components/ui/Input";
import Card from "@/app/components/ui/Card";
import InspectorPanel from "@/app/components/ui/InspectorPanel";
import { cn } from "@/app/lib/cn";

function ValueDisplay({
  type,
  children,
}: {
  type: "string" | "boolean" | "number";
  children: React.ReactNode;
}) {
  const color = {
    string: "text-emerald-700 dark:text-emerald-400",
    boolean: "text-amber-700 dark:text-amber-400",
    number: "text-sky-700 dark:text-sky-400",
  }[type];

  return <span className={color}>{children}</span>;
}

export default function StateDemo() {
  const [name, setName] = useState("Batman");
  const [following, setFollowing] = useState(false);
  const [likes, setLikes] = useState(0);
  const avatarSeed = useId();

  return (
    <div className="flex flex-col gap-4 font-sans leading-normal sm:flex-row">
      {/* Profile Card */}
      <Card className="flex w-full items-center justify-center md:justify-between">
        {/* Avatar + Name + Follow + Heart */}
        <div className="flex w-full flex-col items-center gap-3 md:flex-row md:gap-4">
          <Image
            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${avatarSeed}`}
            alt={`${name}'s avatar`}
            width={56}
            height={56}
            className="bg-inset size-12 shrink-0 rounded-full md:size-14"
            unoptimized
          />
          <div className="flex w-full min-w-0 flex-col items-center justify-between gap-4 md:flex-row md:gap-6">
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="block w-full"
              aria-label="Profile name"
            />
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                onClick={() => setFollowing(!following)}
                className="px-1 py-1 text-xs"
              >
                {following ? (
                  <>
                    <UserCheck className="size-3.5" />
                    Following
                  </>
                ) : (
                  <>
                    <UserPlus className="size-3.5" />
                    Follow
                  </>
                )}
              </Button>
              <Button
                variant="ghost"
                onClick={() => setLikes((prev) => prev + 1)}
                className="px-1 py-1 text-xs"
              >
                <Heart
                  className={cn(
                    "size-3.5 transition-colors",
                    likes > 0 && "fill-red-500 text-red-500",
                  )}
                />
                {likes}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* State Inspector */}
      <InspectorPanel title="State Inspector">
        <div className="space-y-2 text-xs">
          <div className="flex justify-between gap-3">
            <span className="text-muted">name</span>
            <ValueDisplay type="string">&quot;{name}&quot;</ValueDisplay>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-muted">following</span>
            <ValueDisplay type="boolean">{String(following)}</ValueDisplay>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-muted">likes</span>
            <ValueDisplay type="number">{likes}</ValueDisplay>
          </div>
        </div>
      </InspectorPanel>
    </div>
  );
}
