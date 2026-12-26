# Portafolio · James Mendoza

Portafolio personal de **James Frank Mendoza Rios**, Desarrollador Backend · Automatización y Datos.

**Sitio:** https://portafolio.menfroyt-dev.com

![Inicio del portafolio](docs/captura.jpg)

## Stack

- **Vue 3** (`<script setup>`) + **TypeScript**
- **Quasar 2** con Vite (SPA)
- **Axios** para el formulario de contacto
- **Docker** + **Nginx** para servir el sitio, desplegado con Coolify

El formulario de contacto envía a una API propia ([EmailSend](https://github.com/james250920/EmailSend), Express + Brevo). Esa API fija el destinatario, valida los campos y limita los envíos por IP.

## Decisiones técnicas

- **Una sola página con secciones** (inicio, sobre mí, proyectos, educación, contacto). Las rutas `/about`, `/projects`, etc. llevan a la sección correspondiente.
- **Textos en español e inglés** con un composable propio (`src/composables/useLanguage.ts`), sin dependencias de i18n.
- **Efectos hechos a mano en canvas:** la lluvia de Matrix (`MatrixBackground.vue`), la desintegración de la foto de "Sobre mí" (`useImageDisintegration.ts`) y el texto que se reordena en el rol (`useTextScramble.ts`). Todos respetan `prefers-reduced-motion`.
- **Iconos servidos desde el propio sitio** (`public/icons`), sin depender de CDN externos. Las fuentes están en [`public/icons/SOURCES.md`](public/icons/SOURCES.md).
- **SEO:** metadatos Open Graph y Twitter con imagen de 1200×630, datos estructurados JSON-LD (`Person`) y `sitemap.xml`.

## Desarrollo

```bash
pnpm install
pnpm dev          # servidor de desarrollo
pnpm lint         # ESLint
pnpm exec vue-tsc --noEmit
pnpm build        # compila en dist/spa
```

Variables de entorno (archivo `.env`, no se sube al repo):

- `VITE_IMG_URL`: dominio del CDN de imágenes.
- `VITE_URL_Api`: dominio de la API de contacto.

## Contacto

- LinkedIn: [linkedin.com/in/menfroyt-dev](https://www.linkedin.com/in/menfroyt-dev/)
- GitHub: [github.com/james250920](https://github.com/james250920)
- Correo: jamesfrankmendozarios@gmail.com
