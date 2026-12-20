import { createRootRoute, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WorldEggs } from "@/components/world-eggs";
import appCss from "../styles.css?url";

const APP_NAME = "RuneScape Banner Studio";
const SITE_DESC =
  "Educational fan desk for Old School RuneScape and RuneScape: quests, skills, towns, the bestiary, and stream plates. Operated by XDruid-I ALPHA LLC. Not a Jagex product.";

function publicOrigin() {
  const raw = String(import.meta.env.VITE_PUBLIC_HOSTNAME ?? "").trim();
  const host = raw.split(",")[0].trim().split(":")[0].toLowerCase();
  if (!host.endsWith(".grok.me") || host.includes("vercel")) {
    return "https://runescapebannerstudio.grok.me";
  }
  return `https://${host}`;
}

function publicPath(pathname: string | undefined) {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export const Route = createRootRoute({
  head: ({ matches }) => {
    const origin = publicOrigin();
    const path = publicPath(matches[matches.length - 1]?.pathname);
    const pageUrl = `${origin}${path}`;
    const xBanner = `${origin}/x-banner-20260923b.jpg`;
    const ogImage = `${origin}/og-20260923b.jpg`;
    return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: APP_NAME },
      { name: "description", content: SITE_DESC },
      { name: "theme-color", content: "#0c0d12" },
      { name: "color-scheme", content: "dark" },
      { name: "robots", content: "index,follow" },
      { name: "referrer", content: "strict-origin-when-cross-origin" },
      { name: "format-detection", content: "telephone=no" },
      { name: "application-name", content: APP_NAME },
      { name: "apple-mobile-web-app-title", content: APP_NAME },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: APP_NAME },
      { property: "og:title", content: APP_NAME },
      { property: "og:description", content: SITE_DESC },
      { property: "og:url", content: pageUrl },
      { property: "og:locale", content: "en_GB" },
      ...(ogImage
        ? [
            { property: "og:image", content: ogImage },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:card", content: "summary_large_image" },
            { name: "twitter:title", content: APP_NAME },
            { name: "twitter:description", content: SITE_DESC },
            { name: "twitter:image", content: ogImage },
          ]
        : []),
      ...(xBanner
        ? [{ property: "x:game:image", content: xBanner }]
        : []),
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "dns-prefetch", href: "https://secure.runescape.com" },
      { rel: "canonical", href: pageUrl },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: APP_NAME,
          url: `${origin}/`,
          inLanguage: "en-GB",
          description: SITE_DESC,
          publisher: {
            "@type": "Organization",
            name: "XDruid-I ALPHA LLC",
            email: "worthlessabyss@mail.grokbot.com",
            url: `${origin}/`,
          },
        }),
      },
    ],
  };
  },
  errorComponent: () => (
    <div className="min-h-dvh bg-bg px-5 py-16 text-center text-fg">
      <SiteHeader />
      <p className="mt-4 text-sm text-parchment">This tile failed to load.</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-dvh bg-bg px-5 py-16 text-center text-fg">
      <SiteHeader />
      <h1 className="page-h1 mt-4">This tile is empty.</h1>
      <p className="mt-3">
        <Link to="/" className="text-parchment">
          Banner Studio
        </Link>
      </p>
    </div>
  ),
  component: () => (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
          <WorldEggs />
        </AuthProvider>
        <SiteFooter />
        <Analytics />
        <SpeedInsights />
        <Scripts />
      </body>
    </html>
  ),
});
