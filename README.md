# Simplicity

Web comercial de Juan Ignacio Centeno para hoteles, lodges y complejos de departamentos: casos reales, soluciones y contacto por WhatsApp.

Astro 7 · React (solo el formulario) · Tailwind 4 · lucide-react.

## Desarrollo

```sh
npm install
cp .env.example .env   # y completar la clave de Web3Forms
npm run dev            # http://localhost:4322
npm run build          # genera dist/
npm run preview
```

## Dónde se edita cada cosa

| Qué | Dónde |
|---|---|
| Número de WhatsApp, mail y enlace al portfolio | `src/data/site.ts` |
| Casos y sus capturas | `src/data/casos.ts` y `src/assets/casos/` |
| Textos de la home (problemas, soluciones, pasos) | `src/pages/index.astro` |
| Encabezado, pie y metadatos | `src/layouts/Layout.astro` |
| Colores y estilos base | `src/styles/global.css` |
| Formulario de contacto | `src/components/ContactForm.tsx` |

## Antes de publicar

- Completar `WHATSAPP_NUMBER` en `src/data/site.ts`.
- Definir `site` en `astro.config.mjs` con el dominio final.
- Cargar `PUBLIC_WEB3FORMS_ACCESS_KEY` como variable de entorno en el hosting.

## Reglas de contenido

- Capturas de sistemas internos: solo con datos de ejemplo, nunca de huéspedes reales.
- Ninguna métrica sin medirla antes y con fecha.
- Más contexto en `CLAUDE.md`.
