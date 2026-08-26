import { createContext, useContext, useEffect, useState, useTransition } from "react";

interface RouterContextType {
  pathname: string;
  search: string;
  push: (href: string) => void;
  replace: (href: string) => void;
}

export const RouterContext = createContext<RouterContextType>({
  pathname: typeof window !== "undefined" ? window.location.pathname : "/",
  search: typeof window !== "undefined" ? window.location.search : "",
  push: () => {},
  replace: () => {},
});

export function useRouter() {
  const context = useContext(RouterContext);
  return {
    pathname: context.pathname,
    search: context.search,
    push: context.push,
    replace: context.replace,
  };
}

export function usePathname(): string {
  const { pathname } = useContext(RouterContext);
  return pathname;
}

export function useRouterState() {
  const [locationState, setLocationState] = useState(() => ({
    pathname: typeof window !== "undefined" ? window.location.pathname : "/",
    search: typeof window !== "undefined" ? window.location.search : "",
  }));

  const [, startTransition] = useTransition();

  useEffect(() => {
    const handlePopState = () => {
      startTransition(() => {
        setLocationState({
          pathname: window.location.pathname,
          search: window.location.search,
        });
      });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const push = (href: string) => {
    if (typeof window === "undefined") return;

    if (href.startsWith("http") || href.startsWith("//") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      window.location.href = href;
      return;
    }

    window.history.pushState({}, "", href);
    startTransition(() => {
      setLocationState({
        pathname: window.location.pathname,
        search: window.location.search,
      });
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    });
  };

  const replace = (href: string) => {
    if (typeof window === "undefined") return;
    window.history.replaceState({}, "", href);
    startTransition(() => {
      setLocationState({
        pathname: window.location.pathname,
        search: window.location.search,
      });
    });
  };

  return {
    pathname: locationState.pathname,
    search: locationState.search,
    push,
    replace,
  };
}

