# Cómo aplicar la migración a Astro

## 1. Borrá estos archivos y carpetas de tu proyecto (ya no se usan)

- `src/` (completa, se reemplaza por la nueva)
- `index.html`
- `vite.config.js`
- `tailwind.config.js`
- `postcss.config.js`
- `eslint.config.js`
- `package-lock.json`
- `node_modules/`
- `public/assets/` (las imágenes ahora están en `src/assets/img` y se optimizan solas)
- `public/sitemap.xml` (ahora se genera automáticamente)

## 2. Copiá todo el contenido de este ZIP en la raíz del proyecto

Reemplazá `package.json`, `vercel.json`, `README.md`, `.gitignore` y `public/robots.txt` cuando te pregunte.

## 3. Instalá las dependencias

```bash
npm install
```

Si preferís instalarlas a mano, son estas:

```bash
npm i astro @astrojs/react @astrojs/sitemap react react-dom @vercel/analytics @fontsource-variable/fraunces @fontsource-variable/inter tailwindcss @tailwindcss/vite lucide-static simple-icons
```

## 4. Probalo local

```bash
npm run dev      # http://localhost:4321
npm run build && npm run preview
```

## 5. Push y Vercel

Hacé el commit y el push. En Vercel, si el proyecto tenía el preset "Vite", cambialo a **Astro** en
Settings > Build and Deployment > Framework Preset (Build Command `npm run build`, Output `dist`).
Las URLs viejas (/about, /osteopathy, /turnos-whatsapp) redirigen solas a las nuevas por `vercel.json`.

Recomendado: hacelo primero en una rama nueva para ver el Preview de Vercel antes de pasarlo a main.
