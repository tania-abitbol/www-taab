import type { Metadata } from "next";

import "../../globals.css";
import { ClientTracking } from "../../ClientTracking";
import { fontVariables } from "../../fonts";
import { SITE_URL } from "~/config/couple/affiliates";
import { HTML_LANG } from "~/config/couple/site";
import type { Locale } from "~/config/couple/types";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/icon.svg" },
};

/** Root layout of the translated /couple pages: each one declares its own language. */
export default function TranslatedCoupleRootLayout({ children, params }: Readonly<{ children: React.ReactNode; params: { lang: Locale } }>) {
  return (
    <html lang={HTML_LANG[params.lang]}>
      <body className={fontVariables}>
        <ClientTracking />
        {children}
      </body>
    </html>
  );
}
