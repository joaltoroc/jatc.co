# Contexto del Proyecto: JATC Portafolio

Este documento describe la estructura y configuración del portafolio web personal de John Alexander Toro Cortés.

## 🛠 Stack Tecnológico

- **Framework:** [Astro](https://astro.build/) (v7.4.14)
- **Estilos:** CSS nativo (`src/styles/global.css`) con soporte para temas (escala de tokens semántica integrada), procesado con **LightningCSS**.
- **Tipografías:** Google Fonts (Space Grotesk para títulos y Inter para cuerpo) auto-albergadas con precarga y fallback optimizado.
- **Gestor de Paquetes:** `pnpm` (v12.28.0)
- **Lenguaje Principal:** TypeScript (v6.0.3) / HTML semántico / Astro
- **Internacionalización (i18n):** Soporte bilingüe (ES/EN) con enrutamiento basado en carpetas.
- **Node.js:** Versión `>=24.0.0`

## 📁 Estructura del Proyecto

El proyecto se basa en una arquitectura de componentes modulares y estáticos:

```text
/
├── .github/
│   └── workflows/
│       ├── repo-metadata.yml  # Sincronización automática de About, Topics y Releases en GitHub
│       └── sftp-deploy.yml    # Pipeline de despliegue continuo mediante SFTP
├── .husky/                    # Automatización de Git Hooks (pre-commit y pre-push)
├── public/                # Recursos estáticos (imágenes, iconos, favicon, bimi-logo.svg, etc.)
├── src/                   # Código fuente
│   ├── components/        # Componentes modulares de la UI:
│   │   ├── Header.astro     # Navegación principal e idioma
│   │   ├── ThemeToggle.astro # Selector de tema Light/Dark
│   │   ├── Hero.astro       # Sección de inicio (LCP optimizado)
│   │   ├── About.astro      # Perfil profesional
│   │   ├── Experience.astro # Trayectoria laboral bilingüe
│   │   ├── Projects.astro   # Proyectos destacados (GitHub Helpers)
│   │   ├── Education.astro  # Formación académica
│   │   ├── Courses.astro    # Certificaciones y cursos
│   │   ├── Skills.astro     # Stack tecnológico y habilidades
│   │   ├── Contact.astro    # Formulario e información de contacto
│   │   ├── ScrollToTop.astro # Botones flotantes de navegación e impresión
│   │   └── Footer.astro     # Pie de página
│   ├── i18n/              # Configuración y diccionarios de idiomas (ui.ts, utils.ts)
│   ├── layouts/           # Plantilla base (Layout.astro con SEO y Meta avanzados)
│   ├── pages/             # Rutas (index.astro, 404.astro y carpeta en/)
│   └── styles/            # Reglas globales de CSS y variables de tema
├── ADR.md                 # Registro de Decisiones de Arquitectura (Architecture Decision Record)
├── CHANGELOG.md           # Historial detallado de versiones y cambios del proyecto
├── astro.config.mjs       # Configuración del framework (format: 'directory')
├── LICENSE                # Términos de uso y copia restrictiva
├── package.json           # Dependencias y scripts
├── tsconfig.json          # Configuración de TypeScript
├── vitest.config.ts       # Configuración de Vitest para pruebas unitarias
└── tests/                 # Suite de pruebas unitarias
```

## 💡 Estado Actual y Características

El proyecto es un portafolio de alto rendimiento, optimizado para SEO y experiencia de usuario:

- **Tema Dual:** Soporte para modo Claro (por defecto) y Oscuro, con persistencia en `localStorage` y prevención de parpadeo (flash) mediante script crítico en el `<head>`.
- **Bilingüe:** Soporte completo para Español e Inglés mediante un sistema i18n ligero.
- **Performance:**
  - Formato de build `directory` para URLs limpias.
  - Compresión Gzip y Brotli pre-generada en el build de Vite y servida directamente desde Apache (`mod_rewrite` + `AddEncoding br`/`gzip` + `Vary: Accept-Encoding`).
  - Configuración de cabeceras de caché de 1 año (`max-age=31536000, immutable`) en `.htaccess` para activos versionados, con revalidación obligatoria (`no-cache, must-revalidate`) para `sw.js` y `site.webmanifest`.
  - Pre-carga (preload) con alta prioridad (`fetchpriority="high"`) de las fuentes críticas (`Inter` y `Space Grotesk`, subsets `latin` + `latin-ext` únicamente) y de la imagen LCP sincronizada vía `getImage()` con el `.webp` 400×400 renderizado por `Hero.astro`, más conversión de diplomas a `.webp` optimizado.
  - Eliminación de recálculos de diseño forzados (Forced Reflows) en la consola CLI terminal (`Hero.astro`) y manejadores de scroll (`ScrollToTop.astro`) mediante sincronización de frames con `requestAnimationFrame()`.
  - Compilación y optimización de scripts de cliente: Todos los scripts interactivos se compilan, minifican y empaquetan a través del pipeline nativo de Astro/Vite en lugar de servirse in-line, reduciendo el tamaño del HTML y optimizando la firma de seguridad (CSP).
  - Optimización de animaciones móviles: Animación del cursor de la terminal optimizada mediante propiedades compuestas por GPU (opacidad) para evitar parpadeos de color no optimizados y reducir el bloqueo de hilos principales (PageSpeed).
- **Accesibilidad y UX (Apple Design System):**
  - Sistema de diseño guiado por los principios de **Apple Design** (_Designing Fluid Interfaces_): tipografía óptica con tracking negativo (`letter-spacing: -0.025em`) y balanceo tipográfico (`text-wrap: balance` / `text-wrap: pretty`), materiales translúcidos (`backdrop-filter: blur(20px) saturate(180%)`), radios concéntricos, respuesta táctil reactiva al presionar (`:active { transform: scale(0.96) / scale(0.97); }`), transiciones explícitas por propiedad (sin `transition: all`), cross-fade de iconos (`opacity + scale + blur`) y asimetría temporal en apertura/cierre de modales (`cubic-bezier(0.22, 1, 0.36, 1)`).
  - Soporte selectivo para accesibilidad de sistema: adaptación a `@media (prefers-reduced-motion)` (eliminando movimiento espacial pero conservando feedback de opacidad/color) y `@media (prefers-reduced-transparency)`.
  - Exportación en PDF profesional por secciones independientes: reglas explícitas de salto de página (`break-before: page; page-break-before: always;`) para cada una de las 8 secciones principales con márgenes de caja `@page { size: portrait; margin: 2.5cm 2.4cm 2cm 2.4cm; }`, espaciado superior holgado en páginas subsecuentes y elementos (`padding-top: 4.5rem`, `margin-top: 0.75rem`), márgenes laterales simétricos en contenedor (`padding: 0 1.75rem`), eliminación de máscaras/sombras/resplandores en imágenes para renderizado limpio en motores de impresión móvil, y ocultamiento automático de controles interactivos (modales y botones flotantes).
  - Enlace accesible "Skip to main content" apuntando a `<main id="main-content">` (WCAG 2.4.1), sincronización de `aria-current="location"` en navegación desktop/móvil y atrapado de foco (_focus trap_) en los modales de proyectos y diplomas.
  - Sincronización activa de links en el menú de navegación (Header) según la sección de la página visible durante el scroll, con controles flotantes de "Scroll to Top" e impresión rápida de página (optimizados por posicionamiento absoluto y transiciones mediante variables CSS nativas, ocultándose durante la impresión).
  - Consola CLI interactiva en la sección Hero con soporte para comandos de teclado (`help`, `whoami`, `skills`, `experience`, `projects`, `contact`, `cv`, `theme`, `version`, `matrix`, `clear`, `sudo`) y navegación por historial (flechas Arriba/Abajo).
  - Filtro dinámico cruzado por tecnologías con coincidencia por palabras clave semánticas, contador de resultados y botón de limpieza en [Skills.astro](./src/components/Skills.astro) que resalta las tarjetas correspondientes en Experiencia y Proyectos.
  - Modal interactivo de detalles de arquitectura de proyectos con puntos clave bilingües por proyecto en [Projects.astro](./src/components/Projects.astro).
  - Service Worker PWA (`public/sw.js`) con soporte de caché offline, precarga de recursos y manifiesto web completo (`public/site.webmanifest`).
  - Modal interactivo de visualización de diplomas en [Courses.astro](./src/components/Courses.astro) con paginación lateral, indicador de carga (`#modal-loader` con `aria-busy`) y precarga silenciosa de diplomas adyacentes, panel de información (título, emisor, fecha e insignia digital verificable `badgeUrl`), ocultamiento automático de certificaciones vencidas (`expiresAt` evaluado en build SSG y cliente mediante `src/utils/courses.ts`), navegación mediante teclado (flechas Izquierda/Derecha y tecla Escape para cerrar) y sincronización ARIA dinámica (`aria-label`) del título del encabezado.
  - Visualización directa y copiado al portapapeles rápido para datos clave de contacto (Email, LinkedIn y GitHub) con feedback mediante tooltips en [Contact.astro](./src/components/Contact.astro).
  - Pre-carga (preload) optimizada de imagen LCP de avatar de perfil (`.webp` en alta resolución 800x800) y orden de carga estructurado (`loading="lazy"` / `"eager"`) según la visibilidad en el fold del viewport para conseguir 0 advertencias de auditorías de rendimiento.
  - Uso de `lightningcss` para minificación eficiente.
- **SEO Avanzado:** Metadatos bilingües consolidados, Open Graph, Twitter Cards, gráfico JSON-LD ampliado (`Person`, `WebSite`) y etiquetas `hreflang` para indexación internacional.
- **Seguridad de Agentes (robots.txt):** Restricción explícita en `robots.txt` a más de 20 crawlers de IA/LLMs (e.g., `GPTBot`, `ClaudeBot`, `CCBot`) para evitar entrenamiento sin consentimiento.
- **Seguridad y CSP (.htaccess):** Directiva estricta de Content Security Policy (CSP) con protección anti-clickjacking (`frame-ancestors 'none'`, `manifest-src 'self'`, `worker-src 'self'`) configurada mediante `Header always set` en `.htaccess` para máxima protección en todas las respuestas HTTP, más página 404 dedicada (`ErrorDocument 404 /404.html` con `noindex, nofollow`). Inclusión de cabeceras HSTS (`Strict-Transport-Security`), COOP (`Cross-Origin-Opener-Policy`), CORP (`Cross-Origin-Resource-Policy`), `X-XSS-Protection: 0`, `X-Permitted-Cross-Domain-Policies: none`, `Permissions-Policy` extendida y supresión de fingerprinting (`ServerSignature Off`, `Header always unset X-Powered-By` y eliminación de `<meta name="generator">`). Sanitización DOM en el cliente (cero `innerHTML`, validación de esquemas `https:`, rutas `/diplomas/` y formato de correo), aislamiento `same-origin` en el Service Worker (`public/sw.js`), `persist-credentials: false` y acción SFTP fijada por commit SHA en CI/CD con ejecución de `pnpm test` tras `pnpm build` para garantizar la verificación de hashes CSP. Uso de `overrides` en `pnpm-workspace.yaml` para neutralizar vulnerabilidades DoS en dependencias transitivas (`brace-expansion`) y migración a `eslint-plugin-jsx-a11y-x` con soporte nativo para ESLint v10. Bloqueo de versión de TypeScript en la v6.x debido a incompatibilidades de API de TS 7.0+ con `typescript-eslint` (v8) y la suite de verificación de Astro. Actualizadas dependencias de pruebas (`vitest` y `@vitest/coverage-v8`) a v5.1.2.
- **Accesibilidad y WCAG 2.2:** Cumplimiento avanzado con HTML5 semántico, etiquetas ARIA bilingües, ocultamiento de iconos decorativos mediante `aria-hidden="true"`, internacionalización completa de controles modales y restauración automática de foco (`focus management`) al cerrar ventanas modales.

## 📜 Scripts Disponibles

- `pnpm dev`: Inicia el servidor de desarrollo local.
- `pnpm build`: Compila la aplicación para producción en la carpeta `./dist/`.
- `pnpm preview`: Previsualiza la versión compilada localmente.
- `pnpm check`: Valida la integridad de los archivos Astro y tipos de TypeScript.
