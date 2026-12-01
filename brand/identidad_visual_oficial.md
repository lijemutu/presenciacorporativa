# Identidad Visual Oficial — Presencia Corporativa

**Marca comercial:** **Presencia Corporativa**  
**Dominio oficial:** `presenciacorporativa.com.mx`  
**Dirección aprobada:** **Propuesta A — Ejecutiva B2B** (*Obsidiana & Azul Eléctrico + Sistema Tipográfico IBM Plex*)  
**Documentos relacionados:** [plan_msp_formalizacion_digital_b2b.md](file:///home/erloto/source/repos/msp/plan_msp_formalizacion_digital_b2b.md) | [catalogo_productos_presencia_corporativa.md](file:///home/erloto/source/repos/msp/catalogo_productos_presencia_corporativa.md) | [identidad_visual_preview.html](file:///home/erloto/source/repos/msp/brand/identidad_visual_preview.html)

---

## 1. Personalidad y Posicionamiento Visual

* **Tono de marca:** Ejecutivo, técnico-corporativo y sobrio. Proyecta solidez empresarial e infraestructura formal ante directores de PyMEs, departamentos de compras y clientes B2B de alto ticket, evitando tanto el look "informal/startup" como la rigidez notarial excesiva.
* **Aplicación dual:**
  * **Modo Oscuro (Obsidiana):** Videos promocionales en Remotion, sección hero de `presenciacorporativa.com.mx`, demos y piezas sociales.
  * **Modo Claro (Blanco Editorial):** Firmas HTML corporativas, cotizaciones, contratos, fichas de entrega y Dossier PDF.

---

## 2. Paleta Oficial de Colores

### A. Modo Oscuro (Video Remotion, Hero Web y Redes)
| Token | Código HEX | Uso Principal |
| :--- | :--- | :--- |
| `bg.obsidian` | `#0B1120` | Fondo principal de escenas, web oscura y marca |
| `surface.card` | `#111827` | Tarjetas *glassmorphism* y módulos UI |
| `border.subtle` | `#1E293B` | Bordes finos de tarjetas, grillas y divisores |
| `brand.primary` | `#2563EB` | Azul eléctrico principal (botones, bordes activos, escudo) |
| `brand.accent` | `#38BDF8` | Acento cian luminoso (subtítulos técnicos, dominios, brillos) |
| `status.verified` | `#10B981` | Badges de verificación (`SPF ✓`, `DKIM ✓`, `DMARC ✓`, Maps) |
| `status.alert` | `#EF4444` | Exclusivo para estados "Antes" / dolor (`@gmail.com`, Spam) |
| `text.primary` | `#F8FAFC` | Titulares y texto de alto contraste sobre oscuro |
| `text.muted` | `#94A3B8` | Textos secundarios, etiquetas y metadatos |

### B. Modo Claro (Firmas HTML, Contratos, Cotizaciones y Dossier PDF)
| Token | Código HEX | Uso Principal |
| :--- | :--- | :--- |
| `light.bg` | `#F8FAFC` | Fondo editorial limpio de documentos |
| `light.surface` | `#FFFFFF` | Tarjetas, tablas y área de firma HTML |
| `light.border` | `#E2E8F0` | Líneas divisorias sutiles |
| `light.text` | `#0F172A` | Títulos y texto principal en documentos |
| `light.muted` | `#475569` | Datos de contacto y notas al pie |
| `light.primary` | `#2563EB` | Acentos de marca y enlaces |
| `light.verified` | `#059669` | Sellos y estados aprobados sobre fondo claro |

---

## 3. Sistema Tipográfico Oficial (100% Familia IBM Plex)

Se adopta la familia completa **IBM Plex** por su coherencia geométrica entre serif, sans y monospace, equilibrando formalidad ejecutiva con precisión tecnológica:

| Rol | Tipografía Oficial | Pesos | Uso |
| :--- | :--- | :--- | :--- |
| **Wordmark y Titulares** | `IBM Plex Serif` | `600 SemiBold`, `700 Bold` | Nombre de marca, ganchos en video, títulos de portada y dossier |
| **UI, Subtítulos y Cuerpo** | `IBM Plex Sans` | `400`, `500`, `600`, `700` | Tarjetas de interfaz, descripciones web, párrafos y contratos |
| **Técnico / Monoespaciado** | `IBM Plex Mono` | `500`, `600`, `700` | Correos (`@empresa.com.mx`), registros DNS, contadores (`72:00 HRS`) |
| **Fallback Firmas HTML** | `Georgia, 'Times New Roman', serif` + `Arial, sans-serif` | `400`, `700` | Garantiza renderizado fiel en Outlook, Gmail y Zoho Mail |

---

## 4. Isotipo Oficial (Escudo PC)

* **Construcción:** Contenedor cuadrado redondeado (`#111827` con borde `#2563EB` sobre oscuro; `#0B1120` sólido sobre claro), escudo central delineado en `#38BDF8` y marca interna de verificación (`check`) en `#10B981`.
* **Lockup horizontal:** Isotipo a la izquierda + `PRESENCIA` (`#F8FAFC` / `#0F172A`, peso `700`) arriba y `CORPORATIVA` (`#38BDF8` / `#2563EB`, peso `600`, *tracking* `0.07em`) abajo en `IBM Plex Serif`.
* **Área de respeto:** Mínimo el 25% de la altura del isotipo alrededor en todas direcciones.

---

## 5. Estándar Audiovisual para Videos Promocionales (Remotion)

* **Formato principal (Reels / WhatsApp / TikTok):** `1080 × 1920 px` (`9:16`), `30 fps`, `H.264` (`yuv420p`), duración estándar `45 segundos` (`1350 frames`) para permitir lectura cómoda y pausada en móvil.
* **Sistema de superficies (Editorial, sin halos neón ni cuadrículas cliché):** Alternancia intencional por acto mediante cortinas limpias (`clip-path`) entre negro tinta mate (`#090C12`), blanco editorial (`#F4F6FA`) y azul noche profundo (`#0B1730`), con textura sutil de grano cinematográfico al ~3% y filetes arquitectónicos `1px`.
* **Ritmo de edición y tipografía:** Curva editorial `cubic-bezier(0.16, 1, 0.3, 1)` con `2.5–3.5s` de lectura estable por escena, iconos SVG vectoriales de trazo uniforme (sin emojis) y mockups realistas (cliente de correo en papel claro, ledger DNS, navegador y ficha Google Maps).
* **Diseño sonoro (sin voz en off en v1):** Base musical electrónica corporativa minimalista con pulso bajo (`116 BPM`) que arranca contenida en la fase de dolor (`0:00–0:13.5`) y despega en la cortina de solución (`0:13.5–0:45.0`), acompañada de efectos discretos y sincronizados.
* **Proyecto fuente:** `/home/erloto/source/repos/msp/video/`
