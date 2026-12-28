import Link from "next/link";
import { ArrowRight, Handshake, ShieldCheck, Users } from "lucide-react";
import { DEMO_COMMUNITIES } from "@/lib/data/communityDemo";

export default function CollaborativeCommunitiesPage() {
  const collabs = DEMO_COMMUNITIES.filter((c) => c.type === "collaborative");

  return (
    <div className="min-h-screen bg-dsf-surface">
      <section className="bg-dsf-midnight py-16 text-white">
        <div className="dsf-container max-w-3xl">
          <span className="dsf-kicker-dark">
            <Handshake className="h-3.5 w-3.5 text-emerald-300" />
            Collaborative Communities • DEMO DATA
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Two private communities, safely connected
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Bridge complementary networks — like AgriTech growers with Food Processors — with mutual owner approval.
          </p>
        </div>
      </section>

      <section className="dsf-container py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {collabs.map((c) => (
            <div key={c.id} className="dsf-card p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-900">
                  <Handshake className="h-3.5 w-3.5" /> Active Bridge
                </span>
                <span className="dsf-badge-demo">DEMO</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-dsf-midnight">{c.name}</h2>
              {c.partnerCommunity && (
                <div className="mt-2 inline-block rounded-xl bg-dsf-surface px-3 py-1.5 text-xs font-semibold text-dsf-midnight">
                  {c.partnerCommunity}
                </div>
              )}
              <p className="mt-3 text-sm leading-relaxed text-dsf-muted">{c.description}</p>
              <div className="mt-5 flex items-center justify-between border-t border-dsf-border pt-4 text-xs">
                <span className="inline-flex items-center gap-1 text-slate-600">
                  <Users className="h-3.5 w-3.5 text-dsf-cyan-dark" /> {c.membersCount} combined members
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" /> Mutual Approval
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-dsf-border bg-white p-8 text-center shadow-sm">
          <h3 className="font-display text-xl font-bold text-dsf-midnight">
            Want to partner two Dharmapuri business circles?
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-dsf-muted">
            Create or manage your private community first, then propose a collaborative link with another owner.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/communities/private" className="dsf-btn-gold">
              Manage Private Communities <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="dsf-btn-secondary">
              Contact DSF Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
