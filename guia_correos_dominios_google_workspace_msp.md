# Guía Técnica y Comercial para MSP: Dominios, DNS, Correos Corporativos y Google Workspace

Manual operativo para **Presencia Corporativa** (`presenciacorporativa.com.mx`) — complementa [plan_msp_formalizacion_digital_b2b.md](file:///home/erloto/source/repos/msp/plan_msp_formalizacion_digital_b2b.md) y [catalogo_productos_presencia_corporativa.md](file:///home/erloto/source/repos/msp/catalogo_productos_presencia_corporativa.md): cómo se conectan las piezas técnicas por detrás, cuánto cuestan realmente en México, cómo proteger tu margen de ganancia al ofrecer **Google Workspace vs. Zoho Mail**, y el paso a paso exacto para dar de alta a un cliente nuevo en **45 minutos**.

---

## 1. Cómo Funciona la Arquitectura por Detrás (El "Mapa" Completo)

Mucha gente cree que "comprar un dominio" ya incluye el correo y la página web, o comete el error de meter todo en un mismo hosting barato donde si te cae un virus en WordPress o un vecino manda spam, bloquean los correos de tu empresa.

En una arquitectura MSP profesional, **separas las 4 capas** y las conectas mediante **DNS en Cloudflare**:

```text
[ Registrador de Dominio ]  (Akky / Porkbun / Namecheap)
        │  Solo es dueño del nombre: "suempresa.com.mx" (~$250–$450 MXN/año)
        │  Apunta sus Nameservers (NS) hacia Cloudflare
        ▼
[ Centro de Control DNS ]   (Cloudflare Free — $0 MXN/mes)
        ├── Registros A / CNAME ──► [ Cloudflare Pages / Vercel ]  (Web Astro/Next.js — $0 MXN/mes)
        ├── Registros MX        ──► [ Google Workspace / Zoho Mail / M365 ]  (Correos)
        └── Registros TXT       ──► [ SPF + DKIM + DMARC ]  (Candados Anti-Spam)
```

### ¿Qué hace cada pieza?
1. **Registrador de Dominio (`Akky`, `Porkbun`, `Namecheap`):** Es el "registro civil" del nombre `suempresa.com.mx`. Evita GoDaddy porque suele cobrar barato el primer año y carísimo la renovación (~$900+ MXN con extras ocultos). En **Akky** (registrador oficial en México de `.com.mx`/`.mx`) o **Porkbun** (`.com`) cuesta entre **$250 y $450 MXN/año** transparentes.
2. **Servidor DNS (`Cloudflare` plan gratuito):** Es el "directorio telefónico" que le dice a internet: *"si alguien busca la página web, mándalo a Cloudflare Pages; si alguien manda un correo, mándalo a Google/Zoho"*. Es gratuito, rapidísimo y da certificado SSL automático.
3. **Hosting Web (`Cloudflare Pages` / `Vercel`):** Aloja los archivos estáticos de la página web (Astro/Next.js) por **$0 MXN/mes**, sin servidores que mantener ni bases de datos que hackeen.
4. **Proveedor de Correo (`Google Workspace` / `Zoho Mail` / `Microsoft 365`):** Son los servidores especializados encargados de recibir, guardar y enviar correos con reputación limpia para que nunca caigan en Spam.

### Los 3 Candados Anti-Spam Obligatorios (Tu Valor Diferencial)
Muchos clientes que alguna vez contrataron a un diseñador amateur se quejan de que *"sus correos llegan a Spam en Gmail/Hotmail"*. Eso pasa porque no configuran estos 3 registros `TXT` en Cloudflare:
* **SPF (*Sender Policy Framework*):** Lista pública que dice qué servidores tienen permiso de enviar correos usando `@suempresa.com.mx` (ej. `v=spf1 include:_spf.google.com ~all`).
* **DKIM (*DomainKeys Identified Mail*):** Firma criptográfica invisible en cada correo que prueba matemáticamente que salió del servidor real y no fue alterado en el camino.
* **DMARC (*Domain-based Message Authentication...*):** Política que le ordena a Gmail/Outlook qué hacer si alguien intenta suplantar el dominio de tu cliente (evita phishing y mejora la entregabilidad en empresas grandes).

---

## 2. Costos Reales en México: Google Workspace vs. Zoho Mail vs. Microsoft 365

| Proveedor | Capacidad y Qué Incluye | Costo Real Aproximado por Buzón | Costo Anual por 5 Buzones | Cuándo Conviene Usarlo |
| :--- | :--- | :--- | :--- | :--- |
| **Zoho Mail Lite** *(5–10 GB)* | Correo corporativo limpio, app móvil propia, webmail rápido, IMAP/POP | **~$1 USD/mes** *(~$210–$250 MXN/año)* | **~$1,050–$1,250 MXN/año** | **Tu motor base incluido:** Ideal para paquetes de **$6,500 a $9,500 MXN/año** donde tú pagas las licencias y conservas **$5,000–$7,000 MXN libres**. |
| **Google Workspace Business Starter** | **30 GB** por usuario + Gmail familiar + Google Drive + Meet + Calendario | **~$115–$140 MXN + IVA/mes** *(~$1,500–$1,800 MXN/año)* | **~$7,500–$9,000 MXN/año** | Cuando el cliente **exige usar la interfaz de Gmail** o trabaja diario con Drive/Calendario compartido. |
| **Microsoft 365 Business Basic** | **50 GB** buzón + **1 TB OneDrive** + Outlook Web + Teams + Office Web | **~$115–$140 MXN + IVA/mes** *(~$1,500–$1,800 MXN/año)* | **~$7,500–$9,000 MXN/año** | Empresas industriales, despachos contables o contratistas que viven dentro de **Outlook, Excel y OneDrive**. |

*(Nota: Los precios de Workspace y M365 varían ligeramente según promociones del primer año, tipo de cambio e IVA en México, por lo que conviene verificar la tarifa vigente en `workspace.google.com` al momento de cotizar).*

### Las 2 Estrategias para Ofrecer Google Workspace Sin Perder Ganancia

Si un cliente te pide **Google Workspace** en un paquete de $6,500 o $9,500 MXN y le incluyes 5 licencias reales de tu bolsa, los ~$8,000 MXN de Google se comerían tu ganancia. Para evitarlo, usa una de estas dos estrategias:

#### Estrategia A — "Licencias Mínimas + Alias y Grupos Gratuitos" (Para PyMEs de 1 a 3 personas clave)
Google Workspace permite crear **hasta 30 alias por usuario** y **Google Groups gratuitos** sin pagar licencias extra:
* **Cómo funciona:** Contratas solo **1 o 2 licencias reales pagadas** (ej. `direccion@suempresa.com.mx` y `administracion@suempresa.com.mx`, costo ~$1,600–$3,200 MXN/año).
* **Lo que ve el cliente:** Les creas `ventas@`, `facturacion@`, `compras@`, `rh@` y `contacto@` como **alias o grupos** que llegan a esas bandejas, y configuras la opción **"Enviar correo como" (*Send mail as*)** en Gmail para que también puedan responder desde `ventas@` o `facturacion@`.
* **Resultado:** El cliente siente que tiene 6 departamentos formales en Gmail y tú sigues conservando **$4,000 a $6,000 MXN de margen limpio**.

#### Estrategia B — "Separación de Licencia Directa" (Para empresas con 5 a 15 empleados reales)
* En tu cotización separas claramente:
  1. **Tu Paquete MSP de Implementación, Web, Seguridad DNS y Póliza Anual:** **$6,500 a $8,500 MXN/año** (100% para ti).
  2. **Licencias Oficiales Google Workspace / M365:** Se domicilian directo a la tarjeta corporativa del cliente en su consola administrativa (o se trasladan íntegras más IVA).
* **Por qué al cliente B2B le encanta:** Porque la factura oficial de Google/Microsoft sale directo a nombre de su empresa para deducirla al 100%, es dueño absoluto de sus datos, y tú **no absorbes el costo de las licencias ni arriesgas tu tarjeta** si el cliente crece a 20 empleados.

---

## 3. Tutorial Paso a Paso: Cómo Dar de Alta a un Cliente Nuevo (45 Minutos)

Sigue este flujo ordenado para cada empresa nueva que cierres:

### Paso 1: Compra del Dominio y Conexión a Cloudflare (10 min)
1. Registra `suempresa.com.mx` en **Akky** (o `.com` en **Porkbun**). Tip: pon el dominio bajo una cuenta bien documentada y entrega siempre acceso/propiedad transparente según lo pactado.
2. Entra a tu panel de **Cloudflare** (`dash.cloudflare.com`) → **Add a site** → escribe `suempresa.com.mx` → selecciona el plan **Free ($0)**.
3. Cloudflare te dará 2 **Nameservers** (ej. `ada.ns.cloudflare.com` y `bob.ns.cloudflare.com`).
4. Regresa a Akky/Porkbun, entra a la configuración DNS del dominio y **reemplaza los Nameservers** por esos dos de Cloudflare. En 5–15 minutos quedará *Active*.

### Paso 2: Despliegue de la Web Corporativa en Cloudflare Pages (5 min)
1. Toma tu plantilla maestra en **Astro / Next.js**, sustituye textos, servicios, teléfono de WhatsApp y fotos de la empresa, y súbela a un repositorio privado de GitHub (o despliegue directo con Wrangler).
2. En **Cloudflare Workers & Pages** → conecta el proyecto → entra a **Custom Domains** y agrega `suempresa.com.mx` y `www.suempresa.com.mx`.
3. Cloudflare crea automáticamente los registros `CNAME` y activa el candado HTTPS (SSL) en segundos.

### Paso 3: Alta de la Consola de Correo (Google Workspace o Zoho Mail) (10 min)
1. **Si es Google Workspace:** Entra a `workspace.google.com` → **Comenzar** → ingresa el nombre de la empresa, país México y elige **"Ya tengo un dominio"** (`suempresa.com.mx`).
   * Crea el primer usuario administrador (ej. `admin@suempresa.com.mx` o `direccion@suempresa.com.mx`).
   * **Tip de ahorro:** Activa si aplica el plan **Business Starter** (el predeterminado a veces te marca *Business Standard* que cuesta el doble; cámbialo antes de confirmar).
   * Puedes generar un código promocional de referido de Google Workspace para darle 10% de descuento el primer año al cliente si te das de alta en su programa de referidos.
2. **Si es Zoho Mail:** Entra a `zoho.com/mail` → **Sign Up** → **Business Email** → **"Sign up with a domain I already own"** y sigue el asistente.

### Paso 4: Verificación del Dominio y Registros MX en Cloudflare (5 min)
1. Dentro de la consola de administración (`admin.google.com` o `mailadmin.zoho.com`), inicia el asistente de **Verificar dominio y activar Gmail/Correo**.
2. **Atajo mágico en Cloudflare:** Cloudflare suele detectar automáticamente la cuenta y ofrecer autorización con 1 clic para insertar el registro `TXT` de verificación y los registros `MX` (ej. `smtp.google.com` prioridad `1`).
3. Si lo haces manual, solo copias el código `google-site-verification=...` como registro `TXT` en Cloudflare DNS (`@`) y agregas los registros `MX` que te indique la pantalla.

### Paso 5: Activar SPF, DKIM y DMARC (10 min)
1. **SPF:** En Cloudflare DNS agrega un registro `TXT` con nombre `@` y contenido:
   * Para Google Workspace: `v=spf1 include:_spf.google.com ~all`
   * Para Zoho Mail: `v=spf1 include:zoho.com ~all` *(o `zoho.com.mx` según la región que indique Zoho)*
2. **DKIM (En Google Workspace):**
   * Ve a `admin.google.com` → **Apps** → **Google Workspace** → **Gmail** → **Autenticar correo electrónico (Authenticate email)**.
   * Clic en **Generar nuevo registro** (2048 bits), copia el nombre (`google._domainkey`) y el valor largo `v=DKIM1; k=rsa; p=...` y créalo como registro `TXT` en Cloudflare DNS (con proxy desactivado / *DNS only*).
   * Espera 2 minutos y haz clic en **Iniciar autenticación** en Google Admin hasta que aparezca en verde *"Autenticando correo electrónico"*.
3. **DMARC:** En Cloudflare DNS agrega un registro `TXT` con nombre `_dmarc` y contenido inicial de monitoreo:
   * `v=DMARC1; p=quarantine; rua=mailto:admin@suempresa.com.mx`
4. **Prueba rápida:** Envía un correo de prueba a `mail-tester.com` o a un Gmail personal y verifica en *"Mostrar original"* que **SPF, DKIM y DMARC digan `PASS`**.

### Paso 6: Entrega Llave en Mano al Cliente (5 min)
1. Crea los buzones o alias acordados (`ventas@`, `facturacion@`, `contacto@`).
2. Configura la **Firma HTML Corporativa** (con logo de la empresa, puesto, teléfono, WhatsApp y web) dentro de Gmail/Zoho para que salga automática en cada correo nuevo y respuesta.
3. Si configuraste alias (ej. `ventas@` dentro de `direccion@`), entra a **Gmail → Configuración → Cuentas → Enviar correo como → Agregar otra dirección** para activar envíos desde ese alias.
4. Envía al cliente su **Ficha de Entrega en PDF / WhatsApp** con: link de su web, sus accesos temporales (cambiando contraseña en el primer ingreso) e instrucciones de 3 pasos para agregar la cuenta en la app de Gmail/Outlook de su celular.
