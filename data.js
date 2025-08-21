/* =======================================================
   data.js — Hotspots + Botones con estilo por botón
   ======================================================= */

/* ===== HOTSPOTS (ejemplo, edítalos si quieres) ===== */
window.HOTSPOTS = [
  {
    x: 71.8, y: 44.2, n: 1,
    title: "Acciones generales módulo cuentas ABT:",
    text: "Se encuentra un campo de búsqueda el cual filtra según los parámetros insertados, se tiene el botón de exportar el cual permite descargar el listado de las cuentas ABT registradas en el sistema en diferentes formatos."
  },
  {
    x: 96.9, y: 56.5, n: 2,
    title: "Acciones cuentas ABT:",
    text: "Estas acciones permiten gestionar una cuenta ABT seleccionada, se tiene el botón para gestionar el perfil, botón de edición, botón de eliminación y opciones para establecer la contraseña del cliente y activar la cuenta."
  },
];

/* ===== BOTONES (ahora con estilo por botón) =====
   Campos de style (todos opcionales):
   style: {
     bg: "#RRGGBB" | "transparent" | "rgba(...)",  // color de fondo
     bgOpacity: 0..1,                               // opacidad SOLO del fondo (si bg es hex)
     textColor: "#000" | "white",                   // color del texto
     borderColor: "#ccc" | "transparent",           // color del borde
     width: 150, height: 28,                        // número = px, string = usa tal cual
     padding: "0.5rem 1rem",                        // padding
     fontSize: 12, fontWeight: 600,                 // tipografía (número=px)
     radius: 200,                                   // border-radius en px
     shadow: true | false | "0 4px 12px rgba(0,0,0,.15)",  // sombra
     backdropBlur: 14                               // desenfoque (px) para fondos semitransparentes
   }
*/
window.BUTTONS = [
  {
    x: 95, y: 95,
    label: "Manual",
    href: "manuales/MANUAL SIR Gestión ABT.pdf",
    target: "blank",
    // Puedes mantener variant/size si quieres estilos base y luego override con style:
    variant: "ghost",
    // Estilo específico SOLO para este botón
    style: {
      bg: "#ffffff",
      bgOpacity: 0.75,
      textColor: "#0b1220",
      borderColor: "#d9dfea",
      width: 90,
      height: 32,
      fontSize: 12,
      fontWeight: 600,
      radius: 200,
      shadow: "0 12px 36px rgba(0,0,0,.12)",
      backdropBlur: 14
    }
  },
  {
    x: 87.2, y: 56.7, // Movimientos
    label: "+",
    href: "https://wilvar88.github.io/SIR-Cuentas-Movimientos/",
    target: "self",
    // Si quieres totalmente transparente, puedes usar la variante 'transparent'
    // (ojo: pone background transparente con !important)
    variant: "transparent",
    style: {
      // Como usamos la variante 'transparent', NO pongas bg aquí.
      bg: "#ffffff",
      bgOpacity: 0,
      textColor: "#ffffff36",
      width: 40,
      height: 28,
      fontSize: 12,
      fontWeight: 600,
      radius: 200,
      shadow: false,           // sin sombra
      borderColor: "transparent"
    }
  },
{
    x: 8.5, y: 58.4, // Perfiles
    label: "+",
    href: "https://wilvar88.github.io/SIR-Gesti-n-ABT-Perfiles/",
    target: "self",
    // Si quieres totalmente transparente, puedes usar la variante 'transparent'
    // (ojo: pone background transparente con !important)
    variant: "transparent",
    style: {
      // Como usamos la variante 'transparent', NO pongas bg aquí.
      bg: "#ffffff",
      bgOpacity: 0,
      textColor: "#ffffff36",
      width: 50,
      height: 28,
      fontSize: 12,
      fontWeight: 600,
      radius: 200,
      shadow: false,           // sin sombra
      borderColor: "transparent"
    }
  }
];

/* =======================================================
   RENDER
   ======================================================= */
