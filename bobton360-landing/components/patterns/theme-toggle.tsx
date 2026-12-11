"use client";

import { Moon, Sun } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type ThemeState = { theme: Theme; setTheme: (theme: Theme) => void; mounted: boolean };

const ThemeContext = createContext<ThemeState>({
  theme: "light",
  setTheme: () => {},
  mounted: false,
});

/** Current theme and setter. `mounted` is false during SSR / first render, before the stored choice is known. */
export function useTheme() {
  return useContext(ThemeContext);
}

/**
 * Light / dark theme for both apps. Light is the default and the system preference is deliberately not followed:
 * the product is light-first, and dark is an explicit choice remembered per browser. The class on <html> is set
 * before first paint by `themeInitScript` (rendered by the root layout with the CSP nonce); this provider only
 * reads it back and keeps it in sync when the visitor switches.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read once after hydration: the server cannot know the class themeInitScript set on <html>.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncs from the DOM, an external system
    setThemeState(document.documentElement.classList.contains("dark") ? "dark" : "light");
    setMounted(true);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    const root = document.documentElement;
    // Switch without animating every colour transition on the page.
    const freeze = document.createElement("style");
    freeze.textContent = "*,*::before,*::after{transition:none!important}";
    document.head.append(freeze);
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
    void root.offsetHeight; // apply styles before re-enabling transitions
    requestAnimationFrame(() => freeze.remove());
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode, blocked): the choice lasts for this page only.
    }
    setThemeState(next);
  }, []);

  const value = useMemo(() => ({ theme, setTheme, mounted }), [theme, setTheme, mounted]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * Round icon button that switches between light and dark. Labels are passed in (translation-agnostic).
 * The new theme is revealed as a circle growing out of the button (View Transitions API, after Magic UI's
 * Animated Theme Toggler). Browsers without the API, and visitors who prefer reduced motion, switch instantly.
 */
export function ThemeToggle({
  labels,
  className,
  duration = 450,
}: {
  labels: { light: string; dark: string };
  className?: string;
  duration?: number;
}) {
  const { theme, setTheme, mounted } = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);
  // The stored theme is only known in the browser: render the light state until mounted.
  const dark = mounted && theme === "dark";
  const label = dark ? labels.light : labels.dark;

  const toggle = useCallback(async () => {
    const next = dark ? "light" : "dark";
    const button = buttonRef.current;
    if (
      !button ||
      typeof document.startViewTransition !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(next);
      return;
    }

    // flushSync so the "after" snapshot already shows the new theme and icon.
    const transition = document.startViewTransition(() => flushSync(() => setTheme(next)));
    try {
      await transition.ready;
    } catch {
      return; // Transition skipped (e.g. tab hidden): the theme has still switched.
    }

    const { top, left, width, height } = button.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
    );
  }, [dark, duration, setTheme]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "relative grid size-9 shrink-0 place-items-center rounded-full border bg-card text-muted-foreground shadow-xs transition-colors outline-none hover:border-primary/30 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/40",
        className,
      )}
    >
      <Sun
        aria-hidden
        className={cn("size-4 transition-all", dark ? "scale-0 -rotate-90" : "scale-100")}
      />
      <Moon
        aria-hidden
        className={cn(
          "absolute size-4 transition-all",
          dark ? "scale-100 rotate-0" : "scale-0 rotate-90",
        )}
      />
    </button>
  );
}
