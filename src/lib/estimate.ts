import { getTrade, tradeListOrder } from "@/data/site";

/**
 * Estimate form options and limits, shared by the form (src/components/
 * Estimate/EstimateForm.tsx) and the API route (src/app/api/estimate/route.ts)
 * so both enforce the same rules.
 */

export const MAX_PHOTOS = 5;
/** 10 MB across all photos. */
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
/** Photos plus the text fields and multipart overhead. */
export const MAX_REQUEST_BYTES = MAX_PHOTO_BYTES + 1024 * 1024;

export const FIELD_MAX_LENGTH = {
  name: 200,
  phone: 40,
  email: 254,
  address: 300,
  details: 5000,
} as const;

/** Name of the visually hidden spam trap. People never fill it in. */
export const HONEYPOT_FIELD = "leave_blank";

export type Option = { value: string; label: string };

export const serviceOptions: Option[] = [
  ...tradeListOrder.map((slug) => {
    const trade = getTrade(slug);
    return { value: trade.slug, label: trade.formLabel ?? trade.name };
  }),
  { value: "maintenance-plan", label: "Maintenance plan" },
  { value: "other", label: "Something else" },
];

export const propertyOptions: (Option & { description: string })[] = [
  { value: "home", label: "Home", description: "House, condo or townhome" },
  {
    value: "rental",
    label: "Rental property",
    description: "Apartments and multi-unit buildings",
  },
  {
    value: "commercial",
    label: "Commercial",
    description: "Offices, retail and other businesses",
  },
];

export const timelineOptions: Option[] = [
  { value: "asap", label: "As soon as possible" },
  { value: "month", label: "Within a month" },
  { value: "quarter", label: "In 1–3 months" },
  { value: "planning", label: "Just planning ahead" },
];

export const contactMethodOptions: Option[] = [
  { value: "call", label: "Call" },
  { value: "text", label: "Text" },
  { value: "email", label: "Email" },
];

export function optionLabel(options: Option[], value: string): string | undefined {
  return options.find((option) => option.value === value)?.label;
}

export function isServiceValue(value: string | null | undefined): value is string {
  return !!value && serviceOptions.some((option) => option.value === value);
}

export const PHONE_ERROR = "Enter a phone number with at least 7 digits.";

export function isValidPhone(value: string): boolean {
  return (value.match(/\d/g) ?? []).length >= 7;
}

/** Same rule browsers apply to <input type="email">. */
const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}

type FileLike = { name: string; type: string; size: number };

const IMAGE_EXTENSION = /\.(jpe?g|png|gif|webp|heic|heif|avif|bmp|tiff?)$/i;

export function isImageFile(file: FileLike): boolean {
  return file.type.startsWith("image/") || IMAGE_EXTENSION.test(file.name);
}

/** Returns what's wrong with a set of photos, or null when they're within limits. */
export function checkPhotos(files: FileLike[]): string | null {
  if (files.length > MAX_PHOTOS) {
    return `You can add up to ${MAX_PHOTOS} photos.`;
  }
  if (files.some((file) => !isImageFile(file))) {
    return "Only image files can be added.";
  }
  const total = files.reduce((sum, file) => sum + file.size, 0);
  if (total > MAX_PHOTO_BYTES) {
    return "Photos can be up to 10 MB in total.";
  }
  return null;
}

export function formatMegabytes(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return `${mb < 0.1 ? "0.1" : mb.toFixed(1)} MB`;
}
