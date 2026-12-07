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
| Vista | Evolución · Estrategia |
| Meta creada | con / sin `goalAmount` |
| Banners promo | banner Pro de la campaña de Portafolios (único banner del placement `portfolio` en el BFF) |
| Banners informativos | beneficio 107 LIR (`portfolio.benefits`) |
| Modo oculto | montos con •••• (botón del ojo) |
| Tema oscuro | clase `.dark` de racional web |

La combinación queda en la URL (`#portafolio=…&estado=…`), así que puedes copiar el link y compartirlo.

## Correr local

```bash
npm install
npm run dev
```

Abre http://localhost:5173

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
- **Textos reales** (copiados del código): todos los textos de la pantalla, el banner Pro
  (`racional-bff-api/src/constants/pro-portfolios-campaign.constants.ts`), el beneficio 107 LIR
  (`racional-bff-api/src/services/asset-benefits/benefits.constants.ts`) y el label "Depósito".
- **Placeholders `[no verificado]`**: tips para invertir (vienen de Firestore) y la etiqueta de
  última actualización del mercado (viene de la API de inversiones).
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
