const topNavigationItems = [
  {
    label: "Projects",
    iconSrc:
      "https://c.animaapp.com/mr1xt198cH9ri9/img/icon-mannav-swapplogo.svg",
    iconAlt: "Projects",
    isActive: false,
  },
  {
    label: "Settings",
    iconSrc: "https://c.animaapp.com/mr1xt198cH9ri9/img/icon-mannav-gear.svg",
    iconAlt: "Settings",
    isActive: true,
  },
];

export const SettingsSidebarNavigationSection = (): JSX.Element => {
  return (
    <aside
      className="flex flex-col w-[90px] h-[1024px] items-start justify-between pt-[30px] pb-3 px-3 relative bg-[#000000bf]"
      aria-label="Sidebar navigation"
    >
      <nav
        className="inline-flex flex-col items-start gap-1.5 relative flex-[0_0_auto]"
        aria-label="Primary"
      >
        {topNavigationItems.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-current={item.isActive ? "page" : undefined}
            aria-label={item.label}
            className={`flex flex-col w-[66px] items-center gap-1.5 pt-3 pb-1.5 px-1.5 relative flex-[0_0_auto] rounded-md ${
              item.isActive ? "bg-[#393061]" : ""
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
      <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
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
        <div className="flex flex-col items-center px-0 py-1.5 relative self-stretch w-full flex-[0_0_auto] bg-[#2d2c31] rounded-md overflow-hidden">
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
