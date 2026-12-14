"use client";

import { ReactNode } from "react";

import { trackPageEvent } from "~/components/site/usePageAnalytics";

/** Outbound link that records the click before leaving. */
export const TrackedLink = ({
  href,
  event,
  params,
  rel,
  className,
  children,
}: {
  href: string;
  event: string;
  params: Record<string, string>;
  rel: string;
  className?: string;
  children: ReactNode;
}) => (
  <a href={href} target="_blank" rel={rel} className={className} onClick={() => trackPageEvent(event, params)}>
    {children}
  </a>
);
