import { Outlet, Link, createRootRoute, HeadContent, Scripts, useLocation } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { OverlayLayer } from "@/components/OverlayLayer";
import { LiveOverlayEditor } from "@/components/LiveOverlayEditor";
import { ChatWidget } from "@/components/ChatWidget";
import { MobileAppNav } from "@/components/MobileAppNav";
import { useEffect } from "react";
import { applyTheme, getTheme } from "@/lib/theme";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#ad1e27" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "PROKIM" },
      { name: "google-site-verification", content: "fQy3aPoH2g-e7jCqW80gJ6N_aEFheLJFW8vRWBJquZM" },
      { title: "Prokim shop — ร้านไอเทมเกมพรีเมียม" },
      { name: "description", content: "ซื้อ Robux, Blox Fruits, Brookhaven , Grow a garden 2 , และอื่นของ roblox ในที่เดียว" },
      { property: "og:title", content: "Prokim shop — ร้านไอเทมเกมพรีเมียม" },
      { property: "og:description", content: "ซื้อ Robux, Blox Fruits, Brookhaven , Grow a garden 2 , และอื่นของ roblox ในที่เดียว" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Prokim shop — ร้านไอเทมเกมพรีเมียม" },
      { name: "twitter:description", content: "ซื้อ Robux, Blox Fruits, Brookhaven , Grow a garden 2 , และอื่นของ roblox ในที่เดียว" },
    ],
    links: [
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/prokim-app-icon-192.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Toaster richColors theme="dark" position="top-center" />
        <Scripts />
      </body>
    </html>
  );
}

function ThemeInit() {
  useEffect(() => {
    applyTheme(getTheme());
  }, []);
  return null;
}

function RootComponent() {
  const { pathname } = useLocation();

  useEffect(() => {
    const manifest = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    if (manifest) {
      manifest.href = pathname.startsWith("/admin") ? "/admin.webmanifest" : "/manifest.webmanifest";
    }
    const appTitle = document.querySelector<HTMLMetaElement>('meta[name="apple-mobile-web-app-title"]');
    if (appTitle) appTitle.content = pathname.startsWith("/admin") ? "PROKIM Admin" : "PROKIM";
  }, [pathname]);

  return (
    <div className="relative min-h-screen">
      <ThemeInit />
      <Outlet />
      <MobileAppNav />
      <OverlayLayer />
      <LiveOverlayEditor />
      <ChatWidget />
    </div>
  );
}
