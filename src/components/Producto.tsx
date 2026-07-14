import { useReveal } from "../hooks/useReveal";

const FEATURES = [
  {
    num: "01",
    title: "Tres manantiales, cero mezcla",
    text: "Cada botella sale de un único punto de extracción. Nunca se mezclan orígenes distintos.",
  },
  {
    num: "02",
    title: "Minerales activos de origen volcánico",
    text: "Electrolitos naturales presentes en el agua desde su paso por la roca volcánica.",
  },
  {
    num: "03",
    title: "Trazabilidad por botella, no por marca",
    text: "El código de cada botella corresponde a un lote real, con fecha y coordenadas propias.",
  },
  {
    num: "04",
    title: "Vidrio que se reutiliza, no se recicla una vez",
    text: "Cada botella entra en un circuito de retorno, lavado y reenvasado — con su propio historial.",
  },
];

function IndexItem({ num, title, text }: { num: string; title: string; text: string }) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  return (
    <div className={`index-item reveal ${inView ? "in" : ""}`} ref={ref}>
      <span className="num">{num}</span>
      <div>
        <h4>{title}</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}

export function Producto() {
  const headReveal = useReveal<HTMLDivElement>();

  return (
    <section className="chapter" id="producto">
      <div className="wrap">
        <div
          className={`chapter-head reveal ${headReveal.inView ? "in" : ""}`}
          ref={headReveal.ref}
          style={{ textAlign: "left", margin: 0, maxWidth: "60ch" }}
        >
          <div className="eyebrow">El producto</div>
          <h2 style={{ textAlign: "left" }}>Agua mineral premium, en vidrio que vuelve.</h2>
          <p>
            Agua de manantial de alta montaña, mineralizada de forma natural con
            electrolitos de origen volcánico. Envasada en vidrio reutilizable, pensado para
            volver — no para tirarse.
          </p>
        </div>
        <div className="index-list">
          {FEATURES.map((f) => (
            <IndexItem key={f.num} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
