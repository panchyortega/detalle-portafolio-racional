# Detalle de Portafolio · prototipo

Réplica navegable del **detalle de Portafolio de Racional Web** con datos de prueba, para revisar
cómo se ve la pantalla en distintos escenarios sin backend ni login.

Los componentes, estilos, fuentes y textos están copiados de `racional/web`
(`apps/frontend/src/modules/portfolios/detail` y `packages/ui`). Lo único nuevo es la capa de datos
simulados y el menú flotante de controles.

## Escenarios

Abre el menú hamburguesa flotante (puedes arrastrarlo a donde quieras) y combina:

| Control | Opciones |
|---|---|
| Portafolio | Personalizado (1 acción: BCI) · Recomendado (objetivo Vivienda, riesgo 6/10, 10 años) |
| Estado | Recién creado (nunca depositó) · 1er depósito en progreso · Varios depósitos |
| Vista | Evolución · Estrategia (disabled en Personalizado recién creado: solo Estrategia) |
| Mercado | Abierto · Cerrado |
| Banners | `alert` (tono info/success/warning/error, va sobre el hero) · `campaign` · `pro_cta` · `pro_checkbox` |
| Meta creada | con / sin `goalAmount` (card de meta bajo las acciones) |
| Modo oculto | montos con •••• (ojito global en el header) |
| Tema oscuro | clase `.dark` de racional web |

La combinación queda en la URL (`#portafolio=…&estado=…`), así que puedes copiar el link y compartirlo.

## Correr local

```bash
npm install
npm run dev
```

Abre http://localhost:5173 (o el puerto que indique Vite)

## Archivo único (sin servidor)

```bash
npm run build:single
```

Genera `dist-single/index.html` con todo adentro (JS, CSS y fuentes). Se puede abrir directo
en el navegador con `file:///…/dist-single/index.html`.

## Publicar en GitHub Pages

El workflow `.github/workflows/pages.yml` publica en cada push a `main`. En el repo de GitHub:
**Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Qué está simulado y qué no

- **Datos inventados**: montos, fechas, precios, nombres de portafolio, composición del recomendado.
- **Textos reales** (copiados del código): los textos de la pantalla, el banner Pro
  (`racional-bff-api/src/constants/pro-portfolios-campaign.constants.ts`), el `pro_checkbox`
  (withdrawal_usd) y los alerts info/warning/error.
- **Textos provisionales**: las cards Riesgo / Beneficio tributario / Comisión y sus tooltips
  (comisión calculada con FREE 1% y PRO 0,35% del BFF), el alert success y el banner `campaign`.
- **Placeholders**: tips para invertir (vienen de Firestore) y "Hoy" como última actualización del mercado.
- **Propuestas que no existen en producción**: alerts arriba del hero, meta en card propia, cards de
  Riesgo / Beneficio tributario / Comisión (reemplazan el banner del 107 LIR) y el ojito global en el header.
- **No replicado**: modales del menú del portafolio (editar nombre/meta/estrategia, archivar),
  formularios de retiro y traspaso, navegación a otras pantallas, buscador y menú de usuario del header.

## Estructura

```
src/
  ui/          copia de racional web packages/ui (design system)
  modules/     copia de los módulos de apps/frontend usados por el detalle
  api/         tipos y constantes de packages/api + hooks simulados (mock-hooks.ts)
  shims/       reemplazo mínimo de @tanstack/react-router
  scenario/    store del escenario, datos de prueba y menú flotante
  app.tsx      marco de la app (header + sidebar) y detalle
```
