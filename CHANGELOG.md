# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/), y este proyecto se adhiere a [Semantic Versioning](https://semver.org/lang/es/).

---

## [0.8.0] - 2026-12-09

### 🚀 Optimización de Activos (-63% Build), PWA/Brotli, Accesibilidad WCAG 2.2 y Endurecimiento CI/CD

- **Rendimiento, Compresión Brotli/Gzip y Optimización de Activos (`public/.htaccess`, `src/layouts/Layout.astro`, `src/styles/global.css`, `public/diplomas/`)**:
  - Sincronizada la precarga LCP en `Layout.astro` mediante `getImage()` para coincidir 1:1 con el avatar WebP 400×400 de **9.2 KB** renderizado por `Hero.astro` (eliminando la precarga duplicada de 44 KB).
  - Acotadas las fuentes variables auto-albergadas (`Inter` y `Space Grotesk`) únicamente a subsets `latin` y `latin-ext`, eliminando 6 archivos `.woff2` sin uso (cirílico, griego, vietnamita).
  - Convertidos los 30 diplomas `.jpg` en `public/diplomas/` a `.webp` optimizado (**-78%**, de `6.91 MB` a `1.52 MB`) y eliminado el recurso huérfano `public/jatc-mobile.png` (`152 KB`), reduciendo el peso total de `dist/` de `11 MB` a **`4.1 MB` (-63%)**.
  - Añadidas reglas `mod_rewrite` + `AddEncoding br`/`gzip` + `Vary: Accept-Encoding` en `.htaccess` para servir directamente los archivos `.br` y `.gz` pre-comprimidos por Vite.
- **PWA, Service Worker y SEO 404 Real (`public/sw.js`, `public/site.webmanifest`, `public/.htaccess`, `src/pages/404.astro`)**:
  - Refactorizado `public/sw.js` a funciones `async`/`await` planas (`precacheAssets`, `cleanupOldCaches`, `updateCacheInBackground`, `handleFetchRequest`) eliminando promesas flotantes y anidadas.
  - Excluidos `sw.js` y `site.webmanifest` de la caché `immutable` de 1 año en `.htaccess`, aplicando `Cache-Control: no-cache, must-revalidate` para propagar actualizaciones del Service Worker.
  - Completados los metadatos del manifiesto PWA (`id`, `name`, `short_name`, `description`, `start_url`, `scope`, iconos `any maskable`) en `public/site.webmanifest`.
  - Configurado `ErrorDocument 404 /404.html` en `.htaccess` y rediseñada `src/pages/404.astro` como página 404 real bilingüe sin JS inline y con `noindex, nofollow` (evitando _soft-404_ en SEO).
- **Accesibilidad WCAG 2.2, UX e Internacionalización (`Skills.astro`, `Projects.astro`, `Courses.astro`, `Contact.astro`, `Layout.astro`, `ThemeToggle.astro`, `src/i18n/ui.ts`)**:
  - Renovado el filtro interactivo de `Skills.astro` con botones nativos `<button type="button">`, coincidencia semántica por `data-keywords` (resolviendo búsquedas compuestas como `Go (Golang)`, `C# (.NET Core)`, `Node.js (NestJS)`, etc.), barra de filtro activo con contador de coincidencias, botón para limpiar y nueva 6.ª categoría **IA, Gobernanza & Liderazgo** (`ISO/IEC 42001:2023`, `Claude Code`, `Prompt Engineering`, `n8n`, `Engineering Leadership`, `Agile & Scrum`), junto con `PostgreSQL`, `Azure DevOps`, `Vitest`, `Couchbase`, `CSP & Web Hardening`, `Cybersecurity Awareness (CAPC)` y `PWA & WCAG 2.2` sincronizados en JSON-LD (`Layout.astro`), `seo.keywords` (`ui.ts`), `llm.txt` y `llms.txt`.
  - Añadidos puntos clave de arquitectura localizados (ES/EN) y específicos por proyecto en el modal de `Projects.astro`, más atrapado de foco (_focus trap_ con `Tab`/`Shift+Tab`) en los modales de proyectos y diplomas.
  - Corregido `<img id="modal-image">` en `Courses.astro` (sin `src=""` inicial, `loading="lazy"`, `alt` localizado, indicador de carga `#modal-loader` con `aria-busy` y precarga silenciosa de diplomas adyacentes al navegar), añadidas las certificaciones **ISO/IEC 42001:2023 Lead Auditor (I42001LA)**, **ISO/IEC 42001:2023 Internal Auditor (I42001IA)** y **Cybersecurity Awareness (CAPC)** de CertiProf con soporte nativo para insignias digitales verificables (`badgeUrl` validado por `https:` en tarjeta y modal) y ocultamiento automático de certificaciones vencidas (`expiresAt`, evaluado tanto en compilación SSG como en tiempo de ejecución en cliente), soporte real de `prefers-color-scheme: dark`, `<meta name="theme-color">`, skip-link a `#main-content`, `aria-current="location"` en navegación desktop/móvil y anuncios `#sr-announcer` + `.catch(() => {})` al copiar enlaces.