(function () {
  const hotspotLayer = document.getElementById('hotspots');
  const actionsLayer = document.getElementById('actions');
  const board = document.getElementById('board');

  if (!hotspotLayer || !actionsLayer || !board) {
    console.warn('[data.js] Falta #hotspots, #actions o #board.');
    return;
  }

  // Utilidad para escapar texto simple
  const escapeHTML = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Hex → rgba(r,g,b,alpha)
  function hexToRgba(hex, alpha = 1) {
    if (!hex || typeof hex !== 'string') return null;
    let h = hex.replace('#', '').trim();
    if (![3,6].includes(h.length)) return null;
    if (h.length === 3) {
      h = h.split('').map(ch => ch + ch).join('');
    }
    const num = parseInt(h, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
  }

  // Convierte número → "px", deja strings tal cual
  const px = (val) => (typeof val === 'number' ? `${val}px` : val);

  // Aplica estilo por botón (inline)
  function applyButtonStyle(el, style = {}) {
    if (!style || typeof style !== 'object') return;

    // Fondo con opacidad de solo fondo
    if (style.bg) {
      if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(style.bg) && typeof style.bgOpacity === 'number') {
        const rgba = hexToRgba(style.bg, style.bgOpacity);
        if (rgba) el.style.background = rgba;
      } else {
        el.style.background = style.bg; // rgba(), transparent, hsl(), etc.
      }
    } else if (typeof style.bgOpacity === 'number') {
      // Si solo dan opacidad pero no color (poco común), ignora: no hay base a la cual aplicarla
    }

    if (style.textColor)   el.style.color = style.textColor;
    if (style.borderColor) el.style.borderColor = style.borderColor;

    if (style.width)       el.style.width = px(style.width);
    if (style.height)      el.style.height = px(style.height);
    if (style.padding)     el.style.padding = style.padding;

    if (style.fontSize)    el.style.fontSize = px(style.fontSize);
    if (style.fontWeight)  el.style.fontWeight = String(style.fontWeight);

    if (style.radius != null) el.style.borderRadius = px(style.radius);

    if (style.shadow === false) {
      el.style.boxShadow = 'none';
    } else if (typeof style.shadow === 'string') {
      el.style.boxShadow = style.shadow;
    }

    if (typeof style.backdropBlur === 'number') {
      el.style.backdropFilter = `blur(${style.backdropBlur}px)`;
      el.style.webkitBackdropFilter = `blur(${style.backdropBlur}px)`;
    }
  }

  /* ---- Hotspots ---- */
  (window.HOTSPOTS || []).forEach((h, idx) => {
    const btn = document.createElement('button');
    btn.className = 'hotspot';
    btn.style.left = (typeof h.x === 'number' ? `${h.x}%` : h.x);
    btn.style.top  = (typeof h.y === 'number' ? `${h.y}%` : h.y);
    btn.setAttribute('aria-label', (h.title || `Punto ${h.n ?? idx + 1}`));
    btn.setAttribute('type', 'button');

    if (h.align) btn.dataset.align = h.align;
    if (h.vpos)  btn.dataset.vpos  = h.vpos;

    const num = document.createElement('span');
    num.className = 'num';
    num.textContent = (h.n ?? idx + 1);

    const tip = document.createElement('div');
    tip.className = 'tip';

    if (h.title) {
      const h3 = document.createElement('h3');
      h3.innerHTML = escapeHTML(h.title);
      tip.appendChild(h3);
    }
    if (h.text) {
      const p = document.createElement('p');
      p.innerHTML = escapeHTML(h.text);
      tip.appendChild(p);
    }
    if (h.link && h.link.href) {
      const a = document.createElement('a');
      a.className = 'tip-link';
      a.textContent = h.link.label || 'Abrir';
      a.href = h.link.href;
      a.target = (h.link.target === 'self') ? '_self' : '_blank';
      a.rel = a.target === '_blank' ? 'noopener noreferrer' : '';
      tip.appendChild(a);
    }

    btn.appendChild(num);
    btn.appendChild(tip);
    hotspotLayer.appendChild(btn);
  });

  /* ---- Botones flotantes ---- */
  (window.BUTTONS || []).forEach((b) => {
    const a = document.createElement('a');

    // Clases base + opcionales
    a.className = ['action-btn', b.variant || '', b.size || ''].join(' ').trim();

    a.style.left = (typeof b.x === 'number' ? `${b.x}%` : b.x);
    a.style.top  = (typeof b.y === 'number' ? `${b.y}%` : b.y);

    a.textContent = b.label || 'Acción';
    a.href = b.href || '#';
    a.target = (b.target === 'self') ? '_self' : '_blank';
    a.rel = a.target === '_blank' ? 'noopener noreferrer' : '';

    // Aplicar estilo por botón (después de clases para que sobrescriba)
    applyButtonStyle(a, b.style);

    actionsLayer.appendChild(a);
  });

  /* ---- (Opcional) Visor de coordenadas (#coords) ---- */
  const coords = document.getElementById('coords');
  if (coords) {
    let show = false;
    const updateCoords = (ev) => {
      if (!show) return;
      const rect = board.getBoundingClientRect();
      const x = ((ev.clientX - rect.left) / rect.width) * 100;
      const y = ((ev.clientY - rect.top)  / rect.height) * 100;
      coords.textContent = `x:${x.toFixed(1)}%  y:${y.toFixed(1)}%`;
    };
    board.addEventListener('mousemove', updateCoords);
    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'e') {
        show = !show;
        coords.hidden = !show;
      }
    });
  }
})();
