import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "page";
}

export function summarizeText(items: string[], max = 6) {
  return items
    .filter(Boolean)
    .slice(0, max)
    .join("\n");
}

export function validateTransformUrl(input: string) {
  try {
    const url = new URL(input.startsWith("http") ? input : `https://${input}`);
    const hostname = url.hostname.toLowerCase();

    if (!["http:", "https:"].includes(url.protocol)) {
      return { ok: false as const, error: "Only HTTP and HTTPS URLs are supported." };
    }

    if (
      hostname === "localhost" ||
      hostname.endsWith(".local") ||
      hostname.startsWith("127.") ||
      hostname.startsWith("10.") ||
      hostname.startsWith("192.168.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname)
    ) {
      return { ok: false as const, error: "Local and private network URLs are not allowed." };
    }

    return { ok: true as const, url: url.toString() };
  } catch {
    return { ok: false as const, error: "Please enter a valid website URL." };
  }
}
