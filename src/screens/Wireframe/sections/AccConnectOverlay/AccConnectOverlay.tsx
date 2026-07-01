import { CSSProperties, useId } from "react";

type AccConnectOverlayProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const AccConnectOverlay = ({
  open,
  onClose,
  onConfirm,
}: AccConnectOverlayProps): JSX.Element | null => {
  const titleId = useId();
  const descriptionId = useId();

  if (!open) {
    return null;
  }

  const delayedFadeIn = {
    "--animation-delay": "0.06s",
  } as CSSProperties;

  const descriptionParagraphs = [
    "Autodesk Construction Cloud (ACC) is where your firm&#39;s project files live. Connecting Swapp lets it read your RVT files and project structure — no manual uploads needed.",
    "You&#39;ll be redirected to Autodesk to authorize. You&#39;ll return to Swapp automatically once done.",
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000bf] animate-fade-in"
      onClick={onClose}
      aria-hidden="true"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClick={(event) => event.stopPropagation()}
        style={delayedFadeIn}
        className="animate-fade-in relative flex w-[600px] flex-col items-start overflow-hidden rounded-[18px] bg-[#434447] px-0 py-[60px] before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:rounded-[18px] before:p-[1px] before:content-[''] before:[background:linear-gradient(115deg,rgba(255,255,255,1)_0%,rgba(128,128,128,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude]"
      >
        <div className="relative flex w-full items-center gap-3 px-[60px] pb-[30px] pt-0">
          <h2
            id={titleId}
            className="relative flex flex-1 items-center font-text-title-lg text-[length:var(--text-title-lg-font-size)] font-[number:var(--text-title-lg-font-weight)] leading-[var(--text-title-lg-line-height)] tracking-[var(--text-title-lg-letter-spacing)] text-neutral-50 [font-style:var(--text-title-lg-font-style)]"
          >
            Connect to ACC
          </h2>
        </div>

        <div className="relative flex w-full flex-col items-start gap-3 px-[60px] pb-[30px] pt-0">
          <h3 className="relative self-stretch font-text-title-lg text-[length:var(--text-title-lg-font-size)] font-[number:var(--text-title-lg-font-weight)] leading-[var(--text-title-lg-line-height)] tracking-[var(--text-title-lg-letter-spacing)] text-neutral-50 [font-style:var(--text-title-lg-font-style)]">
            Authorize Autodesk access
          </h3>
          <div
            id={descriptionId}
            className="relative self-stretch font-text-body-lg text-[length:var(--text-body-lg-font-size)] font-[number:var(--text-body-lg-font-weight)] leading-[var(--text-body-lg-line-height)] tracking-[var(--text-body-lg-letter-spacing)] text-neutral-50 [font-style:var(--text-body-lg-font-style)]"
          >
            {descriptionParagraphs.map((paragraph, index) => (
              <p key={paragraph} className={index > 0 ? "mt-6" : ""}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="relative flex w-full items-center justify-end gap-3 px-[60px] py-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full border-2 border-solid border-neutral-50 px-[30px] py-1.5 focus-visible:ring-2 focus-visible:ring-neutral-50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#434447]"
          >
            <span className="font-text-body-lg text-[length:var(--text-body-lg-font-size)] font-[number:var(--text-body-lg-font-weight)] leading-[var(--text-body-lg-line-height)] tracking-[var(--text-body-lg-letter-spacing)] text-neutral-50 [font-style:var(--text-body-lg-font-style)]">
              Cancel
            </span>
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex h-[42px] items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#5e41e3] px-[30px] py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#434447]"
          >
            <span className="font-text-body-lg text-[length:var(--text-body-lg-font-size)] font-[number:var(--text-body-lg-font-weight)] leading-[var(--text-body-lg-line-height)] tracking-[var(--text-body-lg-letter-spacing)] text-white [font-style:var(--text-body-lg-font-style)]">
              Go to Autodesk
            </span>
          </button>
        </div>

        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute right-[18px] top-[18px] z-[2] inline-flex h-[30px] w-[30px] items-center justify-center rounded-full text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#434447]"
        >
          <span aria-hidden="true" className="text-2xl leading-none">
            ×
          </span>
        </button>
      </section>
    </div>
  );
};
