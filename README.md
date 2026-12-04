# Lic. Francisco Torres · Osteopatía y Kinesiología

Sitio web en **Astro 5 + Tailwind CSS 4**, con una sola isla React (formulario de turnos). Deploy en Vercel.

## Comandos

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera /dist
npm run preview
```

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Teléfono, mail, redes, años de experiencia | `src/data/site.js` |
| Consultorios, días y horarios (web, formulario y JSON-LD) | `src/data/site.js` → `consultorios` |
| Preguntas frecuentes | `src/data/faq.js` |
| Paleta y tipografías | `src/styles/global.css` → bloque `@theme` |
| Título y descripción de cada página | prop `title` / `description` de `<Layout>` en cada `src/pages/*.astro` |
| Dominio | `astro.config.mjs` (`site`), `src/data/site.js` (`SITE_URL`) y `public/robots.txt` |

## Pendientes con el cliente

- Confirmar años de experiencia (`aniosExperiencia` en `site.js`).
- Direcciones exactas de los consultorios (`direccion` en `site.js`).
- Fotos reales del consultorio para reemplazar las de stock.
- Fotos de los certificados.
