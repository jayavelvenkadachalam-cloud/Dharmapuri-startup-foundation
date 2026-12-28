"use client";

import { useState } from "react";
import Link from "next/link";
import { Lightbulb, ShieldCheck, ThumbsUp, Users } from "lucide-react";
import { DEMO_POSTS } from "@/lib/data/communityDemo";

export default function PublicCommunitiesPage() {
  const [reactions, setReactions] = useState<Record<string, { liked: boolean; helpful: boolean }>>({});

  function toggle(id: string, kind: "liked" | "helpful") {
    setReactions((prev) => ({
      ...prev,
      [id]: {
        liked: prev[id]?.liked ?? false,
        helpful: prev[id]?.helpful ?? false,
        [kind]: !(prev[id]?.[kind] ?? false),
      },
    }));
  }

  return (
    <div className="min-h-screen bg-dsf-surface">
      <section className="bg-dsf-midnight py-16 text-white">
        <div className="dsf-container max-w-3xl">
          <span className="dsf-kicker-dark">
            <Users className="h-3.5 w-3.5 text-dsf-cyan" />
            Public Communities • DEMO FEED
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            One open, moderated feed for Dharmapuri
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Share updates, collaborate on local ideas, and react respectfully — spam-free and privacy-safe.
          </p>
        </div>
      </section>

      <section className="dsf-container max-w-3xl py-12 space-y-5">
        <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
          <ShieldCheck className="h-4 w-4 shrink-0 text-amber-700" />
          <span>Demo Mode feed: sample posts illustrate community moderation and reaction features.</span>
        </div>

        {DEMO_POSTS.map((post) => {
          const r = reactions[post.id] || { liked: false, helpful: false };
          return (
            <article key={post.id} className="dsf-card p-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-base font-bold text-dsf-midnight">{post.author}</h2>
                  <p className="text-xs text-dsf-muted">
                    {post.authorRole} • {post.timeAgo}
                  </p>
                </div>
                <span className="rounded-full bg-cyan-50 px-3 py-1 text-[11px] font-semibold text-cyan-800 border border-cyan-200">
                  {post.community}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">{post.content}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span key={t} className="rounded-full bg-dsf-surface px-2.5 py-1 text-[11px] font-medium text-slate-600">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-dsf-border pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggle(post.id, "liked")}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      r.liked
                        ? "border-dsf-blue bg-dsf-blue/10 text-dsf-blue"
                        : "border-dsf-border bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    Like ({post.likes + (r.liked ? 1 : 0)})
                  </button>
                  <button
                    type="button"
                    onClick={() => toggle(post.id, "helpful")}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      r.helpful
                        ? "border-dsf-gold bg-amber-50 text-amber-900"
                        : "border-dsf-border bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    Helpful ({post.helpful + (r.helpful ? 1 : 0)})
                  </button>
                </div>

                <Link href="/members" className="text-xs font-semibold text-dsf-blue hover:underline">
                  Connect with member →
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
