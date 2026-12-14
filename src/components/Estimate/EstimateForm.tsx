"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { Icon } from "@/components/UI/Icon";
import { business } from "@/data/site";
import {
  FIELD_MAX_LENGTH,
  HONEYPOT_FIELD,
  PHONE_ERROR,
  checkPhotos,
  contactMethodOptions,
  formatMegabytes,
  isServiceValue,
  isValidPhone,
  propertyOptions,
  serviceOptions,
  timelineOptions,
} from "@/lib/estimate";

type Status = "idle" | "sending" | "sent" | "error";

const questionClass =
  "m-0 flex items-baseline gap-3 text-[19px] font-semibold leading-[1.3] text-ink";
const labelClass = "text-sm font-medium leading-[1.4] text-ink";
const inputClass = "field h-[50px] px-4";
const ghostButtonClass =
  "btn-ghost inline-flex h-[50px] items-center rounded-[10px] border-white/[0.18] px-5 text-[15px] font-semibold no-underline";

function QuestionNumber({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="w-[22px] flex-none font-display text-sm font-semibold tracking-[0.04em] text-accent"
    >
      {children}
    </span>
  );
}

function RequiredMark() {
  return (
    <span aria-hidden="true" className="text-accent">
      *
    </span>
  );
}

function PhoneLink() {
  return (
    <a href={business.phone.href} className="whitespace-nowrap font-semibold text-ink underline">
      {business.phone.display}
    </a>
  );
}

/**
 * Reads ?service= (pre-check trades, from links like /estimate?service=painting
 * or the home hero's list form, which can send several: ?service=a&service=b)
 * and ?status= (set by the API when the form was posted before JavaScript
 * loaded). Kept in its own Suspense boundary so the form itself stays in the
 * static HTML.
 */
