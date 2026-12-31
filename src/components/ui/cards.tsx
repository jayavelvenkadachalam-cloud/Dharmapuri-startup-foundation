"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  Heart,
  MapPin,
  Network,
  Rocket,
  Sparkles,
  UserRound,
  Users,
  Wrench,
} from "lucide-react";
import { Badge } from "./primitives";
import type { ClubDemoEvent, ClubProgram, DemoMentor, OfficialResource } from "@/lib/data/club-demo";
import type { Language } from "@/lib/types";

const PROGRAM_ICONS = {
  rocket: Rocket,
  users: Users,
  sparkles: Sparkles,
  heart: Heart,
  wrench: Wrench,
  network: Network,
};

export function ProgramCard({ program, lang }: { program: ClubProgram; lang: Language }) {
  const Icon = PROGRAM_ICONS[program.icon];
  const benefits = lang === "ta" ? program.benefitsTa : program.benefitsEn;
  return (
    <article className="dsc-card flex flex-col p-5 sm:p-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dsc-sage text-dsc-forest">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-display text-xl font-bold text-dsc-forest">
        {lang === "ta" ? program.titleTa : program.titleEn}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-dsc-muted">
        {lang === "ta" ? program.descTa : program.descEn}
      </p>
      <ul className="mt-4 space-y-1.5 text-xs text-dsc-ink/85">
        {benefits.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-dsc-orange" aria-hidden="true" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 border-t border-dsc-border pt-3 text-xs text-dsc-muted">
        <strong className="text-dsc-ink">{lang === "ta" ? "யார் விண்ணப்பிக்கலாம்: " : "Who can apply: "}</strong>
        {lang === "ta" ? program.whoTa : program.whoEn}
      </p>
      <Link href={program.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-dsc-forest hover:text-dsc-orange">
        {lang === "ta" ? program.ctaTa : program.ctaEn}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}

export function MentorCard({
  mentor,
  lang,
  onConnect,
}: {
  mentor: DemoMentor;
  lang: Language;
  onConnect: (mentor: DemoMentor) => void;
}) {
  return (
    <article className="dsc-card flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dsc-forest text-white">
          <UserRound className="h-6 w-6" aria-hidden="true" />
        </div>
        <Badge tone="orange">DEMO PROFILE</Badge>
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-dsc-forest">{mentor.name}</h3>
      <p className="text-xs font-semibold text-dsc-orange">{mentor.industry} • {mentor.experienceYears}</p>
      <p className="mt-1 inline-flex items-center gap-1 text-xs text-dsc-muted">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {mentor.location}
      </p>
      <p className="mt-3 flex-1 text-sm text-dsc-muted">
        {lang === "ta" ? mentor.bioTa : mentor.bioEn}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {mentor.expertise.map((e) => (
          <Badge key={e} tone="sage">{e}</Badge>
        ))}
      </div>
      <button type="button" onClick={() => onConnect(mentor)} className="dsc-btn-secondary mt-5 w-full">
        {lang === "ta" ? "தொடர்பு கொள்க" : "Connect"}
      </button>
    </article>
  );
}

export function EventCard({
  event,
  lang,
  onRegister,
}: {
  event: ClubDemoEvent;
  lang: Language;
  onRegister: (event: ClubDemoEvent) => void;
}) {
  return (
    <article className="dsc-card overflow-hidden flex flex-col">
      <div className="relative h-44 bg-dsc-sage">
        <img
          src={event.image}
          alt={lang === "ta" ? event.titleTa : event.titleEn}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <Badge tone="orange">SAMPLE / DEMO</Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-dsc-forest">{event.category}</span>
          <span className="text-dsc-muted">{event.seats}</span>
        </div>
        <h3 className="mt-2 font-display text-lg font-bold text-dsc-forest">
          {lang === "ta" ? event.titleTa : event.titleEn}
        </h3>
        <p className="mt-2 flex-1 text-sm text-dsc-muted">
          {lang === "ta" ? event.descTa : event.descEn}
        </p>
        <div className="mt-4 space-y-1 border-t border-dsc-border pt-3 text-xs text-dsc-muted">
          <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-dsc-orange" aria-hidden="true" /> {event.date} • {event.time}</div>
          <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-dsc-forest" aria-hidden="true" /> {lang === "ta" ? event.locationTa : event.locationEn}</div>
        </div>
        <button type="button" onClick={() => onRegister(event)} className="dsc-btn-primary mt-4 w-full">
          {lang === "ta" ? "பதிவு செய்க" : "Register"}
        </button>
      </div>
    </article>
  );
}

export function ResourceCard({ resource, lang }: { resource: OfficialResource; lang: Language }) {
  return (
    <article className="dsc-card flex flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge tone="sage">{resource.category}</Badge>
        <span className="text-[11px] text-dsc-muted">Updated {resource.lastUpdated}</span>
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-dsc-forest">
        {lang === "ta" ? resource.titleTa : resource.titleEn}
      </h3>
      <p className="mt-2 flex-1 text-sm text-dsc-muted">
        {lang === "ta" ? resource.descTa : resource.descEn}
      </p>
      <p className="mt-4 border-t border-dsc-border pt-3 text-xs text-dsc-muted">
        <strong className="text-dsc-ink">{lang === "ta" ? "தகுதி: " : "Eligibility: "}</strong>
        {lang === "ta" ? resource.eligibilityTa : resource.eligibilityEn}
      </p>
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="dsc-btn-secondary mt-4 w-full"
      >
        {lang === "ta" ? "அதிகாரப்பூர்வ இணையதளம்" : "Official Website"}
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </article>
  );
}

export function TestimonialCard({
  quote,
  label,
}: {
  quote: string;
  label: string;
}) {
  return (
    <figure className="dsc-card flex flex-col justify-between p-6">
      <Badge tone="orange" className="self-start">COMING SOON</Badge>
      <blockquote className="mt-4 text-sm italic leading-relaxed text-dsc-muted">“{quote}”</blockquote>
      <figcaption className="mt-4 border-t border-dsc-border pt-3 text-xs font-semibold text-dsc-forest">
        {label}
      </figcaption>
    </figure>
  );
}
