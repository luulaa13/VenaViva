import { useEffect, useState } from "react";
import type { BotellaData } from "../types";
import { useReveal } from "../hooks/useReveal";

interface Props {
  result: BotellaData | null;
}

export function Ciclo({ result }: Props) {
  const bigReveal = useReveal<HTMLDivElement>();
  const cardReveal = useReveal<HTMLDivElement>();
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    setBarWidth(0);
    const id = requestAnimationFrame(() => {
      const pct = result ? Math.min(100, (result.reuse / 12) * 100) : 0;
      setBarWidth(pct);
    });
    return () => cancelAnimationFrame(id);
  }, [result]);

  return (
    <section className="chapter" id="ciclo">
      <div className="wrap">
        <div className="ciclo-stat">
          <div className={`reveal ${bigReveal.inView ? "in" : ""}`} ref={bigReveal.ref}>
            <div className="ciclo-big">
              {result ? result.reuse : "—"}
              <span>
                CICLOS DE VIDA · {result ? result.code : "ÚLTIMA BOTELLA VERIFICADA"}
              </span>
            </div>
          </div>
          <div className={`reveal ${cardReveal.inView ? "in" : ""}`} ref={cardReveal.ref}>
            <div className="eyebrow">Ciclo del vidrio</div>
            <h2
              style={{
                fontFamily: "'Fraunces',serif",
                fontStyle: "italic",
                fontWeight: 420,
                fontSize: 30,
                margin: "16px 0 18px",
                maxWidth: "18ch",
              }}
            >
              El vidrio no se tira. Vuelve a la montaña.
            </h2>
            <p style={{ color: "var(--mist-dim)", fontSize: 15, marginBottom: 26 }}>
              Cada botella se recoge, se lava y se reenvasa. Verifica una botella arriba para
              ver su ciclo real.
            </p>
            <div className="cycle">
              <div className="cycle-row">
                <span>Ciclos completados</span>
                <span>{result ? result.reuse : "—"} / 12 uso máx. recomendado</span>
              </div>
              <div className="bar-outline">
                <div className="bar-fill" style={{ width: `${barWidth}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
