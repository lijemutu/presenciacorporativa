# Plan de Negocio: MSP 100% Cloud de Formalización y Credibilidad Digital B2B

**Marca comercial y dominio:** **Presencia Corporativa** (`presenciacorporativa.com.mx` — `hola@presenciacorporativa.com.mx`)  
**Enfoque geográfico inicial:** Valle de Toluca (Toluca, Metepec, Lerma y San Mateo Atenco) — 100% remoto y asíncrono.  
**Cliente objetivo:** PyMEs B2B (proveedores industriales, contratistas, transportistas, talleres/fabricantes mayoristas) y Profesionistas de Alto Ticket (clínicas médicas/dentales, despachos contables/jurídicos, arquitectos, inmobiliarias) que hoy pierden contratos o confianza al cotizar con `@gmail.com` o `@hotmail.com`.  
**Perfil operativo:** Diseñado para ti como **Ingeniero en Software** con empleo híbrido (3 días en oficina / 2 días Home Office), dedicando **6 a 8 horas/semana** sin visitas presenciales ni soporte físico a equipos.

---

## 1. Resumen del Modelo ("Formalización Empresarial en 72 Horas")

Los dueños de negocios tradicionales rechazan comprar "software a medida", pero **sí pagan de inmediato por verse formales para ganar contratos más grandes**. Tu propuesta no vende "tecnología": vende **credibilidad inmediata en 72 horas**:

* **Dolor que resuelves:** Ninguna empresa seria o cliente corporativo de Lerma/Toluca aprueba una orden de compra ni da un anticipo alto a un proveedor que manda cotizaciones desde `constructora.lopez2015@gmail.com` o que no aparece verificado en Google.
* **Operación 100% Cloud y Remota:** Sin impresoras, sin cableado y sin visitas de emergencia entre semana mientras estás en oficina. Todo (altas de correo, cambios DNS, ajustes web, firmas HTML) se administra desde tu laptop en minutos.
* **Cobro Anual Único por Adelantado:** Paquetes anuales de **$6,500 a $12,500 MXN** pagados en una sola exhibición (50% anticipo / 50% contra entrega en 72 hrs), eliminando por completo la cobranza mensual a clientes morosos.

---

## 2. Arquitectura Técnica (Cero Servidores y Cero Bloqueos de Spam)

Tu ventaja técnica como ingeniero es montar una infraestructura **serverless y de costo fijo casi nulo**, sin administrar servidores VPS de correo ni sufrir hackeos de WordPress:

| Capa del Servicio | Tecnología Elegida | Costo para Ti | Ventaja Operativa |
| :--- | :--- | :--- | :--- |
| **Dominio y DNS** | Dominio `.com.mx` / `.com` + DNS/WAF en **Cloudflare** | ~$350 MXN/año por cliente | SSL automático, DNS instantáneos y protección DDoS gratuita |
| **Correo Corporativo** | **Zoho Mail Lite / Workplace** (o **Google Workspace / Microsoft 365** en planes superiores) | ~$210–$260 MXN/año por buzón (Zoho) | Reputación de IPs impecable; configuración perfecta de **SPF, DKIM y DMARC** para llegar siempre a Bandeja de Entrada |
| **Web Corporativa** | Sitios estáticos en **Astro / Next.js** desplegados en **Cloudflare Pages / Vercel** | **$0 MXN/mes** | Carga en milisegundos, cero bases de datos vulnerables, cero plugins que actualizar |
| **Identidad y Presencia** | Firmas HTML corporativas + Catálogo PDF descargable + **Google Business Profile (Maps)** verificado + WhatsApp Business vinculado | $0 MXN (plantillas reutilizables) | Alto valor percibido para el cliente en menos de 4 horas de trabajo tuyo |

---

## 3. Paquetes Comerciales de Pago Anual Único

