import { logo } from "../assets";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="logo">
          <img src={logo} alt="Vena Viva" />
        </div>
        <p>Proyecto de portfolio · reto de 30 marcas · producto y desarrollo web</p>
      </div>
    </footer>
  );
}
