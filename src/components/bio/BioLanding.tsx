import { BIO_APPS, storeClickPath, type BioApp } from "~/config/bioLinks";

const AppleMark = ({ color }: { color: string }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0">
    <path
      fill={color}
      d="M12.7 8.4c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2.1 2.5 2 1 0 1.4-.6 2.6-.6s1.5.6 2.6.6 1.8-1 2.4-2c.8-1.1 1.1-2.2 1.1-2.3 0 0-2.1-.8-2.1-3zM10.8 3.2c.5-.7.9-1.6.8-2.5-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.8-.4 2.3-1.1z"
    />
  </svg>
);

const ArrowMark = ({ color }: { color: string }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AppCard = ({ app, source }: { app: BioApp; source: string }) => (
  <a
    href={storeClickPath(app.id, "ios", source)}
    className="flex min-h-0 flex-1 flex-col rounded-[28px] px-4 pb-4 pt-4 text-white transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14163F] active:translate-y-0"
    style={{ backgroundColor: app.color }}
  >
    <span className="flex items-start justify-between gap-3">
      <span className="flex min-w-0 items-center gap-3">
        <img src={app.logo} alt="" className="h-14 w-14 shrink-0 rounded-2xl object-cover" />
        <span className="min-w-0">
          <h2 className="font-title text-[1.35rem] font-bold leading-tight">{app.name}</h2>
          <span className="mt-1 block font-body text-sm leading-snug text-white/90">{app.line}</span>
        </span>
      </span>
      <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 font-title text-[11px] font-bold tracking-wide text-white">
        Gratuit
      </span>
    </span>
    <span className="mt-2 block font-body text-sm leading-snug text-white/90">{app.detail}</span>
    <span
      className="mt-auto flex h-11 items-center justify-center gap-2 rounded-full bg-white px-3 font-title text-sm font-bold"
      style={{ color: app.color }}
    >
      <AppleMark color={app.color} />
      Télécharger gratuitement
      <ArrowMark color={app.color} />
    </span>
  </a>
);

export const BioLanding = ({ source = "direct" }: { source?: string }) => (
  <main lang="fr" className="mx-auto flex h-[100dvh] w-full max-w-md flex-col overflow-hidden px-5 pb-4 pt-5">
    <p className="font-title text-sm font-bold tracking-[0.18em] text-[#14163F]">TAAB</p>
    <h1 className="mt-3 font-title text-[2rem] font-bold leading-none text-[#14163F]">
      Télécharge.
      <span className="mt-1 block">Joue ce soir.</span>
    </h1>
    <p className="mt-2 font-body text-base leading-snug text-[#14163F]/80">Deux jeux gratuits. Un tap, et c&apos;est parti.</p>
    <div className="mt-4 flex min-h-0 flex-1 flex-col gap-3">
      {BIO_APPS.map((app) => (
        <AppCard key={app.id} app={app} source={source} />
      ))}
    </div>
    <p className="mt-3 text-center font-body text-xs text-[#14163F]/70">
      <a href="/" className="underline decoration-[#14163F]/30 underline-offset-4">
        TAAB Studio
      </a>
    </p>
  </main>
);
