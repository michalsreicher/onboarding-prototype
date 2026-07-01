const navigationItems = [
  { label: "Set up", active: true },
  { label: "Dimension lines", active: false },
  { label: "Door dimensions", active: false },
  { label: "Shafts & tiny rooms", active: false },
];

const progressDots = [true, false, false, false, false];

const setupCards = [
  {
    title: "Connect to ACC",
    description: "Connected — Acme Architecture",
    descriptionColor: "text-[#4caf50]",
    actionLabel: "Disconnect",
    actionType: "text",
    actionClassName: "text-[#957bed]",
    disabled: false,
  },
  {
    title: "Connect to SWAPP APP",
    description: "Links Swapp to your workspace environment",
    descriptionColor: "text-[#bfbfbf]",
    actionLabel: "Connect",
    actionType: "filled",
    actionClassName: "text-white bg-[#5e41e3]",
    disabled: false,
  },
  {
    title: "Upload reference projects & files",
    description:
      "Upload at least 3 projects. Each needs an RVT file and a DD set PDF.",
    descriptionColor: "text-[#bfbfbf]",
    actionLabel: "Upload",
    actionType: "upload",
    actionClassName: "text-white bg-[#5e41e3]",
    disabled: false,
  },
  {
    title: "Upload onboarding project",
    description:
      "The project Swapp will use to generate your first sample sheets",
    descriptionColor: "text-[#bfbfbf]",
    actionLabel: "Upload",
    actionType: "upload",
    actionClassName: "text-white bg-[#5e41e3]",
    disabled: false,
  },
  {
    title: "Review sample set",
    description:
      "Join a 30-min session with the Swapp team to review and approve sheets",
    descriptionColor: "text-[#bfbfbf]",
    actionLabel: "Schedule",
    actionType: "filled",
    actionClassName: "text-white bg-[#5e41e3]",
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
    >
      <path
        d="M15 8.75V18.75"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.25 12.5L15 8.75L18.75 12.5"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.375 21.25H20.625"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const SetupActionPanelSection = (): JSX.Element => {
  return (
    <section
      className="inline-flex items-start relative flex-[0_0_auto]"
      aria-label="Setup action panel"
    >
      <nav
        className="flex flex-col w-[220px] h-[952px] items-start gap-1.5 pt-[30px] pb-0 px-3 relative"
        aria-label="Setup sections"
      >
        {navigationItems.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-current={item.active ? "page" : undefined}
            className={`flex w-[180px] h-9 items-center px-3 py-0 relative rounded-md overflow-hidden text-left ${
              item.active ? "bg-[#393061]" : ""
            }`}
          >
            <span className="relative w-fit font-text-body-md font-[number:var(--text-body-md-font-weight)] text-white text-[length:var(--text-body-md-font-size)] tracking-[var(--text-body-md-letter-spacing)] leading-[var(--text-body-md-line-height)] whitespace-nowrap [font-style:var(--text-body-md-font-style)]">
              {item.label}
            </span>
          </button>
        ))}
      </nav>
      <div className="flex flex-col w-[1130px] items-start gap-[18px] p-12 relative self-stretch">
        <header className="flex h-9 items-start justify-between relative self-stretch w-full overflow-hidden">
          <h2 className="relative w-fit mt-[-1.00px] font-text-title-lg font-[number:var(--text-title-lg-font-weight)] text-neutral-50 text-[length:var(--text-title-lg-font-size)] tracking-[var(--text-title-lg-letter-spacing)] leading-[var(--text-title-lg-line-height)] whitespace-nowrap [font-style:var(--text-title-lg-font-style)]">
            Set up
          </h2>
          <div
            className="inline-flex flex-col items-start justify-center relative flex-[0_0_auto] mb-[-4.00px]"
            aria-label="Setup progress"
          >
            <div className="relative w-fit mt-[-1.00px] font-text-label font-[number:var(--text-label-font-weight)] text-[#bfbfbf] text-[length:var(--text-label-font-size)] tracking-[var(--text-label-letter-spacing)] leading-[var(--text-label-line-height)] whitespace-nowrap [font-style:var(--text-label-font-style)]">
              1 / 5 completed
            </div>
            <div className="flex items-start justify-between px-0 py-1.5 relative self-stretch w-full flex-[0_0_auto]">
              {progressDots.map((isActive, index) => (
                <div
                  key={`progress-dot-${index}`}
                  className={`relative w-2 h-2 rounded border-[1.5px] border-solid ${
                    isActive
                      ? "bg-[#5e41e3] border-transparent"
                      : "border-[#5e5e63]"
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        </header>
        {setupCards.map((card) => (
          <article
            key={card.title}
            className={`flex items-center gap-[30px] p-[30px] relative self-stretch w-full flex-[0_0_auto] bg-[#434447] rounded-md overflow-hidden ${
              card.disabled ? "opacity-40" : ""
            }`}
            aria-disabled={card.disabled}
          >
            <div className="flex flex-col items-start gap-1.5 relative flex-1 grow min-w-0">
              <h3 className="relative w-fit mt-[-1.00px] font-text-body-lg font-[number:var(--text-body-lg-font-weight)] text-neutral-50 text-[length:var(--text-body-lg-font-size)] tracking-[var(--text-body-lg-letter-spacing)] leading-[var(--text-body-lg-line-height)] whitespace-nowrap [font-style:var(--text-body-lg-font-style)]">
                {card.title}
              </h3>
              <p
                className={`relative w-fit font-text-caption font-[number:var(--text-caption-font-weight)] ${card.descriptionColor} text-[length:var(--text-caption-font-size)] tracking-[var(--text-caption-letter-spacing)] leading-[var(--text-caption-line-height)] whitespace-nowrap [font-style:var(--text-caption-font-style)]`}
              >
                {card.description}
              </p>
            </div>
            {card.actionType === "text" ? (
              <button
                type="button"
                className="inline-flex items-center justify-center gap-1.5 px-[30px] py-1.5 relative flex-[0_0_auto] rounded-full overflow-hidden border-0 border-none"
                aria-label={card.actionLabel}
              >
                <span
                  className={`relative flex items-center justify-center w-fit font-text-title-md font-[number:var(--text-title-md-font-weight)] ${card.actionClassName} text-[length:var(--text-title-md-font-size)] text-center tracking-[var(--text-title-md-letter-spacing)] leading-[var(--text-title-md-line-height)] whitespace-nowrap [font-style:var(--text-title-md-font-style)]`}
                >
                  {card.actionLabel}
                </span>
              </button>
            ) : (
              <button
                type="button"
                disabled={card.disabled}
                className={`inline-flex h-[42px] items-center justify-center gap-1.5 px-[30px] py-1.5 relative flex-[0_0_auto] rounded-full overflow-hidden ${card.actionClassName} disabled:cursor-not-allowed`}
                aria-label={card.actionLabel}
              >
                {card.actionType === "upload" ? <UploadIcon /> : null}
                <span className="relative flex items-center justify-center w-fit font-text-title-md font-[number:var(--text-title-md-font-weight)] text-white text-[length:var(--text-title-md-font-size)] text-center tracking-[var(--text-title-md-letter-spacing)] leading-[var(--text-title-md-line-height)] whitespace-nowrap [font-style:var(--text-title-md-font-style)]">
                  {card.actionLabel}
                </span>
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};
