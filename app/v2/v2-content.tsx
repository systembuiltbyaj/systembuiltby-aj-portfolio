"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { V2Shell, SECTIONS, isPlainClick, type SectionId } from "./v2-shell";
import {
  HomeSection, BuildsSection, ScreensSection, ServicesSection,
  CredentialsSection, AiStackSection, TestimonialsSection, AboutSection, ContactSection,
  type HeroLink,
} from "./v2-sections";
import { cleanSegments, type V2Route } from "./v2-route";
import { isV3Live } from "@/lib/site-version";

// Every view is a real URL so the server can render it for crawlers. Moving
// between views swaps panels client-side via pushState, with no reload.
const HOME: V2Route = { section: "home", path: [] };
const HOME_HREF = SECTIONS[0].href;

function routeFromPath(rawPath: string): V2Route {
  let pathname: string;
  try {
    pathname = decodeURIComponent(rawPath).toLowerCase();
  } catch {
    return HOME;
  }
  const section = SECTIONS.find(
    (s) => s.id !== "home" && (pathname === s.href || pathname.startsWith(`${s.href}/`)),
  );
  if (!section) return HOME;
  // Only Live System has views below the section itself.
  const path = section.id === "builds" ? cleanSegments(pathname.slice(section.href.length).split("/")) : [];
  return { section: section.id, path };
}

function toUrl({ section, path }: V2Route) {
  const href = SECTIONS.find((s) => s.id === section)?.href ?? HOME_HREF;
  return path.length ? `${href}/${path.join("/")}` : href;
}

/**
 * Links shared before sections had their own URLs look like /#live-system/funnels.
 * Returns the real URL for such a hash, or null when it names no rail section.
 */
export function legacyHashUrl(hash: string): string | null {
  if (hash.length <= 1) return null;
  const legacy = routeFromPath(`/${hash.slice(1)}`);
  return legacy.section === "home" ? null : toUrl(legacy);
}

export function V2Content({ initial = HOME }: { initial?: V2Route }) {
  const [route, setRoute] = useState<V2Route>(initial);
  const router = useRouter();
  const initialUrl = useRef(toUrl(initial));

  useEffect(() => {
    // The server never sees the hash, so old hash links are upgraded here.
    const { pathname, hash } = window.location;
    const upgraded = pathname === HOME_HREF ? legacyHashUrl(hash) : null;
    if (upgraded) {
      window.history.replaceState(null, "", upgraded);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRoute(routeFromPath(upgraded));
    } else {
      // Panel swaps push their own history entries, and on Back Next restores the
      // page that pushed the entry, not the page the URL names. So this can mount
      // with another page's `initial` under this address. The address bar wins.
      const here = routeFromPath(pathname);
      if (toUrl(here) !== initialUrl.current) setRoute(here);
    }

    const sync = () => setRoute(routeFromPath(window.location.pathname));
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const navigate = useCallback((next: V2Route) => {
    setRoute(next);
    const url = toUrl(next);
    if (url === window.location.pathname) return;
    window.history.pushState(null, "", url);
  }, []);

  const goSection = useCallback(
    (id: SectionId) => {
      // Under v3 Home is the scrolling page, its own route, not a panel to swap in.
      if (id === "home" && isV3Live()) {
        router.push(HOME_HREF);
        return;
      }
      navigate({ section: id, path: [] });
    },
    [navigate, router],
  );
  const setBuildsPath = useCallback((path: string[]) => navigate({ section: "builds", path }), [navigate]);

  // A hero button that is a real link for crawlers and new tabs, but swaps the panel on a plain click.
  const swapLink = (id: SectionId): HeroLink => ({
    href: SECTIONS.find((s) => s.id === id)?.href ?? HOME_HREF,
    onClick: (e) => {
      if (!isPlainClick(e)) return;
      e.preventDefault();
      goSection(id);
    },
  });

  const panels: Record<SectionId, React.ReactNode> = {
    home: <HomeSection seeWork={swapLink("builds")} credentials={swapLink("credentials")} />,
    builds: <BuildsSection path={route.section === "builds" ? route.path : []} onPath={setBuildsPath} />,
    screens: <ScreensSection />,
    services: <ServicesSection go={goSection} />,
    credentials: <CredentialsSection go={goSection} />,
    stack: <AiStackSection go={goSection} />,
    testimonials: <TestimonialsSection />,
    about: <AboutSection go={goSection} />,
    contact: <ContactSection />,
  };

  return (
    <V2Shell active={route.section} onNavigate={goSection}>
      {panels[route.section]}
    </V2Shell>
  );
}
