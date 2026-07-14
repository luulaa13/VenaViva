import { useState } from "react";
import { BOTELLAS_DB } from "../data/manantiales";
import type { BotellaData } from "../types";
import { useReveal } from "../hooks/useReveal";
import { TraceResult } from "./TraceResult";

const EXAMPLE_CODES = Object.keys(BOTELLAS_DB);

interface Props {
  result: BotellaData | null;
  onResult: (data: BotellaData | null) => void;
}

export function Verifier({ result, onResult }: Props) {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);

  const headReveal = useReveal<HTMLDivElement>();
  const cardReveal = useReveal<HTMLDivElement>();

  function verify(code: string) {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      setMessage({ text: "Escribe un código o prueba uno de los ejemplos.", ok: false });
      return;
    }
    const data = BOTELLAS_DB[normalized];
    if (data) {
      setMessage({ text: "✓ Botella verificada", ok: true });
      onResult(data);
    } else {
      setMessage({
        text: "No encontramos ese código. Prueba con uno de los ejemplos de abajo.",
        ok: false,
      });
      onResult(null);
    }
  }

  return (
    <section className="chapter" id="verificar">
      <div
        className={`chapter-head reveal ${headReveal.inView ? "in" : ""}`}
        ref={headReveal.ref}
      >
        <div className="eyebrow" style={{ justifyContent: "center" }}>
          Verificador de origen
        </div>
        <h2>¿Qué botella tienes en la mano?</h2>
        <p>
          Introduce el código de la base de tu botella para ver su recorrido, desde el
          manantial hasta ti.
        </p>
      </div>

      <div className={`verifier reveal ${cardReveal.inView ? "in" : ""}`} ref={cardReveal.ref}>
        <div className="search-row">
          <input
            id="code"
            type="text"
            placeholder="VV-TEI-0417"
            maxLength={12}
            aria-label="Código de botella"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") verify(value);
            }}
          />
          <button className="btn-verify" onClick={() => verify(value)}>
            Verificar
          </button>
        </div>

        <div className="chips">
          {EXAMPLE_CODES.map((code) => (
            <button
              key={code}
              className="chip"
              onClick={() => {
                setValue(code);
                verify(code);
              }}
            >
              {code}
            </button>
          ))}
        </div>

        {message && (
          <div className={`verify-msg ${message.ok ? "ok" : "err"}`}>{message.text}</div>
        )}
      </div>

      {result && <TraceResult data={result} key={result.code} />}
    </section>
  );
}
