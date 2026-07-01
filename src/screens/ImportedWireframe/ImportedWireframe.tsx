import { AppSidebarSection } from "./sections/AppSidebarSection";
import { SettingsContentSection } from "./sections/SettingsContentSection";

export const Wireframe = (): JSX.Element => {
  return (
    <main
      className="relative flex h-[1024px] w-full min-w-[1440px] items-start bg-[#2d2c31]"
      aria-label="Settings page"
    >
      <AppSidebarSection />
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
        <SettingsContentSection />
      </section>
      <div
        aria-hidden="true"
        className="absolute left-[90px] top-[71px] h-px w-[1350px] bg-[#434346]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[309px] top-[72px] h-[952px] w-px bg-[#434346]"
      />
    </main>
  );
};