| Paquete | Qué Incluye | Precio al Cliente (Pago Anual) | Costo Directo Estimado (Año) | **Utilidad Limpia por Cliente** |
| :--- | :--- | :---: | :---: | :---: |
| **Plan 1: "Credibilidad Esencial"** | Dominio `.com.mx` + **5 correos corporativos** + Firmas HTML profesionales + Landing Page corporativa rápida + Ficha Google Maps verificada | **$6,500 MXN/año** | ~$1,400 MXN | **$5,100 MXN** |
| **Plan 2: "Empresa Formal B2B" (Estrella)** | Dominio `.com.mx` + **10 correos corporativos** + Sitio web multipágina (Inicio, Servicios, Clientes, Contacto) + Catálogo/Dossier PDF descargable + Póliza anual de altas/bajas de personal y resguardo de cuentas | **$9,500 MXN/año** | ~$2,550 MXN | **$6,950 MXN** |
| **Plan 3: "Suite Corporativa Plus"** | Hasta **15 cuentas** (Zoho Workplace incluido, o migración/gestión sobre **Google Workspace / M365** cotizando licencias oficiales aparte) + Portal corporativo completo + Respaldo en nube de documentos clave + Prioridad en cambios | **$12,500 MXN/año** *(base)* | ~$3,800 MXN *(con Zoho)* | **~$8,700 MXN** *(base)* |

*Nota de retención:* Al cumplirse el mes 12, el cliente tiene toda su operación (facturación, cotizaciones, WhatsApp, tarjetas de presentación y Google Maps) atada a su dominio y correos; por ello, la tasa de renovación anual suele superar el **85%–90%** prácticamente sin esfuerzo comercial.

---

## 4. Motor de Ventas Automatizado ("Lead Finder + Demo Pre-armada")

Para no chocar con negocios cerrados ni vender "humo" en frío, automatizas la prospección en un fin de semana usando tu perfil de software:

### Pipeline Técnico de Prospección
1. **Scraper / Lead Finder local:** Script en Python/Node usando Google Places API / directorios de **Toluca, Lerma, Metepec y San Mateo Atenco** filtrando giros B2B y de alto ticket (constructoras, fletes, maquinados, clínicas dentales/médicas, despachos, inmobiliarias) que:
   * No tienen sitio web propio (o tienen un link roto/Facebook) **y/o** muestran un correo `@gmail.com` / `@hotmail.com` / `@yahoo.com`.
2. **Verificador automático de dominio:** Consulta vía WHOIS/RDAP si `nombreempresa.com.mx` o `nombreempresa.mx` está disponible para registro inmediato.
3. **Generador automático de Demo en Astro/Next.js:** Con los datos y fotos públicas de Google Maps del prospecto, un script genera una vista previa en vivo en `demo.presenciacorporativa.com.mx/nombre-empresa` junto con un mockup visual de su correo corporativo `direccion@nombreempresa.com.mx` y su firma HTML.
4. **Contacto directo con la demo lista (WhatsApp / Llamada corta):** No preguntas *"¿le gustaría una página?"*, sino que envías algo tangible ya hecho.

### Guion Corto de WhatsApp (Alta Conversión)
> *"Hola [Nombre], vi los servicios de [Nombre de su Empresa] en Toluca/Lerma. Noté que aún cotizan con correo @gmail y no tienen portal corporativo propio, lo que a veces frena a clientes grandes al pedir cotización. Tomé la libertad de armarles una muestra de cómo se vería su página formal y su correo `contacto@[suempresa].com.mx` (el dominio está libre hoy): [LINK DEMO]. Si les gusta, en 72 horas lo dejamos funcionando todo el año con 5 o 10 cuentas corporativas para su equipo. ¿Tienen 5 minutos hoy a las 6 pm para verlo?"*

### Canal Complementario: Alianzas con Contadores e Imprentas
* Muchos contadores en Toluca y Metepec dan de alta empresas nuevas o personas físicas con actividad empresarial cada semana, y las imprentas reciben clientes que mandan hacer tarjetas/lona con correo `@gmail.com`.
* Ofréceles **$1,000 MXN de comisión por cada empresa que te refieran y pague su paquete anual** (tú sigues ganando ~$4,100 a $5,950 MXN limpios sin haber prospectado).

---

## 5. Inversión Inicial, Validación Lean y Proyección Financiera

### Inversión Inicial para Arrancar (<$2,000 MXN)
No necesitas oficina, empleados ni inventario. Tu arranque real cuesta **~$1,500 MXN**:
* **Tu dominio y marca de agencia/MSP (`presenciacorporativa.com.mx`):** ~$350 MXN.
* **Hosting web para tu agencia y las demos:** **$0 MXN** (Cloudflare Pages).
* **Tu propio correo corporativo profesional + línea/chip para WhatsApp Business:** ~$400 MXN.
* **Capital mínimo para registrar el primer dominio si prefieres cobrar después (aunque el 50% de anticipo del cliente siempre cubre el costo directo completo desde el minuto cero):** ~$750 MXN.

### Validación Lean (Primeros 3 Clientes) y Trámite Fiscal
1. **Validación sin burocracia (Clientes 1 a 3):** Arranca entregando **contrato simple de prestación de servicios + recibo simple de pago**. Al cerrar tus primeros 3 clientes (por ejemplo, 3 paquetes Estrella de $9,500 MXN o mezcla con Esencial), ya habrás generado entre **$18,000 y $21,000 MXN de utilidad neta** con inversión mínima y riesgo cero.
2. **Formalización en el SAT (A partir del Cliente #4):** Activas en 10 minutos por internet el régimen **RESICO (Régimen Simplificado de Confianza)** en tu RFC —que por ley es **100% compatible con tu sueldo de nómina** si tus ingresos totales no rebasan el límite legal— pagando únicamente **1% a 1.5% de ISR** sobre lo cobrado y pudiendo emitir facturas CFDI deducibles a tus clientes B2B.

### Proyección Financiera (Año 1 + Efecto Bola de Nieve Año 2)
Tomando como base un promedio conservador de **~$6,400 MXN de utilidad limpia por cliente** (mezclando Plan 1 de $6,500, Plan 2 de $9,500 y descontando alguna comisión por referido):

| Ritmo Comercial (6–8 hrs/semana) | Clientes Nuevos/Mes | Utilidad Neta Mensual (Año 1) | Utilidad Acumulada Año 1 | Ingreso Pasivo en Año 2 por Renovaciones (~90% retención) |
| :--- | :---: | :---: | :---: | :--- |
| **1. Conservador** | 2 clientes/mes (24/año) | **~$12,800 MXN/mes** | **~$153,600 MXN** | **+~$138,000 MXN/año** solo por renovar los 21–22 clientes del Año 1 |
| **2. Objetivo (Recomendado)** | 4 clientes/mes (48/año) | **~$25,600 MXN/mes** | **~$307,200 MXN** | **+~$275,000 MXN/año** en renovaciones + los clientes nuevos del Año 2 |
| **3. Acelerado (con Alianzas)** | 6 clientes/mes (72/año) | **~$38,400 MXN/mes** | **~$460,800 MXN** | **+~$415,000 MXN/año** en renovaciones + nuevos clientes |

---

## 6. Plan de Acción en 4 Pasos (Este Fin de Semana)

1. **Montar tu marca MSP y plantilla maestra en Astro/Next.js:** Registrar el dominio `presenciacorporativa.com.mx`, configurar tu propio correo `hola@presenciacorporativa.com.mx` y dejar lista una plantilla multipágina limpia (adaptable a constructoras, clínicas, despachos y proveedores) en Cloudflare Pages.
2. **Programar tu script "Lead Finder + Demo Builder":** Extraer los primeros **50 prospectos B2B y profesionistas** de Toluca/Lerma/Metepec que aún usan `@gmail` o `@hotmail` y generarles su link de demo.
3. **Contactar 10 prospectos al día (en 20 minutos tras tu jornada):** Enviar el mensaje con su demo ya armada y cerrar los primeros **3 clientes** con 50% de anticipo y recibo simple para validar el modelo.
4. **Activar RESICO y cerrar 2 alianzas con contadores:** Al comprobar la tracción con tus primeros 3 clientes, habilitar facturación en RESICO y ofrecer $1,000 MXN por referido a contadores e imprentas del Valle de Toluca.

---

## 7. Documentación Técnica Relacionada

* **Manual paso a paso de Dominios, DNS en Cloudflare, costos reales de Google Workspace / Zoho Mail y alta de clientes:** [guia_correos_dominios_google_workspace_msp.md](file:///home/erloto/source/repos/msp/guia_correos_dominios_google_workspace_msp.md)
* **Catálogo de productos, propuesta de valor, checklist de cliente y guía de implementación:** [catalogo_productos_presencia_corporativa.md](file:///home/erloto/source/repos/msp/catalogo_productos_presencia_corporativa.md)
* **Identidad visual oficial (Paleta, Tipografía IBM Plex, Isotipo y Estándar Remotion):** [identidad_visual_oficial.md](file:///home/erloto/source/repos/msp/brand/identidad_visual_oficial.md)
