import { useEffect, useRef } from "react";
import type { BotellaData } from "../types";

interface Props {
  data: BotellaData;
}

/**
 * Se remonta por completo cada vez que cambia `data.code` (el padre le pasa
 * key={data.code}), así las animaciones de entrada en CSS se disparan de
 * nuevo cada vez que se verifica una botella distinta.
 */
export function TraceResult({ data }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const minerales = Object.entries(data.minerales);

  return (
    <div id="result" className="show" ref={rootRef}>
      <div className="result-head">
        <div
          className="result-photo"
          style={{ backgroundImage: `url(${data.photo})` }}
        />
        <h2>Manantial {data.manantial}</h2>
        <span className="code-tag">{data.code}</span>
      </div>

      <div className="trace">
        <div className="trace-line">
          <div className="trace-line-fill" />
        </div>

        <div className="node node-1">
          <span className="tag">01 · Extracción</span>
          <h4>{data.manantial}</h4>
          <p>Manantial de altitud, agua filtrada de forma natural a través de roca volcánica.</p>
          <div className="meta">
            Extraído el {data.extraccion} · {data.coords}
          </div>
        </div>

        <div className="node node-2">
          <span className="tag">02 · Análisis mineral</span>
          <h4>Laboratorio de control, en origen</h4>
          <p>Cada lote se analiza antes de envasar. Esta es la composición de tu botella:</p>
          <div className="mineral-grid">
            {minerales.map(([name, val]) => (
              <div className="mineral-cell" key={name}>
                <b>{val}</b>
                <span>{name} · mg/L</span>
              </div>
            ))}
          </div>
        </div>

        <div className="node node-3">
          <span className="tag">03 · Envasado</span>
          <h4>{data.envasado}</h4>
          <p>Embotellado en vidrio reutilizable a menos de 4h de la extracción.</p>
          <div className="meta">Envasado el {data.envasadoFecha}</div>
        </div>

        <div className="node node-4">
          <span className="tag">04 · Esta botella</span>
          <h4>En tus manos</h4>
          <p>
            Este ejemplar de vidrio ya ha completado {data.reuse}{" "}
            {data.reuse === 1 ? "ciclo" : "ciclos"} de vida.
          </p>
          <div className="meta">Reutilización nº {data.reuse}</div>
        </div>
      </div>
    </div>
  );
}
