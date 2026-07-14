import { groupBottles } from "../assets";
import { useReveal } from "../hooks/useReveal";

export function Familia() {
  const headReveal = useReveal<HTMLDivElement>();
  const imgReveal = useReveal<HTMLImageElement>();

  return (
    <section className="chapter familia" id="familia" style={{ borderTop: "1px solid var(--line)" }}>
      <div
        className={`chapter-head reveal ${headReveal.inView ? "in" : ""}`}
        ref={headReveal.ref}
      >
        <div className="eyebrow" style={{ justifyContent: "center" }}>
          La familia Vena Viva
        </div>
        <h2>
          Un mismo diseño,
          <br />
          tres orígenes distintos.
        </h2>
        <p>
          Cada botella lleva grabado su manantial y sus coordenadas exactas. El tapón cambia
          de color según el origen: negro para El Teide, cobre para Garrotxa, verde salvia
          para Chachani.
        </p>
      </div>
      <div className="wrap">
        <img
          className={`familia-img reveal ${imgReveal.inView ? "in" : ""}`}
          ref={imgReveal.ref}
          src={groupBottles}
          alt="Las tres botellas de Vena Viva juntas"
        />
      </div>
    </section>
  );
}