- **Dependencias, Seguridad y CI/CD (`package.json`, `pnpm-workspace.yaml`, `.github/workflows/*.yml`, `tests/sync.test.ts`)**:
  - Migrado `eslint-plugin-jsx-a11y@6.10.2` a **`eslint-plugin-jsx-a11y-x@0.2.1`** con soporte nativo para ESLint v10, eliminando 103 dependencias transitivas heredadas y dejando `pnpm peers check` con **0 advertencias**.
  - Actualizados **`pnpm@12.28.0`**, **Astro `v7.4.14`**, **ESLint `v10.16.0`**, **Prettier `v3.10.2`**, **Vitest `v5.1.2`** y depurado `minimumReleaseAgeExclude` en `pnpm-workspace.yaml`.
  - Endurecido `.github/workflows/sftp-deploy.yml` ejecutando `pnpm build` antes de `pnpm test` para activar la verificación criptográfica de hashes CSP en CI y fijando `wlixcc/SFTP-Deploy-Action` al commit SHA inmutable (`a5ccb9c6211a94cc59404f0fdb2a9936a6dfee64`); añadido `persist-credentials: false` en `repo-metadata.yml`; actualizado `X-XSS-Protection` a `"0"` y `worker-src 'self'` en `.htaccess`.
  - Incrementada la versión del proyecto a **`v0.8.0`** en `package.json`, comando `version` del CLI (`Hero.astro`), Open Graph/Twitter (`?v=0.8.0`), Service Worker (`jatc-portfolio-v0.8.0`), documentación y hashes CSP en `.htaccess`.

---

## [0.7.2] - 2026-11-05

### ✨ Pulido de Interfaz, Micro-interacciones, Rendimiento CSS y Actualización de Dependencias

- **Pulido de Interfaz, Micro-interacciones y Rendimiento CSS (`src/styles/global.css`, `src/components/*.astro`, `src/layouts/Layout.astro`)**:
  - Eliminadas las 16 ocurrencias de `transition: all` en favor de propiedades explícitas compositables (`transform`, `opacity`, `background-color`, `border-color`, `color`, `box-shadow`).
  - Añadido `text-wrap: balance` en encabezados (`h1–h6`) y `text-wrap: pretty` en párrafos (`p`), radios concéntricos en tarjetas de contacto (`20px` exterior / `12px` interior), respuesta táctil `:active` calibrada (`scale(0.96)`) y áreas táctiles mínimas de `44×44px` en todos los controles interactivos.
  - Implementadas transiciones de _icon swap_ (`opacity`, `scale(0.25 -> 1)`, `blur(4px -> 0px)`) en `ThemeToggle.astro`, menú móvil (`Header.astro`) y confirmación con check (`✓`) al copiar en `Contact.astro` y enlaces de sección (`Layout.astro`).
  - Añadida asimetría de apertura/cierre (`250ms` entrada / `150ms–180ms` salida con escala `0.96 -> 1`) en los modales de `Projects.astro` y `Courses.astro`, _intent delay_ de `80ms` en tooltips y modo `prefers-reduced-motion` selectivo que conserva transiciones no espaciales.
- **Actualización de Plataforma y Herramientas (`package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`)**:
  - Actualizado el gestor de paquetes a **`pnpm@12.18.0`**.
  - Actualizado **Astro** a **`v7.4.7`**, **Vitest** y `@vitest/coverage-v8` a **`v5.1.0`** y **ESLint** a **`v10.14.0`**.
  - Sincronizada y ordenada alfabéticamente la lista `minimumReleaseAgeExclude` en `pnpm-workspace.yaml`.
