# Plantilla Maestra Web + Hub de Demos (`presenciacorporativa.com.mx/demos/`)

Motor estático en **Astro 5 + Tailwind CSS v4 + TypeScript** impulsado por configuración JSON (`SiteConfig`) para:
1. Publicar la galería de muestras vivas en **`https://presenciacorporativa.com.mx/demos/`** directamente desde **GitHub Pages** (`/docs/demos`).
2. Generar en minutos sitios reales de **Plan 1 (`landing`)** o **Plan 2/3 (`multipage`)** sin barra comercial de demo, listos para publicarse en **GitHub Pages + Porkbun**.

---

## 1. Presets Estéticos Disponibles

| Preset (`theme.preset`) | Giro recomendado | Identidad visual |
| :--- | :--- | :--- |
| `editorial` | Despachos contables, jurídicos, consultoría patrimonial | Papel marfil `#F7F5F0`, tipografía `Newsreader`, filetes finos `1px` |
| `clinico` | Clínicas dentales, médicos especialistas, bienestar | Blanco alabastro `#FAFBF9`, `Lora`, tarjetas suaves aireadas |
| `ejecutivo` | Arquitectura, ingeniería, B2B técnico y corporativo | Hero oscuro `#0B1120` con retícula técnica, familia `IBM Plex` |

---

## 2. Comandos Locales

```bash
cd plantilla-web
npm install
npm run dev            # Servidor local en http://localhost:4321
npm run check          # Validación de tipos TypeScript / Astro
npm run build          # Compila Hub en ./dist (base /)
npm run build:gh-pages # Compila Hub y demos directo en ../docs/demos/ (base /demos)
```

---

## 3. Despliegue en GitHub Pages + Porkbun (Arquitectura Actual)

Este repositorio sirve la página principal y el hub de muestras desde la carpeta `/docs` de la rama `main` en **GitHub Pages**, con DNS administrado en **Porkbun**:

1. Tras cualquier cambio en `plantilla-web/`, ejecuta:
   ```bash
   cd plantilla-web
   npm run build:gh-pages
   ```
2. Sube los cambios a `main` (`git add docs/ plantilla-web/ && git commit ... && git push origin main`).
3. GitHub Pages publicará automáticamente en ~1 minuto:
   - `https://presenciacorporativa.com.mx/demos/`
   - `https://presenciacorporativa.com.mx/demos/despacho-altamirano/`
   - `https://presenciacorporativa.com.mx/demos/clinica-lumina/`
   - `https://presenciacorporativa.com.mx/demos/estudio-kora/`

### Opción en Porkbun para usar también `demo.presenciacorporativa.com.mx`
Si deseas que el subdominio corto `demo.presenciacorporativa.com.mx` redirija automáticamente a la galería publicada en GitHub Pages:
1. En **Porkbun → Domain Management → `presenciacorporativa.com.mx` → URL Forwarding**, agrega:
   - **Subdomain:** `demo`
   - **Location:** `https://presenciacorporativa.com.mx/demos/`
   - **Type:** `301 Permanent` (con **Include Path** activado si deseas reenviar rutas como `/despacho-altamirano/`).

---

## 4. Cómo Crear una Demo Personalizada para un Prospecto (< 10 min)

1. Duplica uno de los archivos en `src/data/demos/` (por ejemplo `despacho-altamirano.json`).
2. Ajusta `slug`, `brand`, `contact`, `theme.preset`, `theme.colors`, `servicesSection` y `demo`.
3. Regístralo en `src/data/demos/index.ts`.
4. Ejecuta `npm run build:gh-pages` y haz `git push origin main`: quedará publicado en `https://presenciacorporativa.com.mx/demos/<slug>/`.

---

## 5. Cómo Compilar un Sitio Real de Cliente (Modo Producción)

En modo cliente, el sitio se compila directo en la raíz `/`, **desactiva automáticamente la barra y modal de demo**, y respeta `siteMode` (`"multipage"` para Plan 2/3 o `"landing"` para Plan 1):

```bash
BUILD_TARGET=client \
CLIENT_SLUG=despacho-altamirano \
SITE_URL=https://suempresa.com.mx \
SITE_BASE=/ \
OUT_DIR=./docs \
npm run build
```

Luego en el repositorio del cliente activas **GitHub Pages (`main` → `/docs`)** y conectas su dominio en **Porkbun** (4 registros `A` de GitHub Pages + `CNAME` `www` + `CNAME` en `/docs`).