function SearchParamsSync({
  onChange,
}: {
  onChange: (services: string[], status: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const serviceKey = searchParams.getAll("service").join(",");
  const status = searchParams.get("status");
  useEffect(() => {
    onChange(serviceKey ? serviceKey.split(",") : [], status);
  }, [serviceKey, status, onChange]);
  return null;
}

type EstimateFormProps = {
  /**
   * Service pages by trade slug, for the link back on the confirmation.
   * Passed from the server so the service copy isn't bundled into this page.
   */
  servicePageLinks: Record<string, { href: string; label: string }>;
};

export default function EstimateForm({ servicePageLinks }: EstimateFormProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [services, setServices] = useState<string[]>([]);
  const [photoSummary, setPhotoSummary] = useState<{ count: number; bytes: number } | null>(
    null,
  );
  const [photoError, setPhotoError] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const confirmationHeadingRef = useRef<HTMLHeadingElement>(null);

  const applySearchParams = useCallback((requested: string[], result: string | null) => {
    const valid = requested.filter(isServiceValue);
    if (valid.length > 0) {
      setServices((current) => [...current, ...valid.filter((v) => !current.includes(v))]);
    }
    if (result === "sent") setStatus("sent");
    if (result === "error") setStatus("error");
  }, []);

  useEffect(() => {
    if (status !== "sent") return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    confirmationHeadingRef.current?.focus({ preventScroll: true });
  }, [status]);

  function handleServiceChange(event: ChangeEvent<HTMLInputElement>) {
    const { value, checked } = event.currentTarget;
    setServices((current) =>
      checked
        ? current.includes(value)
          ? current
          : [...current, value]
        : current.filter((item) => item !== value),
    );
  }

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const value = input.value.trim();
    input.setCustomValidity(value === "" || isValidPhone(value) ? "" : PHONE_ERROR);
  }

  function handlePhotosChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const files = Array.from(input.files ?? []);
    const problem = checkPhotos(files);
    if (problem) {
      input.value = "";
      setPhotoSummary(null);
      setPhotoError(problem);
      return;
    }
    setPhotoError(null);
    setPhotoSummary(
      files.length > 0
        ? { count: files.length, bytes: files.reduce((sum, file) => sum + file.size, 0) }
        : null,
    );
  }

  function clearPhotos() {
    const input = photoInputRef.current;
    if (input) {
      input.value = "";
      input.focus();
    }
    setPhotoSummary(null);
    setPhotoError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const problem = checkPhotos(Array.from(photoInputRef.current?.files ?? []));
    if (problem) {
      setPhotoError(problem);
      photoInputRef.current?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = (await response.json().catch(() => null)) as { ok?: unknown } | null;
      // Only a confirmed send counts as success; anything else keeps the form
      // filled in and asks the visitor to call.
      setStatus(response.ok && result?.ok === true ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  function startOver() {
    setServices([]);
    setPhotoSummary(null);
    setPhotoError(null);
    setStatus("idle");
    if (window.location.search) router.replace(pathname, { scroll: false });
  }

  // On the confirmation, link back to the service page of the first requested
  // trade that has one.
  const backLink = serviceOptions
    .filter((option) => services.includes(option.value))
    .map((option) => servicePageLinks[option.value])
    .find((link) => link !== undefined) ?? { href: "/", label: "Back to home" };

  const sending = status === "sending";

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsSync onChange={applySearchParams} />
      </Suspense>

      {status === "sent" ? (
        <div
          role="status"
          className="flex flex-col items-start gap-5 rounded-[20px] border border-white/[0.08] bg-band p-[clamp(28px,4vw,48px)]"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brand/40 bg-brand/[0.12]">
            <Icon name="check" size={26} strokeWidth={2.2} className="text-accent" />
          </span>
          <h2
            ref={confirmationHeadingRef}
            tabIndex={-1}
            className="m-0 font-display text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-ink"
          >
            Request received.
          </h2>
          <p className="m-0 max-w-[520px] text-[17px] leading-[1.65] text-muted">
            {"Thanks. We'll reach out to schedule your free estimate. Need us sooner? Call "}
            <PhoneLink />.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={backLink.href} className={ghostButtonClass}>
              {backLink.label}
            </Link>
            <button type="button" onClick={startOver} className={`${ghostButtonClass} bg-transparent`}>
              Send another request
            </button>
          </div>
        </div>
      ) : (
        <form
          action="/api/estimate"
          method="post"
          encType="multipart/form-data"
          onSubmit={handleSubmit}
          aria-label="Estimate request"
          className="flex flex-col gap-10 rounded-[20px] border border-white/[0.08] bg-band p-[clamp(24px,4vw,44px)]"
        >
          <div role="group" aria-labelledby="q-service" className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <h2 id="q-service" className={questionClass}>
                <QuestionNumber>01</QuestionNumber>
                What do you need help with?
              </h2>
              <p className="m-0 pl-[34px] text-sm leading-[1.4] text-faint">Select all that apply.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {serviceOptions.map((option) => (
                <label key={option.value} className="chip px-4">
                  <input
                    type="checkbox"
                    name="service"
                    value={option.value}
                    checked={services.includes(option.value)}
                    onChange={handleServiceChange}
                    className="m-0 h-4 w-4 accent-brand"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>

          <div role="radiogroup" aria-labelledby="q-property" className="flex flex-col gap-4">
            <h2 id="q-property" className={questionClass}>
              <QuestionNumber>02</QuestionNumber>
              What kind of property is it?
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] gap-3">
              {propertyOptions.map((option) => (
                <label key={option.value} className="opt">
                  <input
                    type="radio"
                    name="property"
                    value={option.value}
                    className="m-0 mt-0.5 h-[18px] w-[18px] flex-none accent-brand"
                  />
                  <span className="flex flex-col gap-1">
                    <span className="text-base font-semibold leading-[1.3] text-ink">
                      {option.label}
                    </span>
                    <span className="text-sm leading-[1.45] text-muted">{option.description}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div role="group" aria-labelledby="q-project" className="flex flex-col gap-5">
            <h2 id="q-project" className={questionClass}>
              <QuestionNumber>03</QuestionNumber>
              Tell us about the project
            </h2>
            <div className="flex flex-col gap-2">
              <label htmlFor="details" className={labelClass}>
                Describe the work
              </label>
              <textarea
                id="details"
                name="details"
                rows={4}
                maxLength={FIELD_MAX_LENGTH.details}
                placeholder="What needs work, which rooms, and anything we should know."
                className="field min-h-[136px] resize-y px-4 py-3.5 leading-[1.55]"
              />
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-5 gap-y-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="timeline" className={labelClass}>
                  When do you want it done?
                </label>
                <div className="relative">
                  <select
                    id="timeline"
                    name="timeline"
                    defaultValue=""
                    className="field h-[50px] cursor-pointer appearance-none pl-4 pr-11"
                  >
                    <option value="">Choose a timeline</option>
                    {timelineOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="chevronDown"
                    size={18}
                    className="pointer-events-none absolute right-4 top-4 text-muted"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className={labelClass}>Photos</span>
                <div className="relative">
                  <input
                    ref={photoInputRef}
                    id="photos"
                    name="photos"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotosChange}
                    aria-describedby="photos-status"
                    className="absolute left-0 top-0 h-px w-px overflow-hidden opacity-0"
                  />
                  <label htmlFor="photos" className="drop">
                    <Icon name="upload" size={18} className="flex-none text-accent" />
                    Add photos of the area (optional)
                  </label>
                </div>
                {photoError ? (
                  <p id="photos-status" role="alert" className="m-0 text-sm leading-[1.4] text-accent">
                    {photoError}
                  </p>
                ) : photoSummary ? (
                  <p
                    id="photos-status"
                    className="m-0 flex flex-wrap items-center gap-x-3 text-sm leading-[1.4] text-muted"
                  >
                    {photoSummary.count} {photoSummary.count === 1 ? "photo" : "photos"} added (
                    {formatMegabytes(photoSummary.bytes)})
                    <button
                      type="button"
                      onClick={clearPhotos}
                      className="font-semibold text-ink underline"
                    >
                      Remove
                    </button>
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <div role="group" aria-labelledby="q-contact" className="flex flex-col gap-5">
            <h2 id="q-contact" className={questionClass}>
              <QuestionNumber>04</QuestionNumber>
              How can we reach you?
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-5 gap-y-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className={labelClass}>
                  Full name <RequiredMark />
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  maxLength={FIELD_MAX_LENGTH.name}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className={labelClass}>
                  Phone <RequiredMark />
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  maxLength={FIELD_MAX_LENGTH.phone}
                  onChange={handlePhoneChange}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={FIELD_MAX_LENGTH.email}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="address" className={labelClass}>
                  Property address or ZIP
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  maxLength={FIELD_MAX_LENGTH.address}
                  className={inputClass}
                />
              </div>
            </div>
            <div role="radiogroup" aria-labelledby="q-method" className="flex flex-col gap-2.5">
              <span id="q-method" className={labelClass}>
                Best way to reach you
              </span>
              <div className="flex flex-wrap gap-2.5">
                {contactMethodOptions.map((option) => (
                  <label key={option.value} className="chip px-[18px]">
                    <input
                      type="radio"
                      name="method"
                      value={option.value}
                      className="m-0 h-4 w-4 accent-brand"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Spam trap: hidden from people and assistive technology. */}
          <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
            <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
            <input
              id={HONEYPOT_FIELD}
              name={HONEYPOT_FIELD}
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {status === "error" && (
            <div
              role="alert"
              className="rounded-xl border border-brand/40 bg-brand/[0.12] px-4 py-3.5 text-[15px] leading-[1.5] text-ink"
            >
              {"Sorry, your request didn't go through. Please call us at "}
              <PhoneLink />, or try again in a moment.
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/[0.08] pt-7">
            <button
              type="submit"
              disabled={sending}
              className="btn-red inline-flex h-14 items-center justify-center gap-2.5 rounded-xl border-0 px-7 text-base font-semibold disabled:cursor-progress disabled:opacity-75"
            >
              {sending ? "Sending…" : "Request my free estimate"}
              <Icon name="arrowRight" size={18} strokeWidth={2} />
            </button>
            <p className="m-0 flex-[1_1_240px] text-sm leading-[1.5] text-faint">
              Free and no obligation. Name and phone are required.
            </p>
          </div>
        </form>
      )}
    </>
  );
}
