import type { ReactNode } from "react";

type SectionIntroProps = {
  eyebrow: string;
  title: ReactNode;
  titleId: string;
  /** Short paragraph shown to the right of the heading on wide screens. */
  aside?: ReactNode;
};

/** Eyebrow + H2 on the left, optional intro paragraph on the right. */
export function SectionIntro({ eyebrow, title, titleId, aside }: SectionIntroProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
      <div className="flex min-w-0 max-w-[680px] flex-[1_1_520px] flex-col gap-4">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={titleId} className="heading-2">
          {title}
        </h2>
      </div>
      {aside ? (
        <p className="m-0 min-w-0 max-w-[420px] flex-[1_1_320px] text-body text-muted">
          {aside}
        </p>
      ) : null}
    </div>
  );
}
