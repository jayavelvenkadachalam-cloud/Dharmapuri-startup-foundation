import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";

const PLANS = [
  {
    name: "Digital Free",
    price: "₹0",
    period: "forever",
    desc: "Students, aspiring founders, and curious locals getting started.",
    featured: false,
    cta: "Start Free",
  },
  {
    name: "Pro Member",
    price: "₹499",
    period: "/ year (indicative)",
    desc: "Founders, freelancers, and active small business owners.",
    featured: true,
    cta: "Join Pro",
  },
  {
    name: "Founding Member",
    price: "₹1,299",
    period: "one-time (indicative)",
    desc: "First 100 early supporters shaping Dharmapuri's network.",
    featured: false,
    cta: "Claim Founding Spot",
  },
];

const MATRIX = [
  { feature: "Public Community Access", free: true, pro: true, founding: true },
  { feature: "Public / Private Profile Privacy Controls", free: true, pro: true, founding: true },
  { feature: "Permission-Based Network Requests", free: "10 / mo", pro: "Unlimited", founding: "Unlimited" },
  { feature: "Create & Manage Private Communities", free: false, pro: true, founding: true },
  { feature: "Custom Invite Links & Join Approvals", free: false, pro: true, founding: true },
  { feature: "Shareable Business QR Profile", free: false, pro: true, founding: true },
  { feature: "AI Business Assistant (Approved Facts)", free: false, pro: true, founding: true },
  { feature: "Host Collaborative (Cross-Group) Communities", free: false, pro: false, founding: true },
  { feature: "Founding Member Badge & Priority Onboarding", free: false, pro: false, founding: true },
];

function Cell({ v }: { v: boolean | string }) {
  if (typeof v === "string") return <span className="text-xs font-semibold text-dsf-midnight">{v}</span>;
  return v ? (
    <Check className="mx-auto h-4 w-4 text-emerald-600" />
  ) : (
    <Minus className="mx-auto h-4 w-4 text-slate-300" />
  );
}

export default function MembershipPage() {
  return (
    <div className="min-h-screen bg-dsf-surface">
      <section className="bg-dsf-midnight py-16 text-white">
        <div className="dsf-container max-w-3xl text-center">
          <span className="dsf-kicker-dark">Membership Plans • INDICATIVE PREVIEW</span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Simple, transparent plans for Dharmapuri
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Pricing shown in INR (₹) is indicative for planning. Live billing is not yet active.
          </p>
        </div>
      </section>

      <section className="dsf-container py-12">
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`rounded-3xl p-7 ${
                p.featured
                  ? "border-2 border-dsf-gold bg-dsf-midnight text-white shadow-2xl"
                  : "border border-dsf-border bg-white text-dsf-midnight shadow-card"
              }`}
            >
              <h2 className="font-display text-xl font-bold">{p.name}</h2>
              <p className={`mt-1 text-sm ${p.featured ? "text-slate-300" : "text-dsf-muted"}`}>{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold">{p.price}</span>
                <span className={`text-xs ${p.featured ? "text-slate-300" : "text-dsf-muted"}`}>{p.period}</span>
              </div>
              <Link
                href="/auth/register"
                className={`mt-6 w-full ${p.featured ? "dsf-btn-gold" : "dsf-btn-secondary"}`}
              >
                {p.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 overflow-x-auto rounded-3xl border border-dsf-border bg-white shadow-sm">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-dsf-surface text-xs uppercase tracking-wider text-dsf-muted">
              <tr>
                <th className="px-6 py-4">Feature</th>
                <th className="px-4 py-4 text-center">Digital Free</th>
                <th className="px-4 py-4 text-center">Pro Member</th>
                <th className="px-4 py-4 text-center">Founding</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dsf-border">
              {MATRIX.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50">
                  <td className="px-6 py-3.5 font-medium text-dsf-midnight">{row.feature}</td>
                  <td className="px-4 py-3.5 text-center"><Cell v={row.free} /></td>
                  <td className="px-4 py-3.5 text-center"><Cell v={row.pro} /></td>
                  <td className="px-4 py-3.5 text-center"><Cell v={row.founding} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
