/** Builds the notification email for an estimate request (server only). */

export type EstimateSubmission = {
  name: string;
  phone: string;
  email?: string;
  /** False when the visitor typed something that isn't a valid address. */
  emailIsValid: boolean;
  address?: string;
  contactMethod?: string;
  services: string[];
  propertyType?: string;
  timeline?: string;
  details?: string;
  photoNames: string[];
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type Row = { label: string; value: string; href?: string };

export function buildEstimateEmail(submission: EstimateSubmission, siteName: string) {
  const services = submission.services.join(", ");
  const subject = `Estimate request: ${submission.name}${services ? ` (${services})` : ""}`.slice(
    0,
    200,
  );

  const rows: Row[] = [
    { label: "Name", value: submission.name },
    {
      label: "Phone",
      value: submission.phone,
      href: `tel:${submission.phone.replace(/[^\d+]/g, "")}`,
    },
  ];
  if (submission.email) {
    rows.push({
      label: "Email",
      value: submission.emailIsValid ? submission.email : `${submission.email} (not a valid address)`,
      href: submission.emailIsValid ? `mailto:${submission.email}` : undefined,
    });
  }
  const optional: [string, string | undefined][] = [
    ["Property address or ZIP", submission.address],
    ["Best way to reach", submission.contactMethod],
    ["Services", services || undefined],
    ["Property type", submission.propertyType],
    ["Timeline", submission.timeline],
    ["Details", submission.details],
    [
      "Photos",
      submission.photoNames.length
        ? `${submission.photoNames.length} attached: ${submission.photoNames.join(", ")}`
        : undefined,
    ],
  ];
  for (const [label, value] of optional) {
    if (value) rows.push({ label, value });
  }

  const htmlRows = rows
    .map((row) => {
      const value = escapeHtml(row.value);
      const content = row.href
        ? `<a href="${escapeHtml(row.href)}" style="color:#B81616">${value}</a>`
        : value;
      return `<tr><th align="left" valign="top" style="padding:8px 16px 8px 0;font-weight:600;white-space:nowrap">${escapeHtml(
        row.label,
      )}</th><td style="padding:8px 0;white-space:pre-wrap">${content}</td></tr>`;
    })
    .join("");

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#111">
<p style="margin:0 0 16px">New estimate request from the ${escapeHtml(siteName)} website.</p>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">${htmlRows}</table>
</div>`;

  const text = [
    `New estimate request from the ${siteName} website.`,
    "",
    ...rows.map((row) => `${row.label}: ${row.value}`),
  ].join("\n");

  return { subject, html, text };
}
