import { useEffect, useState } from "react";
import { logo } from "../assets";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="siteHeader" className={scrolled ? "scrolled" : ""}>
      <div className="nav">
        <div className="logo">
          <img src={logo} alt="Vena Viva" />
        </div>
        <nav>
          <ul>
            <li>
              <a href="#manantiales">Manantiales</a>
            </li>
            <li>
              <a href="#familia">Producto</a>
            </li>
            <li>
              <a href="#ciclo">Ciclo del vidrio</a>
            </li>
          </ul>
        </nav>
        <a className="btn-nav" href="#verificar">
          Verificar botella →
        </a>
      </div>
    </header>
  );
}
