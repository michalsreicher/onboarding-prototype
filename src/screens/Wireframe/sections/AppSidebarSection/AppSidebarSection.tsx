const topNavItems = [
  {
    label: "Projects",
    iconSrc: "https://c.animaapp.com/82e2NLss/img/icon-mannav-swapplogo.svg",
    iconAlt: "Projects",
    selected: false,
  },
  {
    label: "Settings",
    iconSrc: "https://c.animaapp.com/82e2NLss/img/icon-mannav-gear.svg",
    iconAlt: "Settings",
    selected: true,
  },
];

export const AppSidebarSection = (): JSX.Element => {
  return (
    <aside
      aria-label="Primary sidebar"
      className="flex flex-col w-[90px] h-[1024px] items-start justify-between pt-[var(--semantic-spacing-md)] pr-[var(--semantic-spacing-inner)] pb-[var(--semantic-spacing-inner)] pl-[var(--semantic-spacing-inner)] relative bg-semantic-color-backdrop-heavy"
    >
      <nav
        aria-label="Primary navigation"
        className="inline-flex flex-col items-start gap-[var(--semantic-spacing-xs)] relative flex-[0_0_auto]"
      >
        {topNavItems.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-current={item.selected ? "page" : undefined}
            className={`flex flex-col w-[66px] items-center gap-[var(--semantic-spacing-xs)] pt-[var(--semantic-spacing-inner)] pr-[var(--semantic-spacing-xs)] pb-[var(--semantic-spacing-xs)] pl-[var(--semantic-spacing-xs)] relative flex-[0_0_auto] rounded-[var(--semantic-radius-sm)] ${
              item.selected ? "bg-semantic-color-surface-selected" : ""
            }`}
          >
            <img
              className="relative w-[30px] h-[30px]"
              alt={item.iconAlt}
              src={item.iconSrc}
            />
            <span className="justify-center w-fit [font-family:'Albert_Sans',Helvetica] font-normal text-semantic-color-text-primary text-xs text-center tracking-[0] leading-4 whitespace-nowrap relative flex items-center">
              {item.label}
            </span>
          </button>
        ))}
      </nav>
      <div className="flex flex-col items-start gap-[var(--semantic-spacing-xs)] self-stretch w-full relative flex-[0_0_auto]">
        <button
          type="button"
          aria-label="Profile"
          className="flex flex-col w-[66px] items-center gap-[var(--semantic-spacing-xs)] pt-[var(--semantic-spacing-inner)] pr-[var(--semantic-spacing-xs)] pb-[var(--semantic-spacing-xs)] pl-[var(--semantic-spacing-xs)] relative flex-[0_0_auto] rounded-[var(--semantic-radius-sm)]"
        >
          <div className="relative w-[30px] h-[30px] rounded-[15px] overflow-hidden border-2 border-solid border-semantic-color-text-primary">
            <div className="absolute top-[calc(50.00%_-_15px)] left-[calc(50.00%_-_15px)] w-[30px] h-[30px] flex items-center justify-center [font-family:'Albert_Sans',Helvetica] font-medium text-semantic-color-text-primary text-base text-center tracking-[0] leading-6">
              P
            </div>
          </div>
        </button>
        <div className="flex flex-col items-center pt-[var(--semantic-spacing-xs)] pb-[var(--semantic-spacing-xs)] px-0 self-stretch w-full bg-semantic-color-bg-floor rounded-[var(--semantic-radius-sm)] overflow-hidden relative flex-[0_0_auto]">
          <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Albert_Sans',Helvetica] font-normal text-semantic-color-text-primary text-[8px] text-center tracking-[0.48px] leading-4 whitespace-nowrap">
            <span className="font-black tracking-[0.04px]">SWAPP</span>
            <span className="font-medium tracking-[0.04px]"> BETA</span>
          </p>
        </div>
      </div>
    </aside>
  );
};
