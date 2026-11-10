"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type RouteName =
  | "home"
  | "about"
  | "sell-your-car"
  | "cars"
  | "car-detail"
  | "spare-parts"
  | "contact";

export interface Route {
  name: RouteName;
  slug?: string;
}

interface RouterContextValue {
  route: Route;
  navigate: (path: string) => void;
}

const RouterContext = createContext<RouterContextValue | undefined>(undefined);

function parseHash(hash: string): Route {
  // hash format: "#/path/segment"
  const clean = hash.replace(/^#\/?/, "");
  if (!clean) return { name: "home" };
  const segments = clean.split("/").filter(Boolean);
  if (segments.length === 0) return { name: "home" };
  switch (segments[0]) {
    case "about":
      return { name: "about" };
    case "sell-your-car":
      return { name: "sell-your-car" };
    case "cars":
      if (segments[1]) return { name: "car-detail", slug: decodeURIComponent(segments[1]) };
      return { name: "cars" };
    case "spare-parts":
      return { name: "spare-parts" };
    case "contact":
      return { name: "contact" };
    default:
      return { name: "home" };
  }
}

export function HashRouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>({ name: "home" });

  useEffect(() => {
    const sync = () => {
      setRoute(parseHash(window.location.hash));
      // Scroll to top on route change
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const navigate = useCallback((path: string) => {
    const clean = path.replace(/^\/+/, "");
    const newHash = `#/${clean}`;
    if (window.location.hash === newHash) {
      // Same route — still scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.location.hash = newHash;
  }, []);

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error("useRouter must be used inside a HashRouterProvider");
  }
  return ctx;
}
