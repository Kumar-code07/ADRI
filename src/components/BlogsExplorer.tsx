"use client";

import { useState } from "react";
import { BLOG_POSTS, BLOG_TAGS } from "@/lib/blogs";
import { BlogCard } from "./cards/BlogCard";
import { Reveal } from "./ui/Reveal";
import { cn } from "@/lib/utils";

export function BlogsExplorer({ initialTag }: { initialTag?: string }) {
  // Honour a ?tag= deep-link from the header menu; ignore unknown values.
  const validInitial = BLOG_TAGS.includes(initialTag as never) ? (initialTag as string) : "";
  const [tag, setTag] = useState<string>(validInitial);
  const results = tag ? BLOG_POSTS.filter((p) => p.tag === tag) : BLOG_POSTS;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["", ...BLOG_TAGS].map((t) => (
          <button
            key={t || "all"}
            type="button"
            onClick={() => setTag(t)}
            aria-pressed={tag === t}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              tag === t
                ? "border-forest bg-forest text-white"
                : "border-line bg-white text-ink/75 hover:border-forest/40 hover:text-forest"
            )}
          >
            {t || "All posts"}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((post, i) => (
          <Reveal key={post.slug} delay={Math.min(i, 6) * 60}>
            <BlogCard post={post} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
