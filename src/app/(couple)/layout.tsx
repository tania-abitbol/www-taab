import type { Metadata } from "next";

import "../globals.css";
import { ClientTracking } from "../ClientTracking";
import { fontVariables } from "../fonts";
import { SITE_URL } from "~/config/couple/affiliates";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/icon.svg" },
};

/** Own root layout so the /couple pages declare French to browsers and screen readers. */
export default function CoupleRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={fontVariables}>
        <ClientTracking />
        {children}
      </body>
    </html>
  );
}
