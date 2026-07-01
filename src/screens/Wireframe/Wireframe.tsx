import { AppSidebarSection } from "./sections/AppSidebarSection";
import { SettingsPageSection } from "./sections/SettingsPageSection";

export const Wireframe = (): JSX.Element => {
  return (
    <main
      className="relative flex h-[1024px] w-full min-w-[1440px] items-start bg-semantic-color-bg-floor"
      data-model-id="1:10"
      data-semantic-mode="dark"
    >
      <AppSidebarSection />
      <section
        className="relative inline-flex flex-[0_0_auto] flex-col items-start"
        aria-labelledby="wireframe-settings-title"
      >
        <header className="relative flex h-[72px] w-[1350px] items-center justify-start px-[var(--semantic-spacing-xl)] py-0">
          <h1
            id="wireframe-settings-title"
            className="relative w-fit whitespace-nowrap font-text-title-lg text-[length:var(--text-title-lg-font-size)] font-[number:var(--text-title-lg-font-weight)] tracking-[var(--text-title-lg-letter-spacing)] leading-[var(--text-title-lg-line-height)] text-semantic-color-text-primary [font-style:var(--text-title-lg-font-style)]"
          >
            Settings
          </h1>
        </header>
        <SettingsPageSection />
      </section>
      <div
        className="absolute left-[90px] top-[71px] h-px w-[1350px] bg-[#434346]"
        aria-hidden="true"
      />
      <div
        className="absolute left-[309px] top-[72px] h-[952px] w-px bg-[#434346]"
        aria-hidden="true"
      />
    </main>
  );
};
