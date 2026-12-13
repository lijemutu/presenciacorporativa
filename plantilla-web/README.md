# Plantilla Maestra Web + Hub de Demos (`demo.presenciacorporativa.com.mx`)

Motor estático en **Astro 5 + Tailwind CSS v4 + TypeScript** impulsado por configuración JSON (`SiteConfig`) para:
1. Publicar la galería de muestras vivas en **`demo.presenciacorporativa.com.mx`**.
2. Generar en minutos sitios reales de **Plan 1 (`landing`)** o **Plan 2/3 (`multipage`)** sin barra comercial de demo.

---

## 1. Presets Estéticos Disponibles

| Preset (`theme.preset`) | Giro recomendado | Identidad visual |
| :--- | :--- | :--- |
| `editorial` | Despachos contables, jurídicos, consultoría patrimonial | Papel marfil `#F7F5F0`, tipografía `Newsreader`, filetes finos `1px` |
| `clinico` | Clínicas dentales, médicos especialistas, bienestar | Blanco alabastro `#FAFBF9`, `Instrument Serif`, tarjetas suaves aireadas |
| `ejecutivo` | Arquitectura, ingeniería, B2B técnico y corporativo | Hero oscuro `#0B1120` con retícula técnica, familia `IBM Plex` |

---

## 2. Comandos Locales

```bash
cd plantilla-web
npm install
npm run dev        # Servidor local en http://localhost:4321
npm run check      # Validación de tipos TypeScript / Astro
npm run build      # Compila Hub de Demos en ./dist
```

---

## 3. Despliegue de `demo.presenciacorporativa.com.mx` en Cloudflare Pages

1. Conecta este repositorio en **Cloudflare Workers & Pages → Create → Pages**.
2. Configuración de compilación:
   - **Root directory:** `plantilla-web`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. En **Custom Domains**, agrega `demo.presenciacorporativa.com.mx` (Cloudflare o Porkbun CNAME hacia el subdominio `.pages.dev`).

---

## 4. Cómo Crear una Demo Personalizada para un Prospecto (< 10 min)

1. Duplica uno de los archivos en `src/data/demos/` (por ejemplo `despacho-altamirano.json`).
2. Ajusta `slug`, `brand`, `contact`, `theme.preset`, `theme.colors`, `servicesSection` y `demo`.
3. Regístralo en `src/data/demos/index.ts`.
4. Al hacer `git push`, quedará publicado automáticamente en `https://demo.presenciacorporativa.com.mx/<slug>/`.

---

## 5. Cómo Compilar un Sitio Real de Cliente (Modo Producción)

En modo cliente, el sitio se compila directo en la raíz `/`, **desactiva automáticamente la barra y modal de demo**, y respeta `siteMode` (`"multipage"` para Plan 2/3 o `"landing"` para Plan 1):

```bash
BUILD_TARGET=client \
CLIENT_SLUG=despacho-altamirano \
SITE_URL=https://altamiranofiscal.com.mx \
npm run build
```

En Cloudflare Pages para el repositorio/proyecto de un cliente, basta con definir las variables de entorno `BUILD_TARGET=client`, `CLIENT_SLUG=<slug>` y `SITE_URL=https://<suempresa>.com.mx`.