- **Endurecimiento de Seguridad Línea por Línea (`public/.htaccess`, `public/sw.js`, `src/layouts/Layout.astro`, `src/components/*.astro`, `.github/workflows/sftp-deploy.yml`)**:
  - **Cabeceras HTTP y Anti-Fingerprinting (`.htaccess`, `Layout.astro`):** Migradas todas las cabeceras de seguridad a `Header always set` para cubrir respuestas `3xx/4xx/5xx`; añadido `ServerSignature Off`, `Header always unset X-Powered-By`, `X-Permitted-Cross-Domain-Policies: none`, `manifest-src 'self'`, bloqueo de extensiones sensibles (`.md`, `.lock`, `.yml`, `.log`, `.bak`, `.sql`, `.env`), ampliación de `Permissions-Policy` (`payment=()`, `usb=()`, sensores, `browsing-topics=()`) y eliminación de `<meta name="generator">`.
  - **Prevención de Cache Poisoning en Service Worker (`public/sw.js`):** Restringido el interceptor `fetch` exclusivamente a peticiones `GET` del mismo origen (`url.origin === self.location.origin`) y respuestas `networkResponse.type === 'basic'` clonadas de forma segura.
  - **Sanitización DOM y Validación de Entradas:** Reemplazado el único uso de `innerHTML` en `Layout.astro` por nodos SVG creados vía `document.createElementNS`; validados protocolos `https:` en `Hero.astro`, formato de email RFC en `Contact.astro`, rutas locales `/diplomas/` sin `..` en `Courses.astro`, límite `maxlength="64"` e historial acotado en la terminal CLI, atributos `target="_blank" rel="noopener noreferrer"` en enlaces externos de `Footer.astro`, acceso seguro con lista blanca a `localStorage` y `persist-credentials: false` en `sftp-deploy.yml`.
- **Sincronización de Versión, CSP y Pruebas (`src/components/Hero.astro`, `src/layouts/Layout.astro`, `public/sw.js`, `public/.htaccess`, `tests/sync.test.ts`)**:
  - Incrementada la versión del proyecto a **`v0.7.2`** en `package.json`, comando `version` de la consola CLI (`Hero.astro`), parámetros de caché Open Graph/Twitter (`?v=0.7.2`), Service Worker (`jatc-portfolio-v0.7.2`) y rotados los hashes SHA-256 en la política `Content-Security-Policy` de `.htaccess`.
  - Ampliada la cobertura de `tests/sync.test.ts` para verificar la sincronización de versiones de todas las herramientas en `README.md`, `context.md` y `ADR.md`.

---

## [0.7.1] - 2026-10-26

### 🛡️ Remediación de Seguridad en `robots.txt` y Actualización de Dependencias

- **Integración Nativa de `robots.txt` y Mitigación de Vulnerabilidad en Cadena de Suministro (`astro.config.mjs`, `package.json`)**:
  - Remediada la vulnerabilidad **High** en `zod < 4.6.6` ([`GHSA-mrhx-c7xc-m3w5`](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)) introducida transitivamente por el paquete desactualizado `astro-robots-txt@1.0.0` (`zod@3.25.76`).
  - Reemplazado `astro-robots-txt` por una integración nativa ligera en `astro.config.mjs` (hook `astro:build:done`) sin dependencias de terceros, preservando de forma idéntica la generación de `dist/robots.txt` y la lista de bloqueo de crawlers de IA.
- **Actualización de Plataforma y Herramientas (`package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`)**:
  - Actualizado el gestor de paquetes a **`pnpm@12.15.0`**.
  - Actualizado **Astro** a **`v7.4.2`**, `@astrojs/check` a **`v0.9.12`**, `@typescript-eslint/*` a **`v8.72.1`** y `prettier-plugin-astro` a **`v1.1.2`**.
  - Sincronizada la lista `minimumReleaseAgeExclude` en `pnpm-workspace.yaml` con las versiones activas auditadas.
- **Sincronización de Versión y CSP (`src/components/Hero.astro`, `src/layouts/Layout.astro`, `public/sw.js`, `public/.htaccess`)**:
  - Incrementada la versión del proyecto a **`v0.7.1`** en `package.json`, comando `version` de la consola CLI (`Hero.astro`), parámetros de caché Open Graph/Twitter (`?v=0.7.1`), Service Worker (`jatc-portfolio-v0.7.1`) y rotado el hash SHA-256 en la política `Content-Security-Policy` de `.htaccess`.

---

## [0.7.0] - 2026-10-19

### 🚀 Estandarización de Plataforma, Seguridad CSP Automatizada y Muestra de GitCard Studio

