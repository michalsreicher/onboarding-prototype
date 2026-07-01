import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AccConnectOverlay } from "../AccConnectOverlay";

const navigationItems = [
  { label: "Set up", active: true },
  { label: "Dimension lines", active: false },
  { label: "Door dimensions", active: false },
  { label: "Shafts & tiny rooms", active: false },
];

const setupItems = [
  {
    title: "Connect to ACC",
    description: "Connects your firm's project files so Swapp can read them",
    actionLabel: "Connect",
    actionType: "connect",
    disabled: false,
  },
  {
    title: "Connect to SWAPP APP",
    description: "Links Swapp to your workspace environment",
    actionLabel: "Connect",
    actionType: "connect",
    disabled: false,
  },
  {
    title: "Upload reference projects & files",
    description:
      "Upload at least 3 projects. Each needs an RVT file and a DD set PDF.",
    actionLabel: "Upload",
    actionType: "upload",
    disabled: false,
  },
  {
    title: "Upload onboarding project",
    description:
      "The project Swapp will use to generate your first sample sheets",
    actionLabel: "Upload",
    actionType: "upload",
    disabled: false,
  },
  {
    title: "Review sample set",
    description:
      "Join a 30-min session with the Swapp team to review and approve sheets",
    actionLabel: "Schedule",
    actionType: "schedule",
    disabled: true,
  },
];

