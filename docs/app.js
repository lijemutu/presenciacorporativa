/**
 * Configuración central de la landing page (GitHub Pages).
 */
const SITE_CONFIG = {
  whatsappNumber: "5217227330557",
  email: "hola@presenciacorporativa.com.mx",
  domain: "presenciacorporativa.com.mx",
  showPrices: false,
  plans: {
    plan1: {
      price: "$6,500 MXN + IVA",
      note: "Año 1 · 5 correos · Renovación Año 2+: $4,500 + IVA",
    },
    plan2: {
      price: "$9,500 MXN + IVA",
      note: "Año 1 · 10 correos · Renovación Año 2+: $6,500 + IVA",
    },
    plan3: {
      price: "$12,500 MXN + IVA",
      note: "Año 1 · 15 correos · Renovación Año 2+: $8,500 + IVA",
    },
  },
};

function buildWhatsAppUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Light / Dark theme toggle with persistence
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme, persist) {
    document.documentElement.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem("pc-theme", theme);
      } catch (_) {
        /* ignore storage restrictions */
      }
    }
    if (themeToggle) {
      const isDark = theme === "dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      );
    }
  }

  applyTheme(document.documentElement.dataset.theme || "light", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme, true);
    });
  }

  // 2. Dynamic year & email
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const footerEmail = document.getElementById("footer-email");
  if (footerEmail) {
    footerEmail.textContent = SITE_CONFIG.email;
    footerEmail.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
  }

  // 3. Optional annual prices
  if (SITE_CONFIG.showPrices) {
    Object.entries(SITE_CONFIG.plans).forEach(([key, data]) => {
      const container = document.querySelector(`[data-plan-price="${key}"]`);
      if (!container) return;
      const strong = container.querySelector("strong");
      const span = container.querySelector("span");
      if (strong) strong.textContent = data.price;
      if (span) span.textContent = data.note;
    });
  }

  // 4. Wire direct WhatsApp CTA buttons
  document.querySelectorAll("[data-wa-plan]").forEach((el) => {
    const planLabel = el.getAttribute("data-wa-plan") || "Muestra gratis";
    const msg = `Hola, me interesa información sobre ${planLabel} de Presencia Corporativa (${SITE_CONFIG.domain}).`;
    el.setAttribute("href", buildWhatsAppUrl(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // 5. Minimal Antes / Después email switcher
  const btnAfter = document.getElementById("btn-after");
  const btnBefore = document.getElementById("btn-before");
  const statusPill = document.getElementById("mail-status-pill");
  const senderEl = document.getElementById("mail-sender");
  const pdfEl = document.getElementById("mail-pdf-name");
  const sigEl = document.getElementById("mail-signature");
  const alertNote = document.getElementById("mail-alert-note");

  function setMailState(state) {
    const isAfter = state === "after";
    if (btnAfter && btnBefore) {
      btnAfter.classList.toggle("active", isAfter);
      btnBefore.classList.toggle("active", !isAfter);
      btnAfter.setAttribute("aria-selected", String(isAfter));
      btnBefore.setAttribute("aria-selected", String(!isAfter));
    }
    if (statusPill) {
      statusPill.textContent = isAfter ? "Correo verificado" : "Sin verificación";
      statusPill.className = `mail-status-pill ${isAfter ? "status-ok" : "status-bad"}`;
    }
    if (senderEl) {
      senderEl.textContent = isAfter
        ? "cotizaciones@lopezindustrial.com.mx"
        : "constructora.lopez2015@gmail.com";
      senderEl.className = `mail-sender ${isAfter ? "ok" : "bad"}`;
    }
    if (pdfEl) {
      pdfEl.textContent = isAfter ? "Cotizacion_GrupoLopez.pdf" : "Propuesta_Obra.pdf";
    }
    if (sigEl) {
      sigEl.hidden = !isAfter;
    }
    if (alertNote) {
      alertNote.hidden = isAfter;
    }
  }

  if (btnAfter && btnBefore) {
    btnAfter.addEventListener("click", () => setMailState("after"));
    btnBefore.addEventListener("click", () => setMailState("before"));
  }

  // 6. Sample request form -> prefilled WhatsApp redirect
  const sampleForm = document.getElementById("sample-form");
  const feedbackEl = document.getElementById("form-feedback");

  if (sampleForm) {
    sampleForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("input-name")?.value.trim() || "";
      const company = document.getElementById("input-company")?.value.trim() || "";
      const industry = document.getElementById("input-industry")?.value.trim() || "";
      const plan = document.getElementById("input-plan")?.value || "Muestra gratis";

      const message = [
        `Hola Presencia Corporativa, soy ${name}.`,
        `Empresa: ${company}.`,
        `Giro: ${industry}.`,
        `Interés: ${plan}.`,
        "Me gustaría recibir la muestra para mi empresa.",
      ].join(" ");

      const waUrl = buildWhatsAppUrl(message);
      if (feedbackEl) {
        feedbackEl.textContent = "Abriendo WhatsApp con tu solicitud prellenada...";
      }
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  // 7. FAQ Accordion (progressive enhancement: answers stay in static DOM for non-JS & AI crawlers)
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    const panel = trigger.nextElementSibling;
    const initiallyExpanded = trigger.getAttribute("aria-expanded") === "true";
    if (panel) panel.hidden = !initiallyExpanded;

    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const icon = trigger.querySelector(".faq-icon");

      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
      if (icon) icon.textContent = expanded ? "+" : "−";
    });
  });

  // 8. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.hidden = isOpen;
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }
});