- **Actualización y Estandarización de Gestor de Paquetes y Dependencias (`package.json`, `pnpm-lock.yaml`)**:
  - Estandarizada la versión de `pnpm` a **`v12.14.0`** en `package.json` (`packageManager`), `pnpm-lock.yaml` y en toda la documentación técnica (`README.md`, `context.md`, `ADR.md`).
  - Actualizado el framework principal **Astro** a **`v7.4.1`** y `@astrojs/check` a **`v0.9.11`**.
  - Actualizadas las herramientas de calidad y pruebas: **Vitest** y `@vitest/coverage-v8` a **`v5.0.5`**, **ESLint** a **`v10.13.0`**, `@typescript-eslint/*` a **`v8.72.0`**, **Prettier** a **`v3.9.10`** y `prettier-plugin-astro` a **`v1.1.1`**.
  - Verificada la retención de **TypeScript `v6.0.3`** como última versión compatible con `@astrojs/check@0.9.11` (`^5.0.0 || ^6.0.0`) y `@typescript-eslint/parser@8.72.0` (`<6.1.0`).
- **Endurecimiento de Seguridad CSP y Cadena de Suministro (`public/.htaccess`, `pnpm-workspace.yaml`)**:
  - Rotado el hash SHA-256 del script compilado de `Hero.astro` en la directiva `script-src` de `Content-Security-Policy` y eliminados 4 hashes antiguos huérfanos para mantener únicamente los 13 hashes activos del build.
  - Depurada la lista `minimumReleaseAgeExclude` en `pnpm-workspace.yaml`, eliminando 27 entradas históricas obsoletas y conservando únicamente las versiones activas en el lockfile.
  - Incorporados los activos vectoriales **BIMI** (`public/bimi-logo.svg` y `public/bimi.svg`) para verificación visual de identidad de marca en clientes de correo.
- **Nueva Suite de Pruebas de Sincronización e Integridad (`tests/sync.test.ts`)**:
  - Implementadas pruebas automatizadas en Vitest que verifican la consistencia de la versión del proyecto (`v0.7.0`), la versión de `Astro` (`v7.4.1`) y la versión de `pnpm` (`v12.14.0`) a través de `package.json`, `Hero.astro` (comando `version` del CLI), `Layout.astro` (parámetros `?v=` en Open Graph y Twitter), `public/sw.js` (`CACHE_NAME`) y archivos de documentación.
  - Añadida validación criptográfica automatizada que comprueba que todos los `<script>` inline generados en `dist/` coincidan exactamente 1:1 con los hashes `sha256-...` autorizados en `public/.htaccess`.
- **Optimización de PWA y Pipeline CI/CD (`public/sw.js`, `.github/workflows/sftp-deploy.yml`, `.github/workflows/repo-metadata.yml`)**:
  - Actualizado el identificador de caché del Service Worker a `jatc-portfolio-v0.7.0` para invalidar cachés previas tras el despliegue.
  - Reemplazado `pnpm approve-builds` + `pnpm install` por `pnpm install --frozen-lockfile` en GitHub Actions para garantizar compilaciones deterministas y no interactivas.
  - Añadido el workflow `.github/workflows/repo-metadata.yml` para sincronizar automáticamente la descripción, el sitio web, los _topics_ (`keywords`) y los _GitHub Releases_ desde `package.json` y `CHANGELOG.md`.
