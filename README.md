# Vena Viva — React + TypeScript

Landing interactiva de Vena Viva: hero con parallax, verificador de trazabilidad
por lote y una sección sticky que recorre los tres manantiales de la marca
(El Teide, Garrotxa, Chachani).

## Arrancar en local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Build de producción

```bash
npm run build
npm run preview
```

## Estructura

```
src/
  assets/            imágenes reales (logo, fotos de manantial, botellas)
  components/        un componente por sección de la página
  data/manantiales.ts  datos de los 3 manantiales + base de datos del verificador
  hooks/
    useReveal.ts       fade-in al entrar en el viewport (IntersectionObserver)
    useParallax.ts      parallax del hero (manipula el DOM vía ref, sin re-render)
    useScrollStage.ts   calcula qué manantial está "activo" en la sección sticky
  styles/global.css   todos los estilos (custom properties + BEM-ish)
  types.ts            tipos compartidos (BotellaData, ManantialInfo)
  App.tsx             ensambla las secciones y comparte el estado de la
                       última botella verificada entre el Verificador y
                       la sección "Ciclo del vidrio"
```

## Notas de implementación

- El parallax y el efecto sticky de las botellas manipulan `ref.current.style`
  directamente dentro de `requestAnimationFrame`, en vez de usar `useState`,
  para no forzar un re-render de React en cada evento de scroll.
- Las animaciones de entrada del verificador (líneas de trazabilidad, nodos)
  usan `key={result.code}` para forzar el remount del componente `TraceResult`
  cada vez que se verifica un código distinto, así las animaciones CSS se
  vuelven a disparar de forma nativa sin lógica de temporización en JS.
- Todo respeta `prefers-reduced-motion`.
- Códigos de ejemplo para el verificador: `VV-TEI-0417`, `VV-GAR-0892`, `VV-CHA-1204`.
