import { Buffer } from "node:buffer";
import { NextResponse } from "next/server";
import { business } from "@/data/site";
import { buildEstimateEmail } from "@/lib/estimate-email";
import {
  FIELD_MAX_LENGTH,
  HONEYPOT_FIELD,
  MAX_PHOTO_BYTES,
  MAX_REQUEST_BYTES,
  PHONE_ERROR,
  checkPhotos,
  contactMethodOptions,
  isValidEmail,
  isValidPhone,
  optionLabel,
  propertyOptions,
  serviceOptions,
  timelineOptions,
} from "@/lib/estimate";

// Cloudflare Pages (@cloudflare/next-on-pages) runs every dynamic route on the edge.
export const runtime = "edge";

/**
 * POST /api/estimate: validates the estimate form and emails it to the
 * business through Resend's REST API.
 *
 * Environment variables (set in Cloudflare Pages, never committed):
 *   RESEND_API_KEY       Resend API key
 *   ESTIMATE_TO_EMAIL    optional; where requests go (comma-separate several).
 *                        Defaults to business.email in src/data/site.ts.
 *   ESTIMATE_FROM_EMAIL  sender on a domain verified in Resend,
 *                        e.g. "1 Stop Website <estimates@yourdomain.com>"
 *
 * Responds { ok: true } only after Resend has accepted the email. Requests
 * sent with `Accept: application/json` (the form's fetch) get JSON; a plain
 * HTML form post is redirected back to /estimate?status=sent|error.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RESEND_TIMEOUT_MS = 20_000;

type ErrorCode = "invalid" | "too_large" | "rejected" | "not_configured" | "send_failed";
type Result = { ok: true } | { ok: false; error: ErrorCode; fields?: Record<string, string> };

function readText(form: FormData, name: string, maxLength: number): string {
  const value = form.get(name);
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/** Single-line fields: control characters (newlines, tabs) become spaces. */
function readLine(form: FormData, name: string, maxLength: number): string {
  return readText(form, name, maxLength)
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .trim();
}

const EXTENSION_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/heif": "heif",
  "image/avif": "avif",
};

function attachmentName(file: File, index: number): string {
  const cleaned = file.name.replace(/[^\w.\- ]+/g, "_").trim().slice(-100);
  if (/\.[a-z0-9]{2,5}$/i.test(cleaned)) return cleaned;
  const extension = EXTENSION_BY_TYPE[file.type] ?? "jpg";
  return `${cleaned || `photo-${index + 1}`}.${extension}`;
}

export async function POST(request: Request) {
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");
  const respond = (status: number, result: Result) => {
    if (wantsJson) {
      return NextResponse.json(result, { status, headers: { "Cache-Control": "no-store" } });
    }
    return new Response(null, {
      status: 303,
      headers: { Location: `/estimate?status=${result.ok ? "sent" : "error"}` },
    });
  };

  const apiKey = process.env.RESEND_API_KEY;
  // Requests go to the business inbox unless ESTIMATE_TO_EMAIL overrides it.
  const toList = process.env.ESTIMATE_TO_EMAIL?.trim() || business.email;
  const from = process.env.ESTIMATE_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error(
      "Estimate form: RESEND_API_KEY and ESTIMATE_FROM_EMAIL must both be set.",
    );
    return respond(503, { ok: false, error: "not_configured" });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (declaredLength > MAX_REQUEST_BYTES) {
    return respond(413, { ok: false, error: "too_large" });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return respond(400, { ok: false, error: "invalid" });
  }

  // Spam trap. Never report success for it, so a real person who somehow
  // filled it in sees the "please call us" message instead of a false success.
  if (readText(form, HONEYPOT_FIELD, 200)) {
    return respond(400, { ok: false, error: "rejected" });
  }

  const name = readLine(form, "name", FIELD_MAX_LENGTH.name);
  const phone = readLine(form, "phone", FIELD_MAX_LENGTH.phone);
  const photos = form
    .getAll("photos")
    .filter((value): value is File => typeof value !== "string" && value.size > 0);

  const fields: Record<string, string> = {};
  if (!name) fields.name = "Enter your name.";
  if (!phone) fields.phone = "Enter your phone number.";
  else if (!isValidPhone(phone)) fields.phone = PHONE_ERROR;
  const photoProblem = checkPhotos(photos);
  if (photoProblem) fields.photos = photoProblem;

  if (Object.keys(fields).length > 0) {
    const tooLarge = photos.reduce((sum, file) => sum + file.size, 0) > MAX_PHOTO_BYTES;
    return respond(tooLarge ? 413 : 400, {
      ok: false,
      error: tooLarge ? "too_large" : "invalid",
      fields,
    });
  }

  // Optional fields never block a request: unknown choices are dropped and an
  // invalid email is passed along as typed (but not used as Reply-To).
  const email = readLine(form, "email", FIELD_MAX_LENGTH.email);
  const emailIsValid = email !== "" && isValidEmail(email);
  const services = Array.from(
    new Set(form.getAll("service").filter((value): value is string => typeof value === "string")),
  )
    .map((value) => optionLabel(serviceOptions, value))
    .filter((label): label is string => !!label);
  const photoNames = photos.map(attachmentName);

  const { subject, html, text } = buildEstimateEmail(
    {
      name,
      phone,
      email: email || undefined,
      emailIsValid,
      address: readLine(form, "address", FIELD_MAX_LENGTH.address) || undefined,
      contactMethod: optionLabel(contactMethodOptions, readText(form, "method", 40)),
      services,
      propertyType: optionLabel(propertyOptions, readText(form, "property", 40)),
      timeline: optionLabel(timelineOptions, readText(form, "timeline", 40)),
      details: readText(form, "details", FIELD_MAX_LENGTH.details) || undefined,
      photoNames,
    },
    business.name,
  );

  const attachments = await Promise.all(
    photos.map(async (file, index) => ({
      filename: photoNames[index],
      content: Buffer.from(await file.arrayBuffer()).toString("base64"),
    })),
  );

  const payload = {
    from,
    to: toList
      .split(",")
      .map((address) => address.trim())
      .filter(Boolean),
    subject,
    html,
    text,
    ...(emailIsValid ? { reply_to: email } : {}),
    ...(attachments.length > 0 ? { attachments } : {}),
  };

  let response: Response;
  try {
    response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
  } catch (error) {
    console.error("Estimate form: could not reach Resend.", error);
    return respond(502, { ok: false, error: "send_failed" });
  }

  const body = (await response.json().catch(() => null)) as {
    id?: unknown;
    message?: unknown;
  } | null;
  if (!response.ok || typeof body?.id !== "string") {
    console.error(
      `Estimate form: Resend did not accept the email (HTTP ${response.status}).`,
      body?.message ?? "",
    );
    return respond(502, { ok: false, error: "send_failed" });
  }

  return respond(200, { ok: true });
}
