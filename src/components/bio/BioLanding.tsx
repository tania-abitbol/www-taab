import { BIO_APPS, storeClickPath, type BioApp } from "~/config/bioLinks";

const AppCard = ({ app }: { app: BioApp }) => (
  <a
    href={storeClickPath(app.id, "ios")}
    className="flex flex-col rounded-[28px] px-5 pb-5 pt-5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14163F]"
    style={{ backgroundColor: app.color }}
  >
    <span className="flex items-center gap-4">
      <img src={app.logo} alt="" className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
      <span>
        <h2 className="font-title text-2xl font-bold leading-tight">{app.name}</h2>
        <span className="mt-1 block font-body text-sm leading-snug text-white/85">{app.line}</span>
      </span>
    </span>
    <span className="mt-3 block font-body text-sm text-white/75">{app.detail}</span>
    <span className="mt-5 flex h-12 items-center justify-center rounded-full bg-white font-title text-sm font-bold text-[#14163F]">App Store</span>
  </a>
);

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
