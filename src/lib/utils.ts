import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Language } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 72);
}

export function pickLang(lang: Language, en?: string | null, ta?: string | null): string {
  if (lang === "ta" && ta && ta.trim().length > 0) return ta;
  return en || ta || "";
}

export function safeUrl(url?: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function formatDate(dateStr: string | null | undefined, lang: Language): string {
  if (!dateStr) return lang === "ta" ? "தேதி அறிவிக்கப்படும்" : "Date TBA";
  try {
    return new Intl.DateTimeFormat(lang === "ta" ? "ta-IN" : "en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const ALLOWED_DOC_TYPES = ["application/pdf"];
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5MB

export function validateUploadFile(
  file: File,
  kind: "image" | "document" | "any" = "any"
): { ok: true } | { ok: false; errorEn: string; errorTa: string } {
  if (file.size > MAX_UPLOAD_BYTES) {
    return {
      ok: false,
      errorEn: "File must be 5 MB or smaller.",
      errorTa: "கோப்பு 5 MB அல்லது அதற்குக் குறைவாக இருக்க வேண்டும்.",
    };
  }
  const allowed =
    kind === "image"
      ? ALLOWED_IMAGE_TYPES
      : kind === "document"
      ? ALLOWED_DOC_TYPES
      : [...ALLOWED_IMAGE_TYPES, ...ALLOWED_DOC_TYPES];

  if (!allowed.includes(file.type)) {
    return {
      ok: false,
      errorEn:
        kind === "image"
          ? "Only JPG, PNG, or WebP images are permitted."
          : kind === "document"
          ? "Only PDF documents are permitted."
          : "Only JPG, PNG, WebP images or PDF documents are permitted.",
      errorTa:
        kind === "image"
          ? "JPG, PNG அல்லது WebP படங்கள் மட்டுமே அனுமதிக்கப்படுகின்றன."
          : kind === "document"
          ? "PDF ஆவணங்கள் மட்டுமே அனுமதிக்கப்படுகின்றன."
          : "JPG, PNG, WebP படங்கள் அல்லது PDF ஆவணங்கள் மட்டுமே அனுமதிக்கப்படுகின்றன.",
    };
  }
  return { ok: true };
}
