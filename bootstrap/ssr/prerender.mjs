import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { resolveComponent, mergeProps, withCtx, createTextVNode, useSSRContext, ref, createVNode, reactive, computed, onMounted, unref, watch, createSSRApp } from "vue";
import { useRoute, createRouter, createWebHistory, createMemoryHistory } from "vue-router";
import { renderToString } from "@vue/server-renderer";
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrRenderClass, ssrRenderTeleport, ssrRenderList, ssrIncludeBooleanAttr, ssrInterpolate } from "vue/server-renderer";
const _imports_0$1 = "/icons/HospitalDrRaulHernadez_vertical.svg";
const _imports_1 = "/icons/facebook.svg";
const _imports_2 = "/icons/instagram.svg";
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$4 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_RouterLink = resolveComponent("RouterLink");
  _push(`<footer${ssrRenderAttrs(mergeProps({ class: "px-5 md:px-20" }, _attrs))}><div class="flex flex-col md:flex-row md:items-center"><picture class="md:w-1/4"><img${ssrRenderAttr("src", _imports_0$1)} width="366" height="366" class="w-full h-full" decoding="async" loading="lazy" alt="Logo pie pagina"></picture><nav aria-label="Footer Navigation" class="flex flex-col gap-8 py-4 md:items-center md:w-3/4 md:flex-row md:py-0 md:justify-around"><div class="space-y-3"><h3 class="text-xl font-semibold text-azul-700">Servicios</h3><ul class="space-y-2"><li>`);
  _push(ssrRenderComponent(_component_RouterLink, {
    to: "/servicios",
    class: "hover:underline text-plata-700"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Paquetes`);
      } else {
        return [
          createTextVNode("Paquetes")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</li><li>`);
  _push(ssrRenderComponent(_component_RouterLink, {
    to: "/directorio-medico",
    class: "hover:underline text-plata-700"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Especialidades`);
      } else {
        return [
          createTextVNode("Especialidades")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</li><li>`);
  _push(ssrRenderComponent(_component_RouterLink, {
    to: "/servicios",
    class: "hover:underline text-plata-700"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Paquetes quirurgicos`);
      } else {
        return [
          createTextVNode("Paquetes quirurgicos")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</li></ul></div><div class="space-y-3"><h3 class="text-xl font-semibold text-azul-700">Nosotros</h3><ul class="space-y-2"><li>`);
  _push(ssrRenderComponent(_component_RouterLink, {
    to: "/quienes-somos",
    class: "hover:underline text-plata-700"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Misión`);
      } else {
        return [
          createTextVNode("Misión")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</li><li>`);
  _push(ssrRenderComponent(_component_RouterLink, {
    to: "/quienes-somos",
    class: "hover:underline text-plata-700"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Visión`);
      } else {
        return [
          createTextVNode("Visión")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</li><li>`);
  _push(ssrRenderComponent(_component_RouterLink, {
    to: "/quienes-somos",
    class: "hover:underline text-plata-700"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Valores`);
      } else {
        return [
          createTextVNode("Valores")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</li></ul></div><div class="space-y-3"><h3 class="text-xl font-semibold text-azul-700">Contáctanos</h3><ul class="space-y-2"><li><span class="hover:underline text-plata-700"> 5 de Febrero 724, Col. Zona Centro, León, Gto. C.P. 37000 </span></li><li><a href="tel:+524777141973" class="hover:underline text-plata-700"> 477 714 19 73 </a></li></ul></div><div class="space-y-3"><h3 class="text-xl font-semibold text-azul-700">Siguenos</h3><ul class="flex gap-4 space-y-2"><li><a href="https://www.facebook.com/hospital.hdr.leon/" target="_blank" rel="noopener noreferrer"><img${ssrRenderAttr("src", _imports_1)} alt="Facebook del Hospital Dr. Raul Hernandez" width="32" height="32"></a></li><li><a href="https://www.instagram.com/hospitalhrraulhernandez/" target="_blank" rel="noopener noreferrer"><img${ssrRenderAttr("src", _imports_2)} alt="Instagram del Hospital Dr. Raul Hernandez" width="32" height="32"></a></li></ul></div></nav></div><hr class="border-t-2 border-plata-400"><div class="w-full md:flex bg-secondary-text min-h-20"><ul class="grid w-full grid-cols-2 grid-rows-2 gap-5 text-center md:justify-between md:items-center md:flex place-items-center"><li class="row-start-2">`);
  _push(ssrRenderComponent(_component_RouterLink, {
    to: "/politica-privacidad",
    class: "hover:underline text-sm"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Privacidad`);
      } else {
        return [
          createTextVNode("Privacidad")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</li><li class="col-span-2"><span>© 2023 - 2026 HOSPITAL DR RAUL HERNANDEZ S.A. de C.V.</span></li><li class="row-start-2">`);
  _push(ssrRenderComponent(_component_RouterLink, {
    to: "/terminos-condiciones",
    class: "hover:underline text-sm"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Términos y condiciones`);
      } else {
        return [
          createTextVNode("Términos y condiciones")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</li></ul></div></footer>`);
}
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/Footer.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const Footer = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["ssrRender", _sfc_ssrRender]]);
const _imports_0 = "/icons/HospitalDrRaulHernadez_horizontal.svg";
const _sfc_main$3 = {
  __name: "Header",
  __ssrInlineRender: true,
  setup(__props) {
    const menuAbierto = ref(false);
    function cerrarMenu() {
      menuAbierto.value = false;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_RouterLink = resolveComponent("RouterLink");
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "sticky z-50 px-5 top-2 md:px-20" }, _attrs))}><nav class="flex items-center justify-between px-4 my-2 rounded-4xl bg-plata-100" aria-label="Navegación principal">`);
      _push(ssrRenderComponent(_component_RouterLink, {
        to: "/",
        "aria-label": "Ir al inicio",
        onClick: cerrarMenu
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", _imports_0)} alt="Logo del Hospital Dr. Raul Hernandez" width="350" height="75"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: _imports_0,
                alt: "Logo del Hospital Dr. Raul Hernandez",
                width: "350",
                height: "75"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button${ssrRenderAttr("aria-label", menuAbierto.value ? "Cerrar menú de navegación" : "Abrir menú de navegación")}${ssrRenderAttr("aria-expanded", menuAbierto.value)} class="p-2 focus:outline-none text-primary md:hidden"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-list" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"></path></svg></button><ul class="${ssrRenderClass([menuAbierto.value ? "flex" : "hidden", "mx-5 absolute top-full mt-2 min-w-85 flex-col items-center gap-6 rounded-2xl bg-plata-100 py-6 font-medium md:static md:flex md:flex-row md:gap-8 md:mt-0 md:bg-plata-200 md:px-4 md:py-3 inset-x-0"])}" aria-label="Menú de navegación"><li>`);
      _push(ssrRenderComponent(_component_RouterLink, {
        to: "/servicios",
        class: "text-sm text-plata-600",
        title: "Servicios del Hospital Dr. Raul Hernandez",
        onClick: cerrarMenu
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Servicios `);
          } else {
            return [
              createTextVNode(" Servicios ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_RouterLink, {
        to: "/directorio-medico",
        class: "text-sm text-plata-600",
        title: "Directorio médico del Hospital Dr. Raul Hernandez",
        onClick: cerrarMenu
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Directorio Médico `);
          } else {
            return [
              createTextVNode(" Directorio Médico ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_RouterLink, {
        to: "/farmacia",
        class: "text-sm text-plata-600",
        title: "Farmacia Lucia del Hospital Dr. Raul Hernandez",
        onClick: cerrarMenu
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Farmacia Lucia `);
          } else {
            return [
              createTextVNode(" Farmacia Lucia ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_RouterLink, {
        to: "/quienes-somos",
        class: "text-sm text-plata-600",
        title: "Quiénes somos en el Hospital Dr. Raul Hernandez",
        onClick: cerrarMenu
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Quiénes somos `);
          } else {
            return [
              createTextVNode(" Quiénes somos ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></nav></header>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/Header.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
function setCookie(name, value, options = {}) {
  const {
    days = 365,
    path = "/",
    domain = void 0,
    secure = typeof window !== "undefined" && window.location.protocol === "https:",
    sameSite = "Lax"
  } = options;
  let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(
    typeof value === "object" ? JSON.stringify(value) : value
  )}`;
  if (days) {
    const date = /* @__PURE__ */ new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1e3);
    cookieString += `; expires=${date.toUTCString()}`;
  }
  if (path) {
    cookieString += `; path=${path}`;
  }
  if (domain) {
    cookieString += `; domain=${domain}`;
  }
  if (secure) {
    cookieString += "; secure";
  }
  if (sameSite) {
    cookieString += `; samesite=${sameSite}`;
  }
  document.cookie = cookieString;
}
function getCookie(name) {
  const nameEQ = encodeURIComponent(name) + "=";
  const cookies = document.cookie.split(";");
  for (let cookie of cookies) {
    cookie = cookie.trim();
    if (cookie.indexOf(nameEQ) === 0) {
      const value = cookie.substring(nameEQ.length);
      try {
        return JSON.parse(decodeURIComponent(value));
      } catch (e) {
        return decodeURIComponent(value);
      }
    }
  }
  return null;
}
function getAllCookies() {
  const cookies = {};
  const cookieArray = document.cookie.split(";");
  for (let cookie of cookieArray) {
    cookie = cookie.trim();
    if (cookie) {
      const eqIndex = cookie.indexOf("=");
      const name = cookie.substring(0, eqIndex);
      const value = cookie.substring(eqIndex + 1);
      try {
        cookies[decodeURIComponent(name)] = JSON.parse(decodeURIComponent(value));
      } catch (e) {
        cookies[decodeURIComponent(name)] = decodeURIComponent(value);
      }
    }
  }
  return cookies;
}
function deleteCookie(name, options = {}) {
  const { path = "/", domain = void 0 } = options;
  let cookieString = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${path}`;
  if (domain) {
    cookieString += `; domain=${domain}`;
  }
  document.cookie = cookieString;
}
function clearAllCookies(exclude = []) {
  const cookies = document.cookie.split(";");
  for (let cookie of cookies) {
    const name = cookie.split("=")[0].trim();
    if (!exclude.includes(name)) {
      deleteCookie(name);
    }
  }
}
function hasCookie(name) {
  return getCookie(name) !== null;
}
function updateCookie(name, value) {
  const existing = getCookie(name);
  if (existing !== null) {
    setCookie(name, value);
  }
}
function extendCookieExpiration(name, days = 365) {
  const value = getCookie(name);
  if (value !== null) {
    setCookie(name, value, { days });
  }
}
const cookieService = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  clearAllCookies,
  deleteCookie,
  extendCookieExpiration,
  getAllCookies,
  getCookie,
  hasCookie,
  setCookie,
  updateCookie
}, Symbol.toStringTag, { value: "Module" }));
const COOKIE_TYPES = {
  ESSENTIAL: "essential",
  ANALYTICS: "analytics",
  MARKETING: "marketing",
  PREFERENCES: "preferences"
};
const COOKIE_CONFIG = {
  // Cookies esenciales (siempre activas, legalmente permitidas)
  [COOKIE_TYPES.ESSENTIAL]: {
    id: "essential",
    name: "Cookies Esenciales",
    description: "Necesarias para el funcionamiento básico del sitio. Incluyen autenticación, seguridad y preferencias de usuario.",
    category: "essential",
    required: true,
    enabled: true,
    cookies: [
      {
        name: "XSRF-TOKEN",
        domain: "hospitalhdr.com",
        description: "Token de seguridad CSRF de Laravel",
        duration: "Sesión"
      },
      {
        name: "laravel_session",
        domain: "hospitalhdr.com",
        description: "Identificador de sesión de Laravel",
        duration: "1 hora"
      },
      {
        name: "cookie_consent",
        domain: "hospitalhdr.com",
        description: "Almacena tus preferencias de consentimiento",
        duration: "1 año"
      },
      {
        name: "scroll_position",
        domain: "hospitalhdr.com",
        description: "Posición de scroll en el directorio médico",
        duration: "Sesión"
      }
    ]
  },
  // Cookies de preferencias (guardar idioma, tema, etc.)
  [COOKIE_TYPES.PREFERENCES]: {
    id: "preferences",
    name: "Cookies de Preferencias",
    description: "Recuerdan tus preferencias personales como idioma, tema o zoom para personalizar tu experiencia.",
    category: "preferences",
    required: false,
    enabled: true,
    cookies: [
      {
        name: "lang_preference",
        domain: "hospitalhdr.com",
        description: "Idioma preferido del usuario",
        duration: "1 año"
      },
      {
        name: "theme_preference",
        domain: "hospitalhdr.com",
        description: "Tema de interfaz preferido (claro/oscuro)",
        duration: "1 año"
      },
      {
        name: "accessibility_settings",
        domain: "hospitalhdr.com",
        description: "Configuraciones de accesibilidad",
        duration: "1 año"
      }
    ]
  },
  // Cookies de análisis (Google Analytics, Mixpanel, etc.)
  [COOKIE_TYPES.ANALYTICS]: {
    id: "analytics",
    name: "Cookies de Análisis",
    description: "Nos ayudan a entender cómo usas el sitio para mejorar su rendimiento y contenido. No se usan para publicidad.",
    category: "analytics",
    required: false,
    enabled: false,
    cookies: [
      {
        name: "_ga",
        domain: "hospitalhdr.com",
        description: "Google Analytics - Identificador único de usuario",
        duration: "2 años"
      },
      {
        name: "_ga_*",
        domain: "hospitalhdr.com",
        description: "Google Analytics - Datos de sesión",
        duration: "2 años"
      },
      {
        name: "_gid",
        domain: "hospitalhdr.com",
        description: "Google Analytics - Identificador de sesión",
        duration: "24 horas"
      }
    ]
  },
  // Cookies de marketing (retargeting, publicidad, etc.)
  [COOKIE_TYPES.MARKETING]: {
    id: "marketing",
    name: "Cookies de Marketing",
    description: "Utilizadas para mostrar anuncios relevantes y rastrear campañas de marketing. Requiere consentimiento explícito.",
    category: "marketing",
    required: false,
    enabled: false,
    cookies: [
      {
        name: "_fbp",
        domain: "hospitalhdr.com",
        description: "Facebook Pixel - Rastreo de conversiones",
        duration: "3 meses"
      },
      {
        name: "fr",
        domain: "hospitalhdr.com",
        description: "Facebook - Publicidad e identificación",
        duration: "3 meses"
      },
      {
        name: "__gads",
        domain: "hospitalhdr.com",
        description: "Google Ads - Rastreo de publicidad",
        duration: "2 años"
      }
    ]
  }
};
function getDefaultConsentState() {
  const consent = {};
  Object.values(COOKIE_CONFIG).forEach((config) => {
    consent[config.id] = config.enabled;
  });
  return consent;
}
function validateConsentObject(consent) {
  const isValid = typeof consent === "object" && Object.keys(COOKIE_CONFIG).every((key) => key in consent);
  return isValid;
}
async function getClientInfo() {
  const info = {
    screen: `${window.screen.width}x${window.screen.height}`,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    pixelRatio: window.devicePixelRatio,
    language: navigator.language,
    languages: navigator.languages.join(", "),
    platform: navigator.userAgentData?.platform || navigator.platform,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    userAgent: navigator.userAgent,
    colorDepth: screen.colorDepth,
    touch: navigator.maxTouchPoints > 0,
    memory: navigator.deviceMemory || "unknown",
    cpu: navigator.hardwareConcurrency || "unknown",
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (navigator.userAgentData) {
    try {
      const hints = await navigator.userAgentData.getHighEntropyValues([
        "platformVersion",
        "architecture",
        "model",
        "uaFullVersion"
      ]);
      Object.assign(info, hints);
    } catch (error) {
      console.warn("No se pudieron obtener High Entropy Values:", error);
      info.highEntropyError = error.message;
    }
  }
  info.cookieEnabled = navigator.cookieEnabled;
  info.doNotTrack = navigator.doNotTrack;
  info.onLine = navigator.onLine;
  return info;
}
const CONSENT_COOKIE_NAME = "cookie_consent";
const CONSENT_COOKIE_CONFIG = {
  days: 365,
  path: "/",
  secure: typeof window !== "undefined" && window.location.protocol === "https:",
  sameSite: "Lax"
};
async function setConsent(consent, shouldLogClientInfo = false) {
  if (!validateConsentObject(consent)) {
    throw new Error("Objeto de consentimiento inválido");
  }
  const consentData = {
    consent,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    version: "1.0"
  };
  if (shouldLogClientInfo) {
    try {
      consentData.clientInfo = await getClientInfo();
    } catch (error) {
      console.warn("No se pudo recopilar información del cliente:", error);
    }
  }
  setCookie(CONSENT_COOKIE_NAME, consentData, CONSENT_COOKIE_CONFIG);
  return consentData;
}
function getConsent() {
  return getCookie(CONSENT_COOKIE_NAME);
}
function getConsentState() {
  const consentData = getConsent();
  return consentData ? consentData.consent : null;
}
function hasGivenConsent() {
  return hasCookie(CONSENT_COOKIE_NAME);
}
function isConsentGiven(type) {
  const consent = getConsentState();
  if (!consent) {
    return type === "essential";
  }
  return consent[type] === true;
}
async function acceptAllCookies(shouldLogClientInfo = true) {
  const consent = getDefaultConsentState();
  Object.keys(consent).forEach((key) => {
    consent[key] = true;
  });
  return setConsent(consent, shouldLogClientInfo);
}
async function rejectAllCookies(shouldLogClientInfo = true) {
  const consent = getDefaultConsentState();
  Object.keys(consent).forEach((key) => {
    if (key !== "essential") {
      consent[key] = false;
    }
  });
  return setConsent(consent, shouldLogClientInfo);
}
async function updateConsent(partialConsent, shouldLogClientInfo = false) {
  const current = getConsentState() || getDefaultConsentState();
  const updated = { ...current, ...partialConsent };
  return setConsent(updated, shouldLogClientInfo);
}
function removeConsent() {
  deleteCookie(CONSENT_COOKIE_NAME);
}
function getConsentSummary() {
  const consent = getConsentState() || getDefaultConsentState();
  const summary = {
    accepted: [],
    rejected: []
  };
  Object.entries(consent).forEach(([type, isAccepted]) => {
    const config = COOKIE_CONFIG[type];
    if (config) {
      if (isAccepted) {
        summary.accepted.push(config.name);
      } else if (!config.required) {
        summary.rejected.push(config.name);
      }
    }
  });
  return summary;
}
function exportConsentData() {
  const consentData = getConsent();
  if (!consentData) {
    return {
      status: "no_consent_recorded",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  return {
    status: "consent_recorded",
    ...consentData
  };
}
async function resetConsentDefaults() {
  const defaultConsent = getDefaultConsentState();
  return setConsent(defaultConsent);
}
const consentService = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  acceptAllCookies,
  exportConsentData,
  getConsent,
  getConsentState,
  getConsentSummary,
  hasGivenConsent,
  isConsentGiven,
  rejectAllCookies,
  removeConsent,
  resetConsentDefaults,
  setConsent,
  updateConsent
}, Symbol.toStringTag, { value: "Module" }));
const globalConsentState = reactive({
  isInitialized: false,
  consent: getDefaultConsentState(),
  hasUserConsented: false,
  showBanner: false
});
function initializeConsent() {
  if (globalConsentState.isInitialized) return;
  if (typeof document === "undefined") {
    globalConsentState.isInitialized = true;
    return;
  }
  const savedConsent = getConsentState();
  if (savedConsent) {
    globalConsentState.consent = savedConsent;
    globalConsentState.hasUserConsented = true;
    globalConsentState.showBanner = false;
  } else {
    globalConsentState.consent = getDefaultConsentState();
    globalConsentState.hasUserConsented = false;
    globalConsentState.showBanner = true;
  }
  globalConsentState.isInitialized = true;
}
function useCookies() {
  if (!globalConsentState.isInitialized) {
    initializeConsent();
  }
  const consent = computed(() => globalConsentState.consent);
  const hasUserConsented = computed(() => globalConsentState.hasUserConsented);
  const showBanner = computed(() => globalConsentState.showBanner);
  const isInitialized = computed(() => globalConsentState.isInitialized);
  const acceptAll = async () => {
    await acceptAllCookies(true);
    globalConsentState.consent = getConsentState();
    globalConsentState.hasUserConsented = true;
    globalConsentState.showBanner = false;
    return true;
  };
  const rejectAll = async () => {
    await rejectAllCookies(true);
    globalConsentState.consent = getConsentState();
    globalConsentState.hasUserConsented = true;
    globalConsentState.showBanner = false;
    return true;
  };
  const saveCustomConsent = async (customConsent) => {
    await setConsent(customConsent, true);
    globalConsentState.consent = getConsentState();
    globalConsentState.hasUserConsented = true;
    globalConsentState.showBanner = false;
    return true;
  };
  const toggleCookieType = async (type, value) => {
    const updated = { ...globalConsentState.consent, [type]: value };
    await updateConsent(updated, false);
    globalConsentState.consent = getConsentState();
    return true;
  };
  const isConsentGiven$1 = (type) => isConsentGiven(type);
  const showConsentBanner = () => {
    globalConsentState.showBanner = true;
  };
  const hideConsentBanner = () => {
    globalConsentState.showBanner = false;
  };
  const resetConsent = async () => {
    removeConsent();
    globalConsentState.consent = getDefaultConsentState();
    globalConsentState.hasUserConsented = false;
    globalConsentState.showBanner = true;
    return true;
  };
  const getConsentSummary$1 = () => getConsentSummary();
  const exportConsentData$1 = () => exportConsentData();
  return {
    // Estado
    consent,
    hasUserConsented,
    showBanner,
    isInitialized,
    // Métodos
    acceptAll,
    rejectAll,
    saveCustomConsent,
    toggleCookieType,
    isConsentGiven: isConsentGiven$1,
    showConsentBanner,
    hideConsentBanner,
    resetConsent,
    getConsentSummary: getConsentSummary$1,
    exportConsentData: exportConsentData$1,
    // Servicios subyacentes
    cookieService,
    consentService
  };
}
function loadGoogleAnalytics(googleAnalyticsId) {
  if (!isConsentGiven("analytics")) {
    console.log("Analytics deshabilitado: sin consentimiento");
    return;
  }
  if (!googleAnalyticsId) {
    console.warn("Google Analytics ID no configurado");
    return;
  }
  window["ga-disable-" + googleAnalyticsId] = !isConsentGiven("analytics");
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", /* @__PURE__ */ new Date());
  gtag("config", googleAnalyticsId, {
    anonymize_ip: true,
    // Anonimiza IPs para privacidad
    allow_google_signals: isConsentGiven("marketing"),
    allow_ad_personalization_signals: isConsentGiven("marketing")
  });
  window.gtag = gtag;
}
function loadFacebookPixel(pixelId) {
  if (!isConsentGiven("marketing")) {
    console.log("Facebook Pixel deshabilitado: sin consentimiento");
    return;
  }
  if (!pixelId) {
    console.warn("Facebook Pixel ID no configurado");
    return;
  }
  const script = document.createElement("script");
  script.innerHTML = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${pixelId}');
    fbq('track', 'PageView');
  `;
  document.head.appendChild(script);
  window.fbq = window.fbq || function() {
    (window.fbq.q = window.fbq.q || []).push(arguments);
  };
}
function loadHotjar(hotjarSiteId) {
  if (!isConsentGiven("analytics")) {
    console.log("Hotjar deshabilitado: sin consentimiento");
    return;
  }
  if (!hotjarSiteId) {
    console.warn("Hotjar Site ID no configurado");
    return;
  }
  window.hj = window.hj || function() {
    (window.hj.q = window.hj.q || []).push(arguments);
  };
  window.hjSettings = { hjid: hotjarSiteId, hjsv: 6 };
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://static.hotjar.com/c/hotjar-${hotjarSiteId}.js`;
  document.head.appendChild(script);
}
function loadMixpanel(mixpanelToken) {
  if (!isConsentGiven("analytics")) {
    console.log("Mixpanel deshabilitado: sin consentimiento");
    return;
  }
  if (!mixpanelToken) {
    console.warn("Mixpanel token no configurado");
    return;
  }
  window.mixpanel = window.mixpanel || [];
  window.mixpanel.push(["init", mixpanelToken]);
  const script = document.createElement("script");
  script.type = "text/javascript";
  script.async = true;
  script.src = "https://cdn.mxpnl.com/libs/mixpanel-latest.min.js";
  document.head.appendChild(script);
}
function loadClarity(clarityId) {
  if (!isConsentGiven("analytics")) {
    console.log("Clarity deshabilitado: sin consentimiento");
    return;
  }
  if (!clarityId) {
    console.warn("Clarity ID no configurado");
    return;
  }
  if (document.getElementById("clarity-script")) {
    return;
  }
  const script = document.createElement("script");
  script.id = "clarity-script";
  script.text = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${clarityId}")`;
  document.head.appendChild(script);
}
function loadRecaptcha(recaptchaKey, options = {}) {
  if (!recaptchaKey) {
    console.warn("reCAPTCHA key no configurada");
    return;
  }
  const script = document.createElement("script");
  script.src = `https://www.google.com/recaptcha/api.js?render=${recaptchaKey}`;
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);
  window.grecaptcha = window.grecaptcha || function() {
    console.warn("reCAPTCHA no está listo");
  };
}
function loadSentry(sentryDsn, environment = "production") {
  if (!isConsentGiven("analytics")) {
    console.log("Sentry deshabilitado: sin consentimiento");
    return;
  }
  if (!sentryDsn) {
    console.warn("Sentry DSN no configurado");
    return;
  }
  const script = document.createElement("script");
  script.src = "https://browser.sentry-cdn.com/7.0.0/bundle.min.js";
  script.crossOrigin = "anonymous";
  script.onload = () => {
    window.Sentry.init({
      dsn: sentryDsn,
      environment,
      tracesSampleRate: 0.1
    });
  };
  document.head.appendChild(script);
}
function initializeThirdPartyScripts(config = {}) {
  const {
    googleAnalyticsId = null,
    facebookPixelId = null,
    hotjarSiteId = null,
    mixpanelToken = null,
    recaptchaKey = null,
    sentryDsn = null,
    clarityId = null
  } = config;
  if (googleAnalyticsId) {
    loadGoogleAnalytics(googleAnalyticsId);
  }
  if (facebookPixelId) {
    loadFacebookPixel(facebookPixelId);
  }
  if (hotjarSiteId) {
    loadHotjar(hotjarSiteId);
  }
  if (mixpanelToken) {
    loadMixpanel(mixpanelToken);
  }
  if (recaptchaKey) {
    loadRecaptcha(recaptchaKey);
  }
  if (sentryDsn) {
    loadSentry(sentryDsn);
  }
  if (clarityId) {
    loadClarity(clarityId);
  }
  console.log("Scripts de terceros cargados según consentimiento");
}
const GA_ID = "G-670PPK6R47";
const _sfc_main$2 = {
  __name: "CookieBanner",
  __ssrInlineRender: true,
  setup(__props) {
    const { showBanner, isInitialized, consent } = useCookies();
    const hydrated = ref(false);
    const view = ref("main");
    const customConsent = ref(getDefaultConsentState());
    const expandedTypes = ref([]);
    const cookieTypes = computed(() => Object.values(COOKIE_CONFIG));
    const loadAnalyticsIfAllowed = () => {
      if (typeof window === "undefined" || window.gtag) return;
      if (consent.value.analytics) {
        initializeThirdPartyScripts({ googleAnalyticsId: GA_ID });
      }
    };
    onMounted(() => {
      hydrated.value = true;
      if (isInitialized.value) {
        customConsent.value = { ...getDefaultConsentState(), ...consent.value };
        loadAnalyticsIfAllowed();
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_RouterLink = resolveComponent("RouterLink");
      if (unref(showBanner) && hydrated.value) {
        ssrRenderTeleport(_push, (_push2) => {
          _push2(`<div class="fixed inset-0 z-40 transition-opacity bg-black/50"></div><div class="fixed z-50 max-w-2xl p-6 bg-white rounded-lg shadow-xl bottom-4 left-4 right-4 md:left-auto md:right-4"><header class="mb-4"><h2 class="text-lg font-bold text-gray-900">Gestión de Cookies</h2><p class="mt-2 text-sm text-gray-600"> Utilizamos cookies para mejorar tu experiencia en nuestro sitio. Puedes aceptar todas, rechazar todas o personalizar tu consentimiento. </p></header>`);
          if (view.value === "main") {
            _push2(`<article class="space-y-3"><button class="w-full px-4 py-2 font-medium text-white transition-colors bg-green-600 rounded-lg hover:bg-green-700"> Aceptar todas las cookies </button><button class="w-full px-4 py-2 font-medium text-gray-900 transition-colors bg-gray-200 rounded-lg hover:bg-gray-300"> Rechazar todas (excepto esenciales) </button><button class="w-full px-4 py-2 font-medium text-gray-900 transition-colors border border-gray-300 rounded-lg hover:bg-gray-50"> Personalizar </button></article>`);
          } else {
            _push2(`<!---->`);
          }
          if (view.value === "detailed") {
            _push2(`<ul class="space-y-4"><div class="space-y-3 overflow-y-auto max-h-64"><!--[-->`);
            ssrRenderList(cookieTypes.value, (cookieType) => {
              _push2(`<div class="p-4 transition-colors border border-gray-200 rounded-lg hover:bg-gray-50"><div class="flex items-start justify-between"><div class="flex-1"><label class="flex items-center cursor-pointer"><input type="checkbox"${ssrIncludeBooleanAttr(customConsent.value[cookieType.id]) ? " checked" : ""}${ssrIncludeBooleanAttr(cookieType.required) ? " disabled" : ""} class="w-4 h-4 text-blue-600 border-gray-300 rounded cursor-pointer disabled:opacity-50"><span class="ml-3 font-medium text-gray-900">${ssrInterpolate(cookieType.name)}</span>`);
              if (cookieType.required) {
                _push2(`<span class="inline-block px-2 py-1 ml-2 text-xs font-semibold text-red-800 bg-red-100 rounded"> Obligatoria </span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</label><p class="mt-1 text-sm text-gray-600 ml-7">${ssrInterpolate(cookieType.description)}</p>`);
              if (expandedTypes.value.includes(cookieType.id)) {
                _push2(`<div class="pt-3 mt-3 space-y-2 border-t border-gray-200 ml-7"><!--[-->`);
                ssrRenderList(cookieType.cookies, (cookie) => {
                  _push2(`<div class="p-2 text-xs text-gray-700 bg-gray-100 rounded"><p class="font-semibold">${ssrInterpolate(cookie.name)}</p><p class="text-gray-600">${ssrInterpolate(cookie.description)}</p><p class="mt-1 text-gray-500">Duración: ${ssrInterpolate(cookie.duration)}</p></div>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (cookieType.cookies && cookieType.cookies.length > 0) {
                _push2(`<button class="mt-2 text-xs font-medium text-blue-600 ml-7 hover:text-blue-800">${ssrInterpolate(expandedTypes.value.includes(cookieType.id) ? "Ocultar detalles" : "Ver detalles")}</button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div></div>`);
            });
            _push2(`<!--]--></div><div class="flex gap-3 pt-4 border-t border-gray-200"><button class="flex-1 px-4 py-2 font-medium text-gray-900 transition-colors border border-gray-300 rounded-lg hover:bg-gray-50"> Atrás </button><button class="flex-1 px-4 py-2 font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"> Guardar preferencias </button></div></ul>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`<footer class="pt-4 mt-4 text-xs text-gray-600 border-t border-gray-200"><p> Utilizamos cookies para mejorar tu experiencia. `);
          _push2(ssrRenderComponent(_component_RouterLink, {
            to: "/politica-privacidad",
            class: "font-medium text-blue-600 hover:text-blue-800"
          }, {
            default: withCtx((_, _push3, _parent2, _scopeId) => {
              if (_push3) {
                _push3(`Consulta nuestra política de privacidad`);
              } else {
                return [
                  createTextVNode("Consulta nuestra política de privacidad")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push2(` para más información sobre cómo usamos tus datos. </p></footer></div>`);
        }, "body", false, _parent);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/CookieBanner.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = {
  __name: "Main",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_RouterView = resolveComponent("RouterView");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
      _push(`<main class="px-5 md:px-20">`);
      _push(ssrRenderComponent(_component_RouterView, null, null, _parent));
      _push(`</main>`);
      _push(ssrRenderComponent(Footer, null, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/layouts/Main.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const SITE = {
  name: "Hospital Dr. Raúl Hernández",
  baseUrl: "https://hospitalhdr.com",
  defaultImage: "/images/nosotros/portada.jpg",
  defaultDescription: "Hospital privado 24 horas en León, Guanajuato. Especialidades médicas, emergencia, hospitalización y paquetes de maternidad. Atención profesional y tecnología médica."
};
const META = {
  inicio: {
    title: "Hospital Dr. Raúl Hernández | Atención Médica 24h en León, Guanajuato",
    description: "Hospital privado 24 horas en León, Guanajuato. Especialidades médicas, emergencia, hospitalización y paquetes de maternidad. Atención profesional y tecnología médica."
  },
  nosotros: {
    title: "Quiénes Somos | Hospital Dr. Raúl Hernández",
    description: "Conoce la historia, misión y valores del Hospital Dr. Raúl Hernández, institución de salud comprometida con la comunidad de León, Guanajuato."
  },
  servicios: {
    title: "Servicios Médicos | Hospital Dr. Raúl Hernández",
    description: "Explora nuestros servicios hospitalarios: paquetes de salud, cirugías, laboratorio, fisioterapia y más en León, Guanajuato."
  },
  lista: {
    title: "Directorio Médico | Hospital Dr. Raúl Hernández",
    description: "Encuentra al especialista que necesitas. Directorio completo de médicos del Hospital Dr. Raúl Hernández en León, Guanajuato."
  },
  // La página de detalle obtiene su título/descripción del médico cargado (override).
  detalle: {
    title: null,
    description: null
  },
  farmacia: {
    title: "Farmacia | Hospital Dr. Raúl Hernández",
    description: "Conoce nuestros medicamentos y productos disponibles en la farmacia del Hospital Dr. Raúl Hernández."
  },
  privacidad: {
    title: "Política de Privacidad | Hospital Dr. Raúl Hernández",
    description: "Conoce cómo el Hospital Dr. Raúl Hernández protege y trata tus datos personales."
  },
  terminos: {
    title: "Términos y Condiciones | Hospital Dr. Raúl Hernández",
    description: "Términos y condiciones de uso del sitio web del Hospital Dr. Raúl Hernández."
  },
  "not-found": {
    title: "Página No Encontrada | Hospital Dr. Raúl Hernández",
    description: "La página que buscas no existe o ha sido movida."
  }
};
function doctorMeta(doctor) {
  const nombre = `${doctor.gradoPrefijo ? doctor.gradoPrefijo + " " : ""}${doctor.nombre} ${doctor.apellido}`.trim();
  const especialidad = doctor.especialidad || "";
  return {
    title: `${nombre}${especialidad ? " | " + especialidad : ""} | ${SITE.name}`,
    description: `${nombre}, especialista en ${especialidad}, atiende en el Hospital Dr. Raúl Hernández, León, Guanajuato.`.slice(0, 160),
    image: doctor.imagenPerfil || SITE.defaultImage
  };
}
const overrides = ref({});
function setMetaOverrides(value) {
  overrides.value = { ...value };
}
function clearMetaOverrides() {
  overrides.value = {};
}
function getOrigin() {
  return typeof window !== "undefined" ? window.location.origin : SITE.baseUrl;
}
function setMetaContent(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attr, value);
  }
}
function toAbsolute(value) {
  return new URL(value, getOrigin()).href;
}
function useSeo() {
  const route = useRoute();
  function applyMeta() {
    if (typeof document === "undefined") {
      return;
    }
    const routeName = route.name;
    const meta = META[routeName] || META.inicio;
    const extra = overrides.value || {};
    const title = extra.title ?? meta.title;
    const description = extra.description ?? meta.description;
    const image = extra.image ?? meta.image ?? SITE.defaultImage;
    const url = toAbsolute(route.path);
    const imageUrl = toAbsolute(image);
    if (title) {
      document.title = title;
      setMetaContent('meta[property="og:title"]', "content", title);
      setMetaContent('meta[name="twitter:title"]', "content", title);
    }
    if (description) {
      setMetaContent('meta[name="description"]', "content", description);
      setMetaContent('meta[property="og:description"]', "content", description);
      setMetaContent('meta[name="twitter:description"]', "content", description);
    }
    setMetaContent('meta[property="og:url"]', "content", url);
    setMetaContent('link[rel="canonical"]', "href", url);
    setMetaContent('meta[property="og:image"]', "content", imageUrl);
    setMetaContent('meta[name="twitter:image"]', "content", imageUrl);
  }
  watch([() => route.fullPath, overrides], applyMeta, { immediate: true });
}
const _sfc_main = {
  __name: "App",
  __ssrInlineRender: true,
  setup(__props) {
    useSeo();
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$1, _attrs, null, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/App.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const routes = [
  {
    path: "/",
    name: "inicio",
    component: () => import("./assets/Home-B0R3AD1t.js")
  },
  {
    path: "/quienes-somos",
    name: "nosotros",
    component: () => import("./assets/Nosotros-D8o8vCCC.js")
  },
  {
    path: "/servicios",
    name: "servicios",
    component: () => import("./assets/ServiciosLaboratorio-BuNNQDGF.js")
  },
  {
    path: "/directorio-medico",
    name: "lista",
    component: () => import("./assets/DirectorioMedico-DvSap5Sq.js")
  },
  {
    path: "/directorio-medico/:slug",
    name: "detalle",
    component: () => import("./assets/Medicos-CJuNIf9c.js")
  },
  {
    path: "/farmacia",
    name: "farmacia",
    component: () => import("./assets/Farmacia-BnIv0ks8.js")
  },
  {
    path: "/politica-privacidad",
    name: "privacidad",
    component: () => import("./assets/PoliticaPrivacidad-Cr4vAdbd.js")
  },
  {
    path: "/terminos-condiciones",
    name: "terminos",
    component: () => import("./assets/TerminosCondiciones-wxGUdqPp.js")
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("./assets/NotFound-w9gnyGSC.js")
  }
];
function scrollBehavior(to, from) {
  if (to.name === "lista" && from.name === "detalle") {
    return false;
  }
  return { top: 0 };
}
function createAppRouter(history = createWebHistory()) {
  return createRouter({
    history,
    routes,
    scrollBehavior
  });
}
typeof window !== "undefined" ? createAppRouter() : null;
async function renderPage(url) {
  const router = createAppRouter(createMemoryHistory());
  router.push(url);
  await router.isReady();
  const app = createSSRApp(_sfc_main);
  app.use(router);
  return await renderToString(app);
}
const doctoresJson = /* @__PURE__ */ JSON.parse('[{"id":1,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Víctor Hugo","apellido":"Godinez Valdez","alias":"Víctor Godinez","slug":"victor-hugo-godinez-valdez","especialidad":"Cardiólogo y Médico Internista","especialidadCategoria":"Clínicas","consultorio":"111","cedula":"1234567","horario":"Lun – Vie: 9:00 – 14:00","imagen":"/images/directorio/dr-victor-hugo-godinez-valdez.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-victor-hugo-godinez-valdez.webp"},{"id":2,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Augusto","apellido":"Ramírez Solís","alias":"Augusto Ramírez","slug":"augusto-ramirez-solis","especialidad":"Cirugía Cardiovascular y Torácica / Angiología","especialidadCategoria":"Quirúrgicas","consultorio":"102","cedula":"2345678","horario":"Lun – Vie: 10:00 – 15:00","imagen":"/images/directorio/dr-augusto-ramirez-solis.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-augusto-ramirez-solis.webp"},{"id":3,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Jaime Alonso","apellido":"Velázquez Fuentes","alias":"Jaime Velázquez","slug":"jaime-alonso-velazquez-fuentes","especialidad":"Medicina Interna y Geriatría","especialidadCategoria":"Clínicas","consultorio":"140","cedula":"3456789","horario":"Mar – Sáb: 9:00 – 13:00","imagen":"/images/directorio/dr-jaime-alonso-velazquez-fuentes.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-jaime-alonso-velazquez-fuentes.webp"},{"id":4,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"José Luis","apellido":"Cruz Sánchez","alias":"José Cruz","slug":"jose-luis-cruz-sanchez","especialidad":"Pediatría","especialidadCategoria":"Clínicas","consultorio":"135","cedula":"4567890","horario":"Lun – Vie: 8:00 – 14:00","imagen":"/images/directorio/dr-jose-luis-cruz-sanchez.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-jose-luis-cruz-sanchez.webp"},{"id":5,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Santiago Ignacio","apellido":"Godínez Hernández","alias":"Santiago Godínez","slug":"santiago-ignacio-godinez-hernandez","especialidad":"Genética Médica","especialidadCategoria":"Diagnóstico","consultorio":"120","cedula":"5678901","horario":"Lun – Jue: 10:00 – 16:00","imagen":"/images/directorio/dr-santiago-ignacio-godinez-hernandez.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-santiago-ignacio-godinez-hernandez.webp"},{"id":6,"grado":"Doctora","gradoPrefijo":"Dra.","nombre":"Guadalupe Alejandra","apellido":"Uviña Quintero","alias":"Guadalupe Uviña","slug":"guadalupe-alejandra-uvina-quintero","especialidad":"Ginecología","especialidadCategoria":"Clínicas","consultorio":"141","cedula":"6789012","horario":"Lun – Vie: 9:00 – 15:00","imagen":"/images/directorio/dra-guadalupe-alejandra-uvina-quintero.webp","imagenPerfil":"/images/directorio/perfil/perfil-dra-guadalupe-alejandra-uvina-quintero.webp"},{"id":7,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Luis Arturo","apellido":"Castaldi Bermúdez","alias":"Luis Castaldi","slug":"luis-arturo-castaldi-bermudez","especialidad":"Ginecología","especialidadCategoria":"Clínicas","consultorio":"113","cedula":"7890123","horario":"Mar – Sáb: 10:00 – 15:00","imagen":"/images/directorio/dr-luis-arturo-castaldi-bermudez.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-luis-arturo-castaldi-bermudez.webp"},{"id":8,"grado":"Doctora","gradoPrefijo":"Dra.","nombre":"Laura","apellido":"Darynka","alias":"Laura Darynka","slug":"laura-darynka","especialidad":"Ginecología y Obstetricia","especialidadCategoria":"Clínicas","consultorio":"113","cedula":"8901234","horario":"Lun – Vie: 8:00 – 13:00","imagen":"/images/directorio/174x224.webp","imagenPerfil":"/images/directorio/perfil/perfil-174x224.webp"},{"id":9,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Juan Carlos","apellido":"Viveros","alias":"Juan Viveros","slug":"juan-carlos-viveros","especialidad":"Medicina Interna y Geriatría","especialidadCategoria":"Clínicas","consultorio":"131","cedula":"9012345","horario":"Lun – Vie: 9:00 – 14:00","imagen":"/images/directorio/dr-juan-carlos-viveros.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-juan-carlos-viveros.webp"},{"id":10,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Jorge Arturo","apellido":"Gutiérrez Vargas","alias":"Jorge Gutiérrez","slug":"jorge-arturo-gutierrez-vargas","especialidad":"Pediatría","especialidadCategoria":"Clínicas","consultorio":"106","cedula":"0123456","horario":"Mar – Sáb: 9:00 – 14:00","imagen":"/images/directorio/dr-jorge-arturo-gutierrez-vargas.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-jorge-arturo-gutierrez-vargas.webp"},{"id":11,"grado":"Doctora","gradoPrefijo":"Dra.","nombre":"Palmira","apellido":"Hernández Aguirre","alias":"Palmira Hernández","slug":"palmira-hernandez-aguirre","especialidad":"Neurología Pediátrica","especialidadCategoria":"Clínicas","consultorio":"137","cedula":"1122334","horario":"Lun – Vie: 10:00 – 15:00","imagen":"/images/directorio/dra-palmira-hernandez-aguirre.webp","imagenPerfil":"/images/directorio/perfil/perfil-dra-palmira-hernandez-aguirre.webp"},{"id":12,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Jaime Iván","apellido":"Bustamante García","alias":"Jaime Bustamante","slug":"jaime-ivan-bustamante-garcia","especialidad":"Otorrinolaringología","especialidadCategoria":"Clínicas","consultorio":"139","cedula":"2233445","horario":"Lun – Vie: 9:00 – 14:00","imagen":"/images/directorio/dr-jaime-ivan-bustamante-garcia.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-jaime-ivan-bustamante-garcia.webp"},{"id":13,"grado":"Doctora","gradoPrefijo":"Dra.","nombre":"Carolina","apellido":"Domínguez Meza","alias":"Carolina Domínguez","slug":"carolina-dominguez-meza","especialidad":"Otorrinolaringología / Cirugía de Cabeza y Cuello","especialidadCategoria":"Quirúrgicas","consultorio":"103","cedula":"3344556","horario":"Mar – Sáb: 10:00 – 16:00","imagen":"/images/directorio/dra-carolina-dominguez-meza.webp","imagenPerfil":"/images/directorio/perfil/perfil-dra-carolina-dominguez-meza.webp"},{"id":14,"grado":"Doctora","gradoPrefijo":"Dra.","nombre":"Fátima Irangani","apellido":"Cedillo Azuela","alias":"Fátima Cedillo","slug":"fatima-irangani-cedillo-azuela","especialidad":"Oftalmología","especialidadCategoria":"Clínicas","consultorio":"140","cedula":"4455667","horario":"Lun – Vie: 8:00 – 13:00","imagen":"/images/directorio/dra-fatima-irangani-cedillo-azuela.webp","imagenPerfil":"/images/directorio/perfil/perfil-dra-fatima-irangani-cedillo-azuela.webp"},{"id":15,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Roberto","apellido":"Ávila","alias":"Roberto Ávila","slug":"roberto-avila","especialidad":"Cirugía Gastroenterológica","especialidadCategoria":"Quirúrgicas","consultorio":"110","cedula":"5566778","horario":"Lun – Vie: 10:00 – 15:00","imagen":"/images/directorio/174x224.webp","imagenPerfil":"/images/directorio/perfil/perfil-174x224.webp"},{"id":16,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Raúl","apellido":"Hernández Centeno","alias":"Raúl Hernández","slug":"raul-hernandez-centeno","especialidad":"Gastroenterología y Cirugía de Mínima Invasión","especialidadCategoria":"Quirúrgicas","consultorio":"110","cedula":"6677889","horario":"Lun – Vie: 9:00 – 14:00","imagen":"/images/directorio/dr-raul-hernandez-centeno.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-raul-hernandez-centeno.webp"},{"id":17,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Ernesto","apellido":"Rodríguez Alvarado","alias":"Ernesto Rodríguez","slug":"ernesto-rodriguez-alvarado","especialidad":"Cirugía Gastroenterológica","especialidadCategoria":"Quirúrgicas","consultorio":"141","cedula":"7788990","horario":"Mar – Sáb: 9:00 – 14:00","imagen":"/images/directorio/dr-ernesto-rodriguez-alvarado.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-ernesto-rodriguez-alvarado.webp"},{"id":18,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Fernando","apellido":"Chico Carpizo","alias":"Fernando Chico","slug":"fernando-chico-carpizo","especialidad":"Traumatología y Ortopedia","especialidadCategoria":"Quirúrgicas","consultorio":"140","cedula":"8899001","horario":"Lun – Vie: 8:00 – 14:00","imagen":"/images/directorio/dr-fernando-chico-carpizo.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-fernando-chico-carpizo.webp"},{"id":19,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Francisco","apellido":"Cabrales García","alias":"Francisco Cabrales","slug":"francisco-cabrales-garcia","especialidad":"Traumatología y Ortopedia","especialidadCategoria":"Quirúrgicas","consultorio":"134","cedula":"9900112","horario":"Lun – Vie: 10:00 – 16:00","imagen":"/images/directorio/dr-francisco-cabrales-garcia.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-francisco-cabrales-garcia.webp"},{"id":20,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Gerardo","apellido":"Bautista Díaz","alias":"Gerardo Bautista","slug":"gerardo-bautista-diaz","especialidad":"Traumatología y Ortopedia","especialidadCategoria":"Quirúrgicas","consultorio":"139","cedula":"1011123","horario":"Mar – Sáb: 9:00 – 15:00","imagen":"/images/directorio/dr-gerardo-bautista-diaz.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-gerardo-bautista-diaz.webp"},{"id":21,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Ramón","apellido":"Rodríguez Padilla","alias":"Ramón Rodríguez","slug":"ramon-rodriguez-padilla","especialidad":"Traumatología y Ortopedia","especialidadCategoria":"Quirúrgicas","consultorio":"107","cedula":"1112234","horario":"Lun – Vie: 9:00 – 14:00","imagen":"/images/directorio/dr-ramon-rodriguez-padilla.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-ramon-rodriguez-padilla.webp"},{"id":22,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Valente","apellido":"Romero Rodríguez","alias":"Valente Romero","slug":"valente-romero-rodriguez","especialidad":"Traumatología / Cirugía de Cadera","especialidadCategoria":"Quirúrgicas","consultorio":"134","cedula":"1213345","horario":"Lun – Vie: 10:00 – 15:00","imagen":"/images/directorio/dr-valente-romero-rodriguez.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-valente-romero-rodriguez.webp"},{"id":23,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Aldo Iván","apellido":"Galván Linares","alias":"Aldo Galván","slug":"aldo-ivan-galvan-linares","especialidad":"Anatomopatología","especialidadCategoria":"Diagnóstico","consultorio":"141","cedula":"1314456","horario":"Lun – Vie: 8:00 – 14:00","imagen":"/images/directorio/dr-aldo-ivan-galvan-linares.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-aldo-ivan-galvan-linares.webp"},{"id":24,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Alberto Antonio","apellido":"González Bravo","alias":"Alberto González","slug":"alberto-antonio-gonzalez-bravo","especialidad":"Urología","especialidadCategoria":"Clínicas","consultorio":"118","cedula":"1415567","horario":"Mar – Sáb: 9:00 – 14:00","imagen":"/images/directorio/dr-alberto-antonio-gonzalez-bravo.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-alberto-antonio-gonzalez-bravo.webp"},{"id":25,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Benjamín","apellido":"Sánchez Trocino","alias":"Benjamín Sánchez","slug":"benjamin-sanchez-trocino","especialidad":"Cirugía Maxilofacial","especialidadCategoria":"Odontológicas","consultorio":"112","cedula":"1516678","horario":"Lun – Vie: 10:00 – 16:00","imagen":"/images/directorio/dr-benjamin-sanchez-trocino.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-benjamin-sanchez-trocino.webp"},{"id":26,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Jacinto Armando","apellido":"Díaz Acevedo","alias":"Jacinto Díaz","slug":"jacinto-armando-diaz-acevedo","especialidad":"Cirugía Maxilofacial","especialidadCategoria":"Odontológicas","consultorio":"112","cedula":"1617789","horario":"Mar – Sáb: 8:00 – 13:00","imagen":"/images/directorio/dr-jacinto-armando-diaz-acevedo.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-jacinto-armando-diaz-acevedo.webp"},{"id":27,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"José Alejandro","apellido":"Quintana","alias":"José Quintana","slug":"jose-alejandro-quintana","especialidad":"Cirujano Oncológico","especialidadCategoria":"Otra","consultorio":"133","cedula":"1718890","horario":"Lun – Vie: 9:00 – 15:00","imagen":"/images/directorio/dr-jose-alejandro-quintana.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-jose-alejandro-quintana.webp"},{"id":28,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Julio","apellido":"Torres Escamilla","alias":"Julio Torres","slug":"julio-torres-escamilla","especialidad":"Cirugía Cardiotorácica y Vascular Periférica","especialidadCategoria":"Quirúrgicas","consultorio":"142","cedula":"1819901","horario":"Lun – Vie: 8:00 – 14:00","imagen":"/images/directorio/dr-julio-torres-escamilla.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-julio-torres-escamilla.webp"},{"id":29,"grado":"Doctora","gradoPrefijo":"Dra.","nombre":"Nereida","apellido":"Cortez López","alias":"Nereida Cortez","slug":"nereida-cortez-lopez","especialidad":"Periodoncia","especialidadCategoria":"Odontológicas","consultorio":"112","cedula":"1920012","horario":"Mar – Sáb: 10:00 – 15:00","imagen":"/images/directorio/dra-nereida-cortez-lopez.webp","imagenPerfil":"/images/directorio/perfil/perfil-dra-nereida-cortez-lopez.webp"},{"id":30,"grado":"Doctora","gradoPrefijo":"Dra.","nombre":"Paulina","apellido":"Montaño Ascencio","alias":"Paulina Montaño","slug":"paulina-montano-ascencio","especialidad":"Radiología y Radiología Oncológica","especialidadCategoria":"Diagnóstico","consultorio":"108","cedula":"2021123","horario":"Lun – Vie: 9:00 – 14:00","imagen":"/images/directorio/dra-paulina-montano-ascencio.webp","imagenPerfil":"/images/directorio/perfil/perfil-dra-paulina-montano-ascencio.webp"},{"id":31,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Francisco José","apellido":"Castrejón Aivar","alias":"Francisco Castrejón","slug":"francisco-jose-castrejon-aivar","especialidad":"Cardiología","especialidadCategoria":"Clínicas","consultorio":"142","cedula":"2122234","horario":"Lun – Vie: 10:00 – 16:00","imagen":"/images/directorio/dr-francisco-jose-castrejon-aivar.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-francisco-jose-castrejon-aivar.webp"},{"id":32,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Francisco","apellido":"Vilches Durán","alias":"Francisco Vilches","slug":"francisco-vilches-duran","especialidad":"Radiología","especialidadCategoria":"Diagnóstico","consultorio":"109","cedula":"2223345","horario":"Lun – Vie: 8:00 – 13:00","imagen":"/images/directorio/dr-francisco-vilches-duran.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-francisco-vilches-duran.webp"},{"id":33,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Francisco Javier","apellido":"Mendoza Espinoza","alias":"Francisco Mendoza","slug":"francisco-javier-mendoza-espinoza","especialidad":"Alergia e Inmunología Clínica","especialidadCategoria":"Clínicas","consultorio":"103","cedula":"2324456","horario":"Mar – Sáb: 9:00 – 15:00","imagen":"/images/directorio/dr-francisco-javier-mendoza-espinoza.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-francisco-javier-mendoza-espinoza.webp"},{"id":34,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Francisco Javier","apellido":"Orta Montejano","alias":"Francisco Orta","slug":"francisco-javier-orta-montejano","especialidad":"Neurocirugía y Cirugía de Columna","especialidadCategoria":"Quirúrgicas","consultorio":"137","cedula":"2425567","horario":"Lun – Vie: 9:00 – 14:00","imagen":"/images/directorio/dr-francisco-javier-orta-montejano.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-francisco-javier-orta-montejano.webp"},{"id":35,"grado":"Licenciatura","gradoPrefijo":"Lic.","nombre":"Edna","apellido":"Hernández Sánchez","alias":"Edna Hernández","slug":"edna-hernandez-sanchez","especialidad":"Fisioterapia","especialidadCategoria":"Rehabilitación","consultorio":"143","cedula":"2526678","horario":"Lun – Vie: 8:00 – 14:00","imagen":"/images/directorio/lic-edna-hernandez-sanchez.webp","imagenPerfil":"/images/directorio/perfil/perfil-lic-edna-hernandez-sanchez.webp"},{"id":36,"grado":"Licenciatura","gradoPrefijo":"Lic.","nombre":"Fátima Teresa","apellido":"De La O García","alias":"Fátima De La O","slug":"fatima-teresa-de-la-o-garcia","especialidad":"Fisioterapia","especialidadCategoria":"Rehabilitación","consultorio":"143","cedula":"2627789","horario":"Mar – Sáb: 9:00 – 14:00","imagen":"/images/directorio/lic-fatima-teresa-de-la-o-garcia.webp","imagenPerfil":"/images/directorio/perfil/perfil-lic-fatima-teresa-de-la-o-garcia.webp"},{"id":37,"grado":"Licenciatura","gradoPrefijo":"Lic.","nombre":"Israel","apellido":"Rentería Troncoso","alias":"Israel Rentería","slug":"israel-renteria-troncoso","especialidad":"Fisioterapia","especialidadCategoria":"Rehabilitación","consultorio":"143","cedula":"2728890","horario":"Lun – Vie: 10:00 – 15:00","imagen":"/images/directorio/lic-israel-renteria-troncoso.webp","imagenPerfil":"/images/directorio/perfil/perfil-lic-israel-renteria-troncoso.webp"},{"id":38,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Jesús","apellido":"Estrada Hernández","alias":"Jesús Estrada","slug":"jesus-estrada-hernandez","especialidad":"Endoscopia Gastrointestinal","especialidadCategoria":"Diagnóstico","consultorio":"110","cedula":"2829901","horario":"Lun – Vie: 9:00 – 14:00","imagen":"/images/directorio/174x224.webp","imagenPerfil":"/images/directorio/perfil/perfil-174x224.webp"},{"id":39,"grado":"Doctora","gradoPrefijo":"Dra.","nombre":"Claudia Carolina","apellido":"Castellanos Cervantes","alias":"Claudia Castellanos","slug":"claudia-carolina-castellanos-cervantes","especialidad":"Nutrición Gerontológica","especialidadCategoria":"Rehabilitación","consultorio":"131","cedula":"2930012","horario":"Mar – Sáb: 8:00 – 13:00","imagen":"/images/directorio/dra-claudia-carolina-castellanos-cervantes.webp","imagenPerfil":"/images/directorio/perfil/perfil-dra-claudia-carolina-castellanos-cervantes.webp"},{"id":40,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Juan","apellido":"González","alias":"Juan González","slug":"juan-gonzalez","especialidad":"Medicina General","especialidadCategoria":"Clínicas","consultorio":"132","cedula":"3031123","horario":"Lun – Vie: 8:00 – 20:00","imagen":"/images/directorio/174x224.webp","imagenPerfil":"/images/directorio/perfil/perfil-174x224.webp"},{"id":41,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Israel","apellido":"Granados Armida","alias":"Israel Granados","slug":"israel-armida-granados","especialidad":"Nefrología","especialidadCategoria":"Clínicas","consultorio":"120","cedula":"3132234","horario":"Lun – Vie: 10:00 – 15:00","imagen":"/images/directorio/174x224.webp","imagenPerfil":"/images/directorio/perfil/perfil-174x224.webp"},{"id":42,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Javier","apellido":"Medrano","alias":"Javier Medrano","slug":"javier-medrano","especialidad":"Urología de Mínima Invasión","especialidadCategoria":"Clínicas","consultorio":"A - Ext. 113","cedula":"3233345","horario":"Lun – Vie: 9:00 – 14:00","imagen":"/images/directorio/174x224.webp","imagenPerfil":"/images/directorio/perfil/perfil-174x224.webp"},{"id":43,"grado":"Doctora","gradoPrefijo":"Dra.","nombre":"Alejandra","apellido":"Muñoz Valdivia","alias":"Alejandra Muñoz","slug":"alejandra-munoz-valdivia","especialidad":"Psiquiatría y Adicciones","especialidadCategoria":"Clínicas","consultorio":"133","cedula":"3334456","horario":"Mar – Sáb: 10:00 – 16:00","imagen":"/images/directorio/174x224.webp","imagenPerfil":"/images/directorio/perfil/perfil-174x224.webp"},{"id":44,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Jairo","apellido":"Barba","alias":"Jairo Barba","slug":"jairo-barba","especialidad":"Medicina General","especialidadCategoria":"Clínicas","consultorio":"104","cedula":"3435567","horario":"Lun – Vie: 8:00 – 20:00","imagen":"/images/directorio/174x224.webp","imagenPerfil":"/images/directorio/perfil/perfil-174x224.webp"},{"id":45,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Asael","apellido":"Palafox Cázarez","alias":"Asael Palafox","slug":"asael-palafox-cazarez","especialidad":"Oncología Clínica","especialidadCategoria":"Clínicas","consultorio":"114","cedula":"3536678","horario":"Lun – Vie: 9:00 – 15:00","imagen":"/images/directorio/dr-asael-palafox-cazarez.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-asael-palafox-cazarez.webp"},{"id":46,"grado":"Licenciatura","gradoPrefijo":"Lic.","nombre":"María Fernanda","apellido":"Guerrero Monjaraz","alias":"María Guerrero","slug":"maria-fernanda-guerrero-monjaraz","especialidad":"Fisioterapia","especialidadCategoria":"Rehabilitación","consultorio":"143","cedula":"3637789","horario":"Lun – Vie: 8:00 – 14:00","imagen":"/images/directorio/lic-maria-fernanda-guerrero-monjaraz.webp","imagenPerfil":"/images/directorio/perfil/perfil-lic-maria-fernanda-guerrero-monjaraz.webp"},{"id":47,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Juan Ángel","apellido":"Cibrián Delgado","alias":"Juan Cibrián","slug":"juan-angel-cibrian-delgado","especialidad":"Cardiología Clínica e Intervencionista","especialidadCategoria":"Clínicas","consultorio":"131","cedula":"3738890","horario":"Lun – Vie: 10:00 – 16:00","imagen":"/images/directorio/dr-juan-angel-cibrian-delgado.webp","imagenPerfil":"/images/directorio/perfil/perfil-dr-juan-angel-cibrian-delgado.webp"},{"id":48,"grado":"Doctor","gradoPrefijo":"Dr.","nombre":"Juan Carlos","apellido":"García Lino","alias":"Juan García","slug":"juan-carlos-garcia-lino","especialidad":"Cirugía Pediátrica","especialidadCategoria":"Quirúrgicas","consultorio":"102","cedula":"3839901","horario":"Mar – Sáb: 9:00 – 14:00","imagen":"/images/directorio/174x224.webp","imagenPerfil":"/images/directorio/perfil/perfil-174x224.webp"},{"id":49,"grado":"Licenciatura","gradoPrefijo":"Lic.","nombre":"Patricia","apellido":"Maldonado Valadez","alias":"Patricia Maldonado","slug":"patricia-maldonado-valadez","especialidad":"Nutrición Clínica","especialidadCategoria":"Rehabilitación","consultorio":"133","cedula":"3940012","horario":"Lun – Vie: 9:00 – 14:00","imagen":"/images/directorio/lic-patricia-maldonado-valadez.webp","imagenPerfil":"/images/directorio/perfil/perfil-lic-patricia-maldonado-valadez.webp"}]');
const doctores = doctoresJson;
const root = process.cwd();
const urlArg = process.argv.find((arg) => arg.startsWith("--url="));
const baseUrl = (urlArg ? urlArg.split("=")[1] : SITE.baseUrl).replace(/\/$/, "");
const STATIC_ROUTES = [
  { path: "/", name: "inicio" },
  { path: "/quienes-somos", name: "nosotros" },
  { path: "/servicios", name: "servicios" },
  { path: "/directorio-medico", name: "lista" },
  { path: "/farmacia", name: "farmacia" },
  { path: "/politica-privacidad", name: "privacidad" },
  { path: "/terminos-condiciones", name: "terminos" }
];
function readOrgJsonLd() {
  const orgPath = join(root, "resources", "structured-data", "hospital", "organization.json");
  if (!existsSync(orgPath)) {
    return "";
  }
  return readFileSync(orgPath, "utf8").trim();
}
function abs(u) {
  return new URL(u, baseUrl).href;
}
function physicianJsonLd(doctor) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: `${doctor.nombre} ${doctor.apellido}`.trim(),
    url: abs(`/directorio-medico/${doctor.slug}`),
    image: abs(doctor.imagenPerfil || SITE.defaultImage),
    telephone: "+52-477-714-1973",
    address: {
      "@type": "PostalAddress",
      streetAddress: "5 de Febrero 724",
      addressLocality: "León",
      addressRegion: "Guanajuato",
      postalCode: "37000",
      addressCountry: "MX"
    },
    worksFor: {
      "@type": "Hospital",
      name: SITE.name,
      url: abs("/")
    }
  };
  if (doctor.especialidad) {
    data.medicalSpecialty = doctor.especialidad;
    data.jobTitle = doctor.especialidad;
  }
  if (doctor.cedula) {
    data.identifier = {
      "@type": "PropertyValue",
      name: "Cédula profesional",
      value: doctor.cedula
    };
  }
  return data;
}
function breadcrumbJsonLd(doctor) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: abs("/") },
      { "@type": "ListItem", position: 2, name: "Directorio Médico", item: abs("/directorio-medico") },
      { "@type": "ListItem", position: 3, name: `${doctor.nombre} ${doctor.apellido}`.trim(), item: abs(`/directorio-medico/${doctor.slug}`) }
    ]
  };
}
function assetTags() {
  const manifestPath = join(root, "public", "build", "manifest.json");
  if (!existsSync(manifestPath)) {
    throw new Error(`${manifestPath} no existe. Ejecuta primero "vite build".`);
  }
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const appEntry = manifest["resources/js/app.js"];
  const cssEntry = manifest["resources/css/app.css"];
  const stylesheets = /* @__PURE__ */ new Set();
  if (appEntry?.css?.length) {
    appEntry.css.forEach((file) => stylesheets.add(`/build/${file}`));
  }
  if (cssEntry?.file) {
    stylesheets.add(`/build/${cssEntry.file}`);
  }
  const links = [...stylesheets].map((href) => `    <link rel="stylesheet" href="${href}">`).join("\n");
  const script = appEntry?.file ? `    <script type="module" crossorigin src="/build/${appEntry.file}"><\/script>` : "";
  return { links, script };
}
function buildHtml({ path, title, description, image, jsonldScripts, appHtml }) {
  const canonical = abs(path);
  const metaImage = abs(image);
  const jsonLd = [readOrgJsonLd(), ...jsonldScripts].filter(Boolean).map((s) => `        <script type="application/ld+json">${s}<\/script>`).join("\n");
  const { links, script } = assetTags();
  return `<!DOCTYPE html>
<html lang="es" class="scrollbar-thumb-azul-600 scrollbar-track-white" data-prerendered>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="author" content="${SITE.name}">
    <meta name="robots" content="index, follow">
    <meta name="description" content="${description}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${SITE.name}">
    <meta property="og:locale" content="es_MX">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${metaImage}">
    <meta property="og:url" content="${canonical}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${metaImage}">
    <meta name="apple-mobile-web-app-title" content="${SITE.name}">
    <link rel="canonical" href="${canonical}">
    <link rel="icon" type="image/png" href="/icons/favicon-96x96.png" sizes="96x96">
    <link rel="icon" type="image/svg+xml" href="/icons/favicon.svg">
    <link rel="shortcut icon" href="/icons/favicon.ico">
    <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png">
    <link rel="manifest" href="/icons/site.webmanifest">
${jsonLd}
${links}
${script}
    <title>${title}</title>
</head>
<body class="font-aeonik" id="app">
${appHtml}
</body>
</html>
`;
}
async function generate() {
  const routes2 = STATIC_ROUTES.map((route) => ({
    path: route.path,
    title: META[route.name]?.title ?? SITE.name,
    description: META[route.name]?.description ?? SITE.defaultDescription,
    image: SITE.defaultImage,
    jsonldScripts: []
  }));
  doctores.forEach((doctor) => {
    const meta = doctorMeta(doctor);
    routes2.push({
      path: `/directorio-medico/${doctor.slug}`,
      title: meta.title,
      description: meta.description,
      image: meta.image,
      jsonldScripts: [
        JSON.stringify(physicianJsonLd(doctor)),
        JSON.stringify(breadcrumbJsonLd(doctor))
      ]
    });
  });
  const outDir = join(root, "public", "prerendered");
  let generated = 0;
  for (const route of routes2) {
    const appHtml = await renderPage(route.path);
    const fullHtml = buildHtml({ ...route, appHtml });
    const relative = route.path === "/" ? "index.html" : `${route.path.replace(/^\/+/, "")}/index.html`;
    const dest = join(outDir, relative);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, fullHtml, "utf8");
    generated++;
  }
  console.log(`  [prerender] ${generated} páginas generadas en ${outDir.replace(root, ".")}`);
}
generate().catch((error) => {
  console.error("  [prerender] Error:", error);
  process.exit(1);
});
export {
  _export_sfc as _,
  doctorMeta as a,
  clearMetaOverrides as c,
  doctores as d,
  setMetaOverrides as s
};
