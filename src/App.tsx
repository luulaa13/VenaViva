import { useState } from "react";
import type { BotellaData } from "./types";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Verifier } from "./components/Verifier";
import { Manantiales } from "./components/Manantiales";
import { Statement } from "./components/Statement";
import { Familia } from "./components/Familia";
import { Producto } from "./components/Producto";
import { Ciclo } from "./components/Ciclo";
import { Footer } from "./components/Footer";

export default function App() {
  // Última botella verificada: la comparten el Verificador (que la escribe)
  // y la sección Ciclo del vidrio (que la lee para mostrar el nº de ciclos).
  const [result, setResult] = useState<BotellaData | null>(null);

  return (
    <>
      <Header />
      <Hero />
      <Verifier result={result} onResult={setResult} />
      <Manantiales />
      <Statement />
      <Familia />
      <Producto />
      <Ciclo result={result} />
      <Footer />
    </>
  );
}
