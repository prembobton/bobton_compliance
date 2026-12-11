import { useEffect, useRef, useState, type ReactNode } from "react";

/** Content stays visible in SSR; motion is an optional enhancement. */
export function Reveal({ children, delay = 0, className = "" }: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const element = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || motion.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setAnimate(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    const onMotionChange = () => {
      if (motion.matches) {
        observer.disconnect();
        setAnimate(false);
      }
    };
    motion.addEventListener("change", onMotionChange);
    observer.observe(element);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);
  return <div ref={ref} className={`${className}${animate ? " reveal-enter" : ""}`}
    style={animate ? { animationDelay: `${delay}ms` } : undefined}>{children}</div>;
}