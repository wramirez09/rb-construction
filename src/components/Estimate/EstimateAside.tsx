import { Fragment } from "react";
import { Icon } from "@/components/UI/Icon";
import { business, estimateAssurances, estimateNextSteps } from "@/data/site";

const panelClass =
  "flex flex-col gap-5 rounded-[20px] border border-white/[0.08] bg-band p-7";
const panelHeadingClass = "m-0 text-lg font-semibold leading-[1.3] text-ink";
const termClass = "text-[13px] leading-[1.4] text-faint";
const detailClass = "m-0 mt-1 text-[15px] leading-[1.6]";

export function EstimateAside() {
  const { address, email, hours, phone } = business;

  return (
    <aside
      aria-label="Contact and next steps"
      className="flex min-w-0 flex-[1_1_340px] flex-col gap-5"
    >
      <div className={panelClass}>
        <h2 className={panelHeadingClass}>Prefer to talk?</h2>
        <a
          href={phone.href}
          className="btn-red flex h-[54px] items-center justify-center gap-2.5 rounded-xl text-[17px] font-semibold no-underline"
        >
          <Icon name="phone" size={18} />
          {phone.display}
        </a>
        <dl className="m-0 flex flex-col gap-4">
          <div>
            <dt className={termClass}>Email</dt>
            <dd className={detailClass}>
              <a
                href={`mailto:${email}`}
                className="text-ink no-underline [overflow-wrap:anywhere]"
              >
                {email}
              </a>
            </dd>
          </div>
          <div>
            <dt className={termClass}>Office</dt>
            <dd className={`${detailClass} text-muted`}>
              {address.street && (
                <>
                  {address.street}
                  <br />
                </>
              )}
              {address.city}, {address.region} {address.postalCode}
            </dd>
          </div>
          {hours.length > 0 && (
            <div>
              <dt className={termClass}>Hours</dt>
              <dd className={`${detailClass} text-muted`}>
                {hours.map((line, index) => (
                  <Fragment key={line}>
                    {index > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </div>

      <div className={panelClass}>
        <h2 className={panelHeadingClass}>What happens next</h2>
        <ol className="m-0 flex list-none flex-col gap-[18px] p-0">
          {estimateNextSteps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-lg border border-brand/40 bg-brand/[0.12] text-sm font-semibold text-accent"
              >
                {index + 1}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[15px] font-semibold leading-[1.4] text-ink">
                  {step.title}
                </span>
                <span className="text-sm leading-[1.5] text-muted">
                  {step.body}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <ul className="m-0 flex list-none flex-col gap-3 px-1 pb-0 pt-1 text-sm leading-[1.4] text-muted">
        {estimateAssurances.map((line) => (
          <li key={line} className="flex items-center gap-2.5">
            <Icon
              name="check"
              size={16}
              strokeWidth={2.4}
              className="flex-none text-accent"
            />
            {line}
          </li>
        ))}
      </ul>
    </aside>
  );
}
