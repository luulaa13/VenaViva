import { useEffect, useRef } from "react";

/**
 * Aplica una traslación vertical proporcional al scroll sobre el elemento
 * referenciado, solo mientras está cerca del viewport inicial (el hero).
 * Manipula el estilo directamente vía ref (sin re-render) para mantener 60fps.
 */
export function useParallax<T extends HTMLElement>(factor = 0.32) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight * 1.2) {
          el.style.transform = `translateY(${y * factor}px)`;
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [factor]);

  return ref;
}