- **Documentación y Muestra Interactiva de GitCard Studio (`README.md`, `context.md`, `CHANGELOG.md`)**:
  - Renovado `README.md` con el detalle completo de mejoras arquitectónicas, tabla de comandos e integración en vivo de tarjetas SVG dinámicas de **[GitCard Studio](https://gitcard-studio.creativecode.com.co/)** como muestra de uso.
  - Depuradas referencias obsoletas en `context.md` y estandarizada la documentación de márgenes de impresión PDF (`@page { size: portrait; margin: 2.5cm 2.4cm 2cm 2.4cm; }`).

---

## [0.6.0] - 2026-09-29

### 💼 Actualización de Perfil Profesional, Metadatos SEO y Seguridad en CLI

- **Actualización de Trayectoria y Perfil (`src/i18n/ui.ts`, `public/llm.txt`, `public/llms.txt`)**:
  - Actualizado el perfil profesional al rol de **Gerente de Desarrollo (Development Manager)** en **Banco Contactar** y sincronizados los textos bilingües (ES/EN), descripciones SEO y archivos de contexto para LLMs.
- **Seguridad DOM en Consola CLI (`src/components/Hero.astro`)**:
  - Reemplazado el uso de `innerHTML` por creación segura de nodos DOM (`createElement` / `createTextNode`) al renderizar comandos del usuario en la terminal interactiva, previniendo vectores de DOM XSS.
- **Sincronización de Versión (`package.json`, `src/layouts/Layout.astro`, `public/.htaccess`)**:
  - Actualizada la versión del proyecto a **`v0.6.0`**, rotados los parámetros de caché de imágenes Open Graph/Twitter (`?v=0.6.0`) y actualizados los hashes CSP en `.htaccess`.

---

## [0.5.0] - 2026-09-29

### 🧪 Pruebas de Contexto LLM, Estandarización de Plantillas y Linting

- **Validación de Archivos para LLMs (`tests/llm.test.ts`)**:
  - Añadida suite de pruebas unitarias para verificar la existencia, paridad exacta y contenido actualizado de `public/llm.txt` y `public/llms.txt`.
- **Refactorización de Componentes y Configuración (`src/components/*`, `eslint.config.mjs`, `.prettierrc.mjs`)**:
  - Estandarizado el formato de todos los componentes Astro con `prettier-plugin-astro` y reglas estrictas de ESLint Flat Config.
  - Sincronizados los hashes CSP en `public/.htaccess` y subida la versión a **`v0.5.0`**.

---

## [0.4.0] - 2026-08-31

### ♿ Accesibilidad WCAG 2.2, Autocompletado en CLI y Pruebas de i18n

- **Mejoras de Accesibilidad (WCAG 2.2 AA)**:
  - Añadido manejo del atributo `inert`, restauración automática de foco (`focus management`) al cerrar modales en `Courses.astro` y `Projects.astro`, y soporte de `inert` en el menú móvil de `Header.astro`.
  - Añadidos estados `aria-pressed` en los filtros interactivos de habilidades (`Skills.astro`).
- **Consola CLI y Pruebas Unitarias (`src/components/Hero.astro`, `tests/i18n.test.ts`)**:
  - Incorporado autocompletado de comandos mediante la tecla `Tab` en la terminal interactiva del Hero.
  - Removido el widget experimental `AiAssistant.astro` para simplificar la interfaz y reducir el peso del bundle.
  - Creada la suite `tests/i18n.test.ts` para asegurar paridad total de traducciones entre Español e Inglés.

---

## [0.3.0] - 2026-08-22

### 🍎 Apple Design System, Optimización de Impresión PDF y Dominio Canónico

- **Sistema de Diseño Apple (`src/styles/global.css`, `src/components/*`)**:
  - Implementados materiales translúcidos (`backdrop-filter: blur(20px) saturate(180%)`), tipografía óptica con tracking negativo, curvas de animación elásticas (`cubic-bezier(0.16, 1, 0.3, 1)`) y soporte para `prefers-reduced-motion` y `prefers-reduced-transparency`.
- **Impresión y Exportación a PDF Profesional**:
  - Configurados saltos de página por sección (`break-before: page`), márgenes `@page` dedicados y limpieza visual de sombras y degradados al imprimir.
- **Estandarización de URL Canónica**:
  - Unificado el dominio principal a `https://www.jatc.co` en toda la configuración, metadatos SEO, Sitemap y `robots.txt`.

---

## [0.2.0] - 2026-08-21

### 🖥️ Renovación Visual de Hero, Comando `version` en CLI y PWA Offline

- **Terminal CLI y Sección Hero (`src/components/Hero.astro`)**:
  - Añadido el comando `version` / `ver` a la consola interactiva del Hero y mejorada la presentación visual con métricas de impacto.
- **Soporte PWA, Filtros Cruzados y Cache-Busting (`public/sw.js`, `src/components/Skills.astro`, `src/layouts/Layout.astro`)**:
  - Incorporado Service Worker para soporte offline, filtrado cruzado interactivo entre habilidades, experiencia y proyectos, y parámetro `?v=` en imágenes de Open Graph y Twitter.

---

## [0.1.0] - 2026-08-19

### 🎉 Lanzamiento Inicial del Portafolio en Astro v7

- **Arquitectura Base Estática Bilingüe (`src/pages/`, `src/i18n/`, `src/layouts/Layout.astro`)**:
  - Construcción del portafolio personal en Astro v7 con TypeScript, soporte nativo para Español (`/`) e Inglés (`/en/`), modo Claro/Oscuro sin parpadeo (Zero-FOUC) y diseño 100% responsivo.
- **Secciones Modulares y Rendimiento**:
  - Implementación de componentes `Header`, `Hero`, `About`, `Experience`, `Projects`, `Education`, `Courses`, `Skills`, `Contact`, `ScrollToTop` y `Footer`.
  - Pre-compresión Gzip y Brotli, fuentes auto-hospedadas (`Inter` y `Space Grotesk`), cabeceras de seguridad CSP/HSTS en `.htaccess`, bloqueo de scrapers de IA en `robots.txt`, Git Hooks con Husky y despliegue continuo por SFTP con GitHub Actions.
