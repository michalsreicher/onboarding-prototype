const topNavigationItems = [
  {
    label: "Projects",
    iconAlt: "Icon mannav",
    iconSrc:
      "https://c.animaapp.com/mqzhzzlhuj6Vks/img/icon-mannav-swapplogo.svg",
    active: false,
  },
  {
    label: "Settings",
    iconAlt: "Icon mannav gear",
    iconSrc: "https://c.animaapp.com/mqzhzzlhuj6Vks/img/icon-mannav-gear.svg",
    active: true,
  },
];

export const AppSidebarSection = (): JSX.Element => {
  return (
    <aside
      aria-label="Application sidebar"
      className="flex flex-col w-[90px] h-[1024px] items-start justify-between pt-[30px] pb-3 px-3 relative bg-[#000000bf]"
    >
      <nav
        aria-label="Primary"
        className="inline-flex flex-col items-start gap-1.5 relative flex-[0_0_auto]"
      >
        {topNavigationItems.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-current={item.active ? "page" : undefined}
            className={`flex flex-col w-[66px] items-center gap-1.5 pt-3 pb-1.5 px-1.5 relative flex-[0_0_auto] rounded-md ${
              item.active ? "bg-[#393061]" : ""
            }`}
          >
            <img
              className="relative w-[30px] h-[30px]"
              alt={item.iconAlt}
              src={item.iconSrc}
            />
            <span className="justify-center w-fit font-text-caption font-[number:var(--text-caption-font-weight)] text-neutral-50 text-[length:var(--text-caption-font-size)] text-center tracking-[var(--text-caption-letter-spacing)] leading-[var(--text-caption-line-height)] whitespace-nowrap relative flex items-center [font-style:var(--text-caption-font-style)]">
              {item.label}
            </span>
          </button>
        ))}
      </nav>
      <div className="flex flex-col items-start gap-1.5 self-stretch w-full relative flex-[0_0_auto]">
        <button
          type="button"
          aria-label="Profile"
          className="flex flex-col w-[66px] items-center gap-1.5 pt-3 pb-1.5 px-1.5 relative flex-[0_0_auto] rounded-md"
        >
          <div className="relative w-[30px] h-[30px] rounded-[15px] overflow-hidden border-2 border-solid border-neutral-50">
            <div className="absolute top-[calc(50.00%_-_15px)] left-[calc(50.00%_-_15px)] w-[30px] h-[30px] flex items-center justify-center font-text-title-md font-[number:var(--text-title-md-font-weight)] text-neutral-50 text-[length:var(--text-title-md-font-size)] text-center tracking-[var(--text-title-md-letter-spacing)] leading-[var(--text-title-md-line-height)] [font-style:var(--text-title-md-font-style)]">
              P
            </div>
          </div>
        </button>
        <div className="flex flex-col items-center px-0 py-1.5 self-stretch w-full bg-[#2d2c31] rounded-md overflow-hidden relative flex-[0_0_auto]">
          <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Albert_Sans',Helvetica] font-normal text-transparent text-[8px] text-center leading-4 whitespace-nowrap">
            <span className="font-black text-neutral-50 tracking-[0]">
              SWAPP
            </span>
            <span className="font-medium text-neutral-50 tracking-[0]">
              {" "}
              BETA
            </span>
          </p>
        </div>
      </div>
    </aside>
  );
};
