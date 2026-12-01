# Despliegue en GitHub Pages — Presencia Corporativa

La carpeta `/docs` contiene la landing page estática lista para publicarse sin pasos de compilación (`index.html`, `styles.css`, `app.js`, `.nojekyll` y `assets/`).

---

## Paso 1: Configurar tu número de WhatsApp antes de publicar

Abre [app.js](file:///home/erloto/source/repos/msp/docs/app.js) y actualiza la propiedad `whatsappNumber` dentro de `SITE_CONFIG`:

```js
const SITE_CONFIG = {
  whatsappNumber: "5217220000000", // Código de país + 1 + 10 dígitos (sin +, espacios ni guiones)
  email: "hola@presenciacorporativa.com.mx",
  domain: "presenciacorporativa.com.mx",
  showPrices: false, // Cambia a true para mostrar precios MXN/año en las tarjetas de paquetes
  ...
};
```

> Todos los botones de CTA y el formulario de muestra gratuita leen esta configuración automáticamente.

---

## Paso 2: Activar GitHub Pages en tu repositorio

1. Sube el proyecto a un repositorio en GitHub (por ejemplo `presencia-corporativa`) en la rama `main`.
2. Entra a **Settings → Pages** dentro de tu repositorio.
3. En **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` · **Folder:** `/docs`
4. Haz clic en **Save**. En ~1 minuto tu sitio quedará en línea en `https://<tu-usuario>.github.io/<tu-repo>/`.

---

## Paso 3: Conectar el dominio propio `presenciacorporativa.com.mx` (Cloudflare)

Cuando quieras enlazar el dominio oficial:

1. En **Cloudflare → DNS**, crea los 4 registros `A` en `@` (en modo **DNS Only / nube gris** mientras GitHub emite el certificado SSL):
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
2. Crea un registro `CNAME` para `www` apuntando a `<tu-usuario>.github.io`.
3. En **GitHub → Settings → Pages → Custom domain**, escribe `presenciacorporativa.com.mx` y guarda (esto creará automáticamente el archivo `docs/CNAME`).
4. Activa **Enforce HTTPS** en GitHub Pages una vez emitido el certificado.
