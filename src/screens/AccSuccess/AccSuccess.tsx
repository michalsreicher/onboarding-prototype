import { SettingsSidebarNavigationSection } from "./sections/SettingsSidebarNavigationSection";
import { SetupActionPanelSection } from "./sections/SetupActionPanelSection";

const toastData = {
  message: "Connected to ACC successfully",
  iconSrc: "https://c.animaapp.com/mr1xt198cH9ri9/img/icon.svg",
  iconAlt: "Success",
};

export const AccSuccess = (): JSX.Element => {
  return (
    <main className="relative flex h-[1024px] w-full min-w-[1440px] items-start bg-[#2d2c31]">
      <SettingsSidebarNavigationSection />
      <section
        className="relative inline-flex flex-[0_0_auto] flex-col items-start"
        aria-labelledby="settings-page-title"
      >
        <header className="relative flex h-[72px] w-[1350px] items-center justify-around px-[60px] py-0">
          <h1
            id="settings-page-title"
            className="relative w-fit whitespace-nowrap font-text-title-lg text-[length:var(--text-title-lg-font-size)] font-[number:var(--text-title-lg-font-weight)] leading-[var(--text-title-lg-line-height)] tracking-[var(--text-title-lg-letter-spacing)] text-neutral-50 [font-style:var(--text-title-lg-font-style)]"
          >
            Settings
          </h1>
        </header>
        <SetupActionPanelSection />
      </section>
      <div
        className="absolute left-[90px] top-[71px] h-px w-[1350px] bg-[#434346]"
        aria-hidden="true"
      />
      <div
        className="absolute left-[309px] top-[72px] h-[952px] w-px bg-[#434346]"
        aria-hidden="true"
      />
      <div
        className="absolute left-[537px] top-[890px] flex w-[600px] items-start gap-[18px] overflow-hidden rounded-[18px] border-[none] bg-[#2d2c31] p-[18px] shadow-toaster-shadow before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:rounded-[18px] before:p-0.5 before:content-[''] before:[background:linear-gradient(115deg,rgba(255,255,255,1)_0%,rgba(128,128,128,1)_100%)] before:[-webkit-mask-composite:xor] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[mask-composite:exclude]"
        role="status"
        aria-live="polite"
      >
        <div className="relative flex flex-1 grow items-start gap-3 self-stretch">
          <div className="relative inline-flex flex-[0_0_auto] items-center justify-center self-stretch">
            <img
              className="relative mb-[-3.00px] mt-[-3.00px] h-[30px] w-[30px]"
              alt={toastData.iconAlt}
              src={toastData.iconSrc}
            />
          </div>
          <div className="relative flex flex-1 grow items-center">
            <p className="relative flex w-[444px] items-center self-stretch mt-[-1.00px] font-text-title-md text-[length:var(--text-title-md-font-size)] font-[number:var(--text-title-md-font-weight)] leading-[var(--text-title-md-line-height)] tracking-[var(--text-title-md-letter-spacing)] text-neutral-50 [font-style:var(--text-title-md-font-style)]">
              {toastData.message}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};
