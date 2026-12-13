import { ALL_DEMOS, DEMOS_BY_SLUG } from "../data/demos";
import type { SiteConfig, SiteMode } from "../types/site";

export const AGENCY_BRAND = {
  name: "Presencia Corporativa",
  domain: "presenciacorporativa.com.mx",
  demoDomain: "presenciacorporativa.com.mx/demos",
  email: "hola@presenciacorporativa.com.mx",
  whatsappNumber: "5217227330557",
  whatsappDisplay: "+52 722 733 0557",
};

export function getSiteBase(): string {
  const raw = (import.meta.env.BASE_URL || "/").trim();
  if (!raw || raw === "/") return "";
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

export function withBase(path: string): string {
  if (/^(https?:\/\/|mailto:|tel:|data:|#)/i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const base = getSiteBase();
  if (!base) return normalized;
  if (normalized === base || normalized.startsWith(`${base}/`)) return normalized;
  return `${base}${normalized}`;
}

export function getBuildTarget(): "demos" | "client" {
  const raw = (import.meta.env.BUILD_TARGET ?? process.env.BUILD_TARGET ?? "demos")
    .toString()
    .trim()
    .toLowerCase();
  return raw === "client" ? "client" : "demos";
}

export function getClientSlug(): string {
  return (
    import.meta.env.CLIENT_SLUG ??
    process.env.CLIENT_SLUG ??
    ALL_DEMOS[0].slug
  )
    .toString()
    .trim();
}

export function getDemoBySlug(slug: string): SiteConfig | undefined {
  return DEMOS_BY_SLUG[slug];
}

export function getActiveClientConfig(): SiteConfig {
  const slug = getClientSlug();
  const base = DEMOS_BY_SLUG[slug] ?? ALL_DEMOS[0];
  return {
    ...base,
    demo: {
      ...base.demo,
      enabled: false,
    },
  };
}

export function getBasePath(site: SiteConfig): string {
  const siteBase = getSiteBase();
  return getBuildTarget() === "client" ? siteBase : `${siteBase}/${site.slug}`;
}

export function resolveSitePath(
  basePath: string,
  target: "home" | "servicios" | "nosotros" | "casos" | "contacto" | "aviso-de-privacidad" | "dossier",
  siteMode: SiteMode
): string {
  const cleanBase = basePath.endsWith("/") ? basePath.slice(0, -1) : basePath;
  const homeUrl = cleanBase ? `${cleanBase}/` : "/";

  if (target === "home") {
    return homeUrl;
  }

  if (target === "aviso-de-privacidad" || target === "dossier") {
    return cleanBase ? `${cleanBase}/${target}/` : `/${target}/`;
  }

  if (siteMode === "landing") {
    return `${homeUrl}#${target}`;
  }

  return cleanBase ? `${cleanBase}/${target}/` : `/${target}/`;
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildAgencyWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ||
    `Hola, vi las muestras en ${AGENCY_BRAND.demoDomain} y me interesa cotizar la formalización digital para mi negocio.`;
  return buildWhatsAppUrl(AGENCY_BRAND.whatsappNumber, message);
}

export function generateSignatureHtml(site: SiteConfig): string {
  const person = site.demo.signaturePerson;
  const primary = site.theme.colors.primary;
  const accent = site.theme.colors.accent;
  const waUrl = buildWhatsAppUrl(
    site.contact.whatsappNumber,
    `Hola ${person.name}, te escribo desde tu firma corporativa.`
  );

  return `<table cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:500px;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;background-color:#FFFFFF;">
  <tr>
    <td style="width:88px;padding:12px 16px 12px 0;vertical-align:middle;text-align:center;">
      <table cellpadding="0" cellspacing="0" border="0" style="width:72px;height:72px;border-collapse:collapse;background-color:${primary};border-radius:8px;">
        <tr>
          <td style="text-align:center;vertical-align:middle;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:bold;color:#FFFFFF;letter-spacing:1px;">
            ${site.brand.monogram}
          </td>
        </tr>
      </table>
    </td>
    <td style="padding:10px 0 10px 18px;border-left:3px solid ${accent};vertical-align:middle;">
      <div style="font-family:Georgia,'Times New Roman',serif;font-size:16px;font-weight:bold;color:#0F172A;line-height:1.25;">
        ${person.name}
      </div>
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;color:${primary};margin-top:2px;line-height:1.35;">
        ${person.role} · ${site.brand.name}
      </div>
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#64748B;margin-top:2px;line-height:1.35;">
        ${person.credential}
      </div>
      <table cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;border-collapse:collapse;font-size:12px;color:#334155;">
        <tr>
          <td style="padding:1px 0;">
            <span style="color:#64748B;">Tel:</span>
            <a href="${site.contact.phoneHref}" style="color:#0F172A;text-decoration:none;font-weight:bold;">${person.directPhone}</a>
            &nbsp;·&nbsp;
            <a href="${waUrl}" style="color:${primary};text-decoration:none;font-weight:bold;">WhatsApp Directo</a>
          </td>
        </tr>
        <tr>
          <td style="padding:1px 0;">
            <a href="mailto:${person.email}" style="color:#0F172A;text-decoration:none;">${person.email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:1px 0;">
            <a href="https://${site.contact.domain}" style="color:${primary};text-decoration:none;font-weight:bold;">${site.contact.domain}</a>
            <span style="color:#94A3B8;"> · ${site.contact.city}</span>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
}
