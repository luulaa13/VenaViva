import { useEffect, useRef, useState } from "react";

/**
 * Para una sección "sticky" de altura N*100vh con `steps` etapas, devuelve
 * el índice de etapa activo (0..steps-1) según cuánto se ha hecho scroll
 * dentro del contenedor. Pensado para el efecto de botella fija que va
 * cambiando de manantial.
 */
export function useScrollStage<T extends HTMLElement>(steps: number) {
  const ref = useRef<T | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        if (total > 0) {
          const progress = Math.min(1, Math.max(0, -rect.top / total));
          const idx = Math.min(steps - 1, Math.floor(progress * steps));
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        }
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [steps]);

  return { ref, activeIndex };
}
