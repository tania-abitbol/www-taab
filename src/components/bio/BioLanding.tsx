import { BIO_APPS, storeClickPath, type BioApp } from "~/config/bioLinks";

const StoreButton = ({ href, label, tone }: { href: string | null; label: string; tone: "dark" | "light" }) => {
  const className =
    tone === "dark"
      ? "flex h-12 w-full items-center justify-center rounded-full bg-white font-title text-sm font-bold text-[#14163F]"
      : "flex h-12 w-full items-center justify-center rounded-full bg-[#14163F] font-title text-sm font-bold text-white";
  if (!href) {
    return (
      <button type="button" disabled aria-label={`${label}, lien pas encore disponible`} className={`${className} cursor-not-allowed opacity-45`}>
        {label}
      </button>
    );
  }
  return (
    <a href={href} className={className}>
      {label}
    </a>
  );
};

const AppCard = ({ app }: { app: BioApp }) => {
  const dark = app.theme === "dark";
  return (
    <article className={`overflow-hidden rounded-[28px] ${dark ? "bg-[#14163F] text-white" : "bg-[#FFE6EF] text-[#14163F]"}`}>
      <div className="flex items-center gap-4 px-5 pb-2 pt-5">
        <img src={app.logo} alt="" className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
        <div>
          <h2 className="font-title text-2xl font-bold leading-tight">{app.name}</h2>
          <p className={`mt-1 font-body text-sm leading-snug ${dark ? "text-white/80" : "text-[#14163F]/75"}`}>{app.line}</p>
        </div>
      </div>
      <p className={`px-5 font-body text-sm ${dark ? "text-white/70" : "text-[#14163F]/70"}`}>{app.detail}</p>
      <div className="grid grid-cols-2 gap-3 px-5 pb-5 pt-4">
        <StoreButton href={storeClickPath(app.id, "ios")} label="App Store" tone={app.theme} />
        <StoreButton href={app.android ? storeClickPath(app.id, "android") : null} label="Google Play" tone={app.theme} />
      </div>
    </article>
  );
};

export const BioLanding = () => (
  <main lang="fr" className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-8">
    <p className="font-title text-sm font-bold tracking-[0.18em] text-[#14163F]">TAAB</p>
    <h1 className="mt-6 font-title text-4xl font-bold leading-none text-[#14163F]">Quel jeu ?</h1>
    <p className="mt-3 font-body text-lg text-[#14163F]/75">Entre amis, ou à deux.</p>
    <div className="mt-8 flex flex-col gap-4">
      {BIO_APPS.map((app) => (
        <AppCard key={app.id} app={app} />
      ))}
    </div>
    <p className="mt-8 text-center font-body text-sm text-[#14163F]/60">
      <a href="/" className="underline decoration-[#14163F]/30 underline-offset-4">
        TAAB Studio
      </a>
    </p>
  </main>
);
