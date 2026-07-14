import { heroTeide } from "../assets";
import { useParallax } from "../hooks/useParallax";

export function Hero() {
  const bgRef = useParallax<HTMLDivElement>(0.32);

  return (
    <section className="hero" id="hero">
      <div
        className="parallax-bg"
        id="heroBg"
        ref={bgRef}
        style={{ backgroundImage: `url(${heroTeide})` }}
      />
      <div className="hero-content">
        <div className="wrap">
          <div className="eyebrow">Agua de manantial · trazabilidad por botella</div>
          <h1>
            Tres manantiales.
            <br />
            Un origen que <em>puedes comprobar.</em>
          </h1>
          <p className="lede">
            Vena Viva nace en tres puntos volcánicos distintos del planeta. Cada botella
            indica de cuál viene — con coordenadas exactas.
          </p>
        </div>
      </div>
      <div className="scroll-cue">
        <span>SCROLL</span>
        <span className="line" />
      </div>
    </section>
  );
}
