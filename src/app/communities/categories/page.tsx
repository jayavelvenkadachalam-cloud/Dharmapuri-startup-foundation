import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";
import { PROFESSIONAL_CATEGORIES } from "@/lib/data/communityDemo";

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-dsf-surface">
      <section className="bg-dsf-midnight py-16 text-white">
        <div className="dsf-container max-w-3xl">
          <span className="dsf-kicker-dark">
            <Briefcase className="h-3.5 w-3.5 text-dsf-gold" />
            Professional Categories
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Find peers in your profession
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Connect with founders, agri-entrepreneurs, engineers, students, freelancers, and local business owners.
          </p>
        </div>
      </section>

      <section className="dsf-container py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROFESSIONAL_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/members?category=${encodeURIComponent(cat.name)}`}
              className="dsf-card flex flex-col justify-between p-6"
            >
              <div>
                <span className="dsf-badge-demo">{cat.count} demo profiles</span>
                <h2 className="mt-3 font-display text-xl font-bold text-dsf-midnight">
                  {cat.name}
                </h2>
                <p className="text-xs font-medium text-dsf-cyan-dark">{cat.ta}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-dsf-muted">{cat.desc}</p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-dsf-blue">
                Browse members <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
