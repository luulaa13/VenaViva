import { MANANTIALES } from "../data/manantiales";
import { useScrollStage } from "../hooks/useScrollStage";

export function Manantiales() {
  const { ref, activeIndex } = useScrollStage<HTMLDivElement>(MANANTIALES.length);

  return (
    <section className="manantiales-outer" id="manantiales" ref={ref}>
      <div className="manantiales-sticky">
        {MANANTIALES.map((m) => (
          <div
            key={m.id}
            className="man-bg"
            style={{
              backgroundImage: `url(${m.bgImage})`,
              opacity: m.index === activeIndex ? 1 : 0,
            }}
          />
        ))}

        <div className="man-eyebrow">
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            Los tres orígenes
          </div>
        </div>

        <div className="man-bottle-stage">
          {MANANTIALES.map((m) => (
            <img
              key={m.id}
              className={`man-bottle ${m.index === activeIndex ? "active" : ""}`}
              src={m.bottleImage}
              alt={`Botella Vena Viva, manantial ${m.name}`}
            />
          ))}
        </div>

        <div className="man-text wrap">
          {MANANTIALES.map((m) => (
            <div
              key={m.id}
              className={`man-text-item ${m.index === activeIndex ? "active" : ""}`}
            >
              <div className="wrap" style={{ padding: 0 }}>
                <span className="idx">
                  {String(m.index + 1).padStart(2, "0")} / {String(MANANTIALES.length).padStart(2, "0")}
                </span>
                <h3>{m.name}</h3>
                <div className="coords">{m.coords}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="man-progress">
          {MANANTIALES.map((m) => (
            <div
              key={m.id}
              className={`man-dot ${m.index === activeIndex ? "active" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
