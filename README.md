# Presencia Corporativa (`presenciacorporativa.com.mx`)

Infraestructura y formalización digital B2B llave en mano en 72 horas: dominio propio, correos corporativos que llegan a bandeja principal, sitio web profesional, ficha verificada en Google Maps y WhatsApp Business.

---

## Contenido del repositorio

- **`docs/`** — Landing page estática lista para publicarse en **GitHub Pages** (`index.html`, `styles.css`, `app.js`, `.nojekyll`, `assets/` y [README_GITHUB_PAGES.md](docs/README_GITHUB_PAGES.md)).
- **`social_assets/`** — Kit gráfico completo para **WhatsApp Business**, redes sociales, Open Graph, logotipos vectoriales SVG y [guia_whatsapp_business_y_redes.md](social_assets/guia_whatsapp_business_y_redes.md).
- **`brand/`** — Manual de identidad visual oficial ([identidad_visual_oficial.md](brand/identidad_visual_oficial.md)) y comparador interactivo ([identidad_visual_preview.html](brand/identidad_visual_preview.html)).
- **Documentación comercial y técnica:**
  - [plan_msp_formalizacion_digital_b2b.md](plan_msp_formalizacion_digital_b2b.md)
  - [catalogo_productos_presencia_corporativa.md](catalogo_productos_presencia_corporativa.md)
  - [guia_correos_dominios_google_workspace_msp.md](guia_correos_dominios_google_workspace_msp.md)

---

## Activación manual en GitHub Pages

1. Antes de publicar (o tras subir el repo), actualiza tu número real de WhatsApp en [`docs/app.js`](docs/app.js) dentro de `SITE_CONFIG.whatsappNumber`.
2. En GitHub, abre **Settings → Pages** dentro de este repositorio.
3. En **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` · **Folder:** `/docs`
4. Haz clic en **Save**. Tu sitio quedará publicado en unos segundos (consulta [docs/README_GITHUB_PAGES.md](docs/README_GITHUB_PAGES.md) para conectar el dominio propio `presenciacorporativa.com.mx`).
