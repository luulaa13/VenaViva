import { useReveal } from "../hooks/useReveal";

export function Statement() {
  const { ref, inView } = useReveal<HTMLDivElement>();

  return (
    <section className="statement">
      <div className={`wrap reveal ${inView ? "in" : ""}`} ref={ref}>
        <p>
          Cada montaña tiene su propia <span>agua</span>. Nosotros solo dejamos que llegue
          intacta.
        </p>
      </div>
    </section>
  );
}
