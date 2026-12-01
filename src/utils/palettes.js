// src/utils/palettes.js

// 1. Diccionario con los colores exactos (convertidos de RGB a HEX)
const COLOR_MAP = {
  // Lista oficial de colores para los usuarios
  dorado: "#c9a200",
  rosa: "#d16d8a",
  negro: "#1f1f1f",
  azul: "#2f6fd6",
  verde: "#2e9b6b",
  violeta: "#7b4fd1",
  blanco: "#374151", // Nota: el RGB corresponde a un gris oscuro/pizarra
  crema: "#9a7b4f",
  piedra: "#57534e",
  pizarra: "#334155",
  "azul marino": "#1e3a5f",
  azulmarino: "#1e3a5f",

  // Alias en inglés y otros comunes
  gold: "#c9a200",
  yellow: "#c9a200",
  amber: "#c9a200",

  rose: "#d16d8a",
  pink: "#d16d8a",

  black: "#1f1f1f",
  dark: "#1f1f1f",

  blue: "#2f6fd6",
  sky: "#2f6fd6",

  green: "#2e9b6b",
  emerald: "#2e9b6b",
  teal: "#2e9b6b",

  violet: "#7b4fd1",
  purple: "#7b4fd1",
  indigo: "#7b4fd1",

  white: "#374151",
  slate: "#334155",

  cream: "#9a7b4f",
  brown: "#9a7b4f",
  stone: "#57534e",

  navy: "#1e3a5f",
};

// 2. Normalizador: decide si es un Hex válido o busca en el diccionario
function resolveColor(input) {
  if (!input) return "#2f6fd6"; // Fallback: azul

  const str = String(input).trim().toLowerCase();

  if (COLOR_MAP[str]) {
    return COLOR_MAP[str];
  }

  let hex = str.replace("#", "");
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  }
  if (hex.length === 6 && /^[0-9a-f]{6}$/.test(hex)) {
    return `#${hex}`;
  }

  return "#2f6fd6";
}

// 3. Utilidades de color
function hexToRgb(hex) {
  const h = resolveColor(hex).replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

function rgbToHex({ r, g, b }) {
  const to = (n) => n.toString(16).padStart(2, "0");
  return `#${to(r)}${to(g)}${to(b)}`;
}

// Calcula la luminancia relativa según la norma WCAG
function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const channel = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

// 👇 ACÁ ESTÁ LA MAGIA DEL CONTRASTE PERFECTO 👇
function getReadableTextColor(hex) {
  const lum = relativeLuminance(hex);

  // Calculamos el contraste con blanco puro (#ffffff)
  const contrastWhite = 1.05 / (lum + 0.05);

  // Calculamos el contraste con un gris muy oscuro (#111827 - gray-900)
  const contrastDark = (lum + 0.05) / (relativeLuminance("#111827") + 0.05);

  // Si el blanco contrasta más o igual, usamos blanco. Si no, usamos el gris oscuro.
  return contrastWhite >= contrastDark ? "#ffffff" : "#111827";
}

function shade(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  const mix = (v) => {
    if (amount >= 0) return Math.round(v + (255 - v) * amount);
    return Math.round(v * (1 + amount));
  };
  return rgbToHex({ r: mix(r), g: mix(g), b: mix(b) });
}

// 4. Función exportada que genera la paleta completa
export function buildBrandPalette(brandColor) {
  const brand = resolveColor(brandColor);
  const brandDark = shade(brand, -0.2);
  const brandLight = shade(brand, 0.9);

  // Acá obtenemos el color perfecto (blanco o gris oscuro)
  const onBrand = getReadableTextColor(brand);

  return {
    brand,
    brandDark,
    brandLight,
    onBrand,
    cssVars: {
      "--brand": brand,
      "--brand-dark": brandDark,
      "--brand-light": brandLight,
      "--on-brand": onBrand,
    },
  };
}

// 5. Función por si necesitás aplicarlo directo al documentElement
export function applyBrandPalette(brandColor) {
  const palette = buildBrandPalette(brandColor);
  const root = document.documentElement;
  Object.entries(palette.cssVars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  return palette;
}
