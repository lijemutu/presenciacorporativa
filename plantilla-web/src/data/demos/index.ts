import despachoAltamirano from "./despacho-altamirano.json";
import clinicaLumina from "./clinica-lumina.json";
import estudioKora from "./estudio-kora.json";
import type { SiteConfig } from "../../types/site";

export const ALL_DEMOS: SiteConfig[] = [
  despachoAltamirano as SiteConfig,
  clinicaLumina as SiteConfig,
  estudioKora as SiteConfig,
];

export const DEMOS_BY_SLUG: Record<string, SiteConfig> = Object.fromEntries(
  ALL_DEMOS.map((demo) => [demo.slug, demo])
);
