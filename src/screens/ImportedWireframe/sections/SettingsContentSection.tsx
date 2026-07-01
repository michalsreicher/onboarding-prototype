import { Link } from "react-router-dom";

const navigationItems = [
  { label: "Set up", active: true },
  { label: "Dimension lines", active: false },
  { label: "Door dimensions", active: false },
  { label: "Shafts & tiny rooms", active: false },
];

const progressSteps = Array.from({ length: 5 });

const setupCards = [
  {
    title: "Connect to ACC",
    description: "Connects your firm's project files so Swapp can read them",
    actionLabel: "Connect",
    actionType: "button",
    disabled: false,
    hasIcon: false,
    targetPath: "/acc-success",
  },
  {
    title: "Connect to SWAPP APP",
    description: "Links Swapp to your workspace environment",
    actionLabel: "Connect",
    actionType: "button",
    disabled: false,
    hasIcon: false,
  },
  {
    title: "Upload reference projects & files",
    description:
      "Upload at least 3 projects. Each needs an RVT file and a DD set PDF.",
    actionLabel: "Upload",
    actionType: "button",
    disabled: false,
    hasIcon: true,
  },
  {
    title: "Upload onboarding project",
    description:
      "The project Swapp will use to generate your first sample sheets",
    actionLabel: "Upload",
    actionType: "button",
    disabled: false,
    hasIcon: true,
  },
  {
    title: "Review sample set",
    description:
      "Join a 30-min session with the Swapp team to review and approve sheets",
    actionLabel: "Schedule",
    actionType: "button",
    disabled: true,
    hasIcon: false,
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
        d="M15 8.75V18.125"
        stroke="white"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.25 12.5L15 8.75L18.75 12.5"
        stroke="white"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.75 18.75V19.375C8.75 19.8723 8.94754 20.3492 9.29917 20.7008C9.65081 21.0525 10.1277 21.25 10.625 21.25H19.375C19.8723 21.25 20.3492 21.0525 20.7008 20.7008C21.0525 20.3492 21.25 19.8723 21.25 19.375V18.75"
        stroke="white"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

type SetupCard = (typeof setupCards)[number];

const ActionButton = ({ card }: { card: SetupCard }): JSX.Element => {
  const buttonClassName =
    "inline-flex h-[42px] items-center justify-center gap-1.5 px-[30px] py-1.5 relative flex-[0_0_auto] bg-[#5e41e3] rounded-full overflow-hidden disabled:cursor-not-allowed";

  if (card.targetPath && !card.disabled) {
    return (
      <Link
        to={card.targetPath}
        aria-label={card.actionLabel}
        className={buttonClassName}
      >
        {card.hasIcon ? <UploadIcon /> : null}
        <span className="relative flex items-center justify-center w-fit font-text-title-md font-[number:var(--text-title-md-font-weight)] text-white text-[length:var(--text-title-md-font-size)] text-center tracking-[var(--text-title-md-letter-spacing)] leading-[var(--text-title-md-line-height)] whitespace-nowrap [font-style:var(--text-title-md-font-style)]">
          {card.actionLabel}
        </span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      disabled={card.disabled}
      aria-disabled={card.disabled}
      className={buttonClassName}
    >
      {card.hasIcon ? <UploadIcon /> : null}
      <span className="relative flex items-center justify-center w-fit font-text-title-md font-[number:var(--text-title-md-font-weight)] text-white text-[length:var(--text-title-md-font-size)] text-center tracking-[var(--text-title-md-letter-spacing)] leading-[var(--text-title-md-line-height)] whitespace-nowrap [font-style:var(--text-title-md-font-style)]">
        {card.actionLabel}
      </span>
    </button>
  );
};

export const SettingsContentSection = (): JSX.Element => {
  return (
    <section
      className="inline-flex items-start relative flex-[0_0_auto]"
      aria-label="Settings content"
    >
      <aside
        className="flex flex-col w-[220px] h-[952px] items-start gap-1.5 pt-[30px] pb-0 px-3 relative"
        aria-label="Settings sections"
      >
        <nav className="flex flex-col items-start gap-1.5">
          {navigationItems.map((item) => (
            <button
              key={item.label}
              type="button"
              aria-current={item.active ? "page" : undefined}
              className={`w-[180px] h-9 px-3 py-0 overflow-hidden flex items-center relative rounded-md text-left ${
                item.active ? "bg-[#393061]" : ""
              }`}
            >
              <span className="relative w-fit font-text-body-md font-[number:var(--text-body-md-font-weight)] text-white text-[length:var(--text-body-md-font-size)] tracking-[var(--text-body-md-letter-spacing)] leading-[var(--text-body-md-line-height)] whitespace-nowrap [font-style:var(--text-body-md-font-style)]">
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      </aside>
      <div className="flex flex-col w-[1130px] items-start gap-[18px] p-12 relative self-stretch">
        <header className="flex h-9 items-start justify-between relative self-stretch w-full overflow-hidden">
          <h1 className="relative w-fit mt-[-1.00px] font-text-title-lg font-[number:var(--text-title-lg-font-weight)] text-neutral-50 text-[length:var(--text-title-lg-font-size)] tracking-[var(--text-title-lg-letter-spacing)] leading-[var(--text-title-lg-line-height)] whitespace-nowrap [font-style:var(--text-title-lg-font-style)]">
            Set up
          </h1>
          <div className="inline-flex flex-col items-start justify-center mb-[-4.00px] relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] font-text-label font-[number:var(--text-label-font-weight)] text-[#bfbfbf] text-[length:var(--text-label-font-size)] tracking-[var(--text-label-letter-spacing)] leading-[var(--text-label-line-height)] whitespace-nowrap [font-style:var(--text-label-font-style)]">
              0 / 5 completed
            </div>
            <div
              className="flex items-start justify-between px-0 py-1.5 relative self-stretch w-full flex-[0_0_auto]"
              aria-label="Progress steps"
            >
              {progressSteps.map((_, index) => (
                <div
                  key={index}
                  className="relative w-2 h-2 rounded border-[1.5px] border-solid border-[#5e5e63]"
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
              <h2 className="relative w-fit mt-[-1.00px] font-text-body-lg font-[number:var(--text-body-lg-font-weight)] text-neutral-50 text-[length:var(--text-body-lg-font-size)] tracking-[var(--text-body-lg-letter-spacing)] leading-[var(--text-body-lg-line-height)] whitespace-nowrap [font-style:var(--text-body-lg-font-style)]">
                {card.title}
              </h2>
              <p className="relative w-fit font-text-caption font-[number:var(--text-caption-font-weight)] text-[#bfbfbf] text-[length:var(--text-caption-font-size)] tracking-[var(--text-caption-letter-spacing)] leading-[var(--text-caption-line-height)] whitespace-nowrap [font-style:var(--text-caption-font-style)]">
                {card.description}
              </p>
            </div>
            <ActionButton card={card} />
          </article>
        ))}
      </div>
    </section>
  );
};