const UploadIcon = (): JSX.Element => {
  return (
    <svg
      className="relative w-[30px] h-[30px]"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M15 8.75V18.75"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.25 12.5L15 8.75L18.75 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.75 18.75V20C8.75 20.663 9.01339 21.2989 9.48223 21.7678C9.95107 22.2366 10.587 22.5 11.25 22.5H18.75C19.413 22.5 20.0489 22.2366 20.5178 21.7678C20.9866 21.2989 21.25 20.663 21.25 20V18.75"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const SettingsPageSection = (): JSX.Element => {
  const [isAccOverlayOpen, setIsAccOverlayOpen] = useState(false);
  const navigate = useNavigate();
  const completedCount = 0;
  const totalCount = 5;

  return (
    <section
      className="inline-flex items-start relative flex-[0_0_auto]"
      aria-label="Settings setup section"
      data-semantic-mode="dark"
    >
      <nav
        className="flex flex-col w-[220px] h-[952px] items-start gap-[var(--semantic-spacing-xs)] pt-[var(--semantic-spacing-md)] pr-[var(--semantic-spacing-inner)] pl-[var(--semantic-spacing-inner)] pb-0 relative"
        aria-label="Settings sections"
      >
        {navigationItems.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-current={item.active ? "page" : undefined}
            className={`w-[180px] h-9 pr-[var(--semantic-spacing-inner)] pl-[var(--semantic-spacing-inner)] py-0 overflow-hidden flex items-center relative rounded-[var(--semantic-radius-sm)] text-left ${
              item.active ? "bg-semantic-color-surface-selected" : ""
            }`}
          >
            <span
              className={`relative w-fit font-text-body-md font-[number:var(--text-body-md-font-weight)] text-[length:var(--text-body-md-font-size)] tracking-[var(--text-body-md-letter-spacing)] leading-[var(--text-body-md-line-height)] whitespace-nowrap [font-style:var(--text-body-md-font-style)] ${
                item.active
                  ? "text-semantic-color-text-primary"
                  : "text-semantic-color-text-secondary"
              }`}
            >
              {item.label}
            </span>
          </button>
        ))}
      </nav>
      <div className="flex flex-col w-[1130px] items-start gap-[var(--primitives-space-300)] p-12 relative self-stretch">
        <header className="flex h-9 items-start justify-between relative self-stretch w-full overflow-hidden">
          <h2 className="relative w-fit mt-[-1.00px] font-text-title-lg font-[number:var(--text-title-lg-font-weight)] text-semantic-color-text-primary text-[length:var(--text-title-lg-font-size)] tracking-[var(--text-title-lg-letter-spacing)] leading-[var(--text-title-lg-line-height)] whitespace-nowrap [font-style:var(--text-title-lg-font-style)]">
            Set up
          </h2>
          <div className="inline-flex flex-col items-start justify-center mb-[-4.00px] relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Albert_Sans',Helvetica] font-medium text-semantic-color-text-secondary text-sm tracking-[0] leading-5 whitespace-nowrap">
              {completedCount} / {totalCount} completed
            </div>
            <div
              className="flex items-start justify-between pt-[var(--primitives-space-100)] pb-[var(--primitives-space-100)] px-0 relative self-stretch w-full flex-[0_0_auto]"
              aria-label={`${completedCount} of ${totalCount} setup steps completed`}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={totalCount}
              aria-valuenow={completedCount}
            >
              {Array.from({ length: totalCount }).map((_, index) => (
                <div
                  key={`progress-dot-${index}`}
                  className="relative w-2 h-2 rounded border-[1.5px] border-solid border-[#5e5e63]"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        </header>
        <div className="flex flex-col items-start gap-[var(--primitives-space-300)] relative self-stretch w-full">
          {setupItems.map((item) => {
            const actionClasses =
              "inline-flex h-[42px] items-center justify-center gap-[var(--semantic-spacing-xs)] pt-[var(--semantic-spacing-xs)] pr-[var(--semantic-spacing-md)] pb-[var(--semantic-spacing-xs)] pl-[var(--semantic-spacing-md)] relative flex-[0_0_auto] bg-semantic-color-brand-primary rounded-[var(--semantic-radius-full)] overflow-hidden disabled:cursor-not-allowed";
            const cardClasses = `flex items-center gap-[var(--semantic-spacing-md)] pt-[var(--semantic-spacing-md)] pr-[var(--semantic-spacing-md)] pb-[var(--semantic-spacing-md)] pl-[var(--semantic-spacing-md)] relative self-stretch w-full flex-[0_0_auto] bg-semantic-color-surface-default rounded-[var(--primitives-radius-100)] overflow-hidden ${
              item.disabled ? "opacity-40" : ""
            }`;

            return (
              <article key={item.title} className={cardClasses}>
                <div className="flex flex-col items-start gap-[var(--semantic-spacing-xs)] relative flex-1 grow min-w-0">
                  <h3 className="relative w-fit mt-[-1.00px] font-text-body-lg font-[number:var(--text-body-lg-font-weight)] text-semantic-color-text-primary text-[length:var(--text-body-lg-font-size)] tracking-[var(--text-body-lg-letter-spacing)] leading-[var(--text-body-lg-line-height)] whitespace-nowrap [font-style:var(--text-body-lg-font-style)]">
                    {item.title}
                  </h3>
                  <p className="relative w-fit [font-family:'Albert_Sans',Helvetica] font-normal text-semantic-color-text-secondary text-xs tracking-[0] leading-4 whitespace-nowrap">
                    {item.description}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={item.disabled}
                  aria-disabled={item.disabled}
                  aria-haspopup={
                    item.title === "Connect to ACC" ? "dialog" : undefined
                  }
                  onClick={() => {
                    if (!item.disabled && item.title === "Connect to ACC") {
                      setIsAccOverlayOpen(true);
                    }
                  }}
                  className={actionClasses}
                >
                  {item.actionType === "upload" ? <UploadIcon /> : null}
                  <span className="relative flex items-center justify-center w-fit [font-family:'Albert_Sans',Helvetica] font-medium text-[color:var(--semantic-color-text-on-brand)] text-base text-center tracking-[0] leading-6 whitespace-nowrap">
                    {item.actionLabel}
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
      <AccConnectOverlay
        open={isAccOverlayOpen}
        onClose={() => setIsAccOverlayOpen(false)}
        onConfirm={() => {
          setIsAccOverlayOpen(false);
          navigate("/acc-success");
        }}
      />
    </section>
  );
};
