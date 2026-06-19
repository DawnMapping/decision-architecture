/* ════════════════════════════════════════════
   Decision Architecture — Main Script
   ════════════════════════════════════════════ */

'use strict';

/* ── SCROLL REVEAL ──────────────────────────── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ── PRISM BEAM ANIMATION ───────────────────── */
/* Prism is now section 1 — fires immediately (visible on load) */
function initPrismBeams() {
  const section = document.getElementById('s-prism');
  if (!section) return;

  const allPaths = section.querySelectorAll('.anim-path');
  allPaths.forEach(p => {
    const len = p.getTotalLength ? p.getTotalLength() : 600;
    p.style.strokeDasharray  = len;
    p.style.strokeDashoffset = len;
  });

  const obs = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();

    /* 1 — Input beam */
    const inputBeam = document.getElementById('beam-input');
    if (inputBeam) {
      const len = inputBeam.getTotalLength();
      inputBeam.style.strokeDasharray  = len;
      inputBeam.style.strokeDashoffset = len;
      inputBeam.style.transition = 'stroke-dashoffset 1.1s cubic-bezier(0.4,0,0.2,1)';
      setTimeout(() => { inputBeam.style.strokeDashoffset = '0'; }, 200);
    }

    /* 2 — Prism glow */
    setTimeout(() => {
      const prismGlow = document.getElementById('prism-glow');
      if (prismGlow) {
        prismGlow.style.transition = 'opacity 0.6s ease';
        prismGlow.style.opacity    = '1';
      }
    }, 900);

    /* 3 — Internal beams */
    const internalBeams = section.querySelectorAll('.beam-internal');
    internalBeams.forEach((b, i) => {
      const len = b.getTotalLength ? b.getTotalLength() : 100;
      b.style.strokeDasharray  = len;
      b.style.strokeDashoffset = len;
      setTimeout(() => {
        b.style.transition       = 'stroke-dashoffset 0.35s ease';
        b.style.strokeDashoffset = '0';
      }, 1100 + i * 40);
    });

    /* 4 — Output beams */
    const outputBeams = section.querySelectorAll('.beam-output');
    outputBeams.forEach((b, i) => {
      const len = b.getTotalLength ? b.getTotalLength() : 500;
      b.style.strokeDasharray  = len;
      b.style.strokeDashoffset = len;
      setTimeout(() => {
        b.style.transition       = 'stroke-dashoffset 0.85s cubic-bezier(0.2,0,0.3,1)';
        b.style.strokeDashoffset = '0';
      }, 1300 + i * 90);

      /* Labels */
      const labelId = b.dataset.label;
      if (labelId) {
        setTimeout(() => {
          const lbl = document.getElementById(labelId);
          if (lbl) {
            lbl.style.transition = 'opacity 0.5s ease';
            lbl.style.opacity    = '0.55';
          }
        }, 2000 + i * 90);
      }
    });

  }, { threshold: 0.05 }); /* low threshold — fires immediately on load */

  obs.observe(section);
}

/* ── NETWORK ANIMATION ──────────────────────── */
function initNetwork() {
  const section = document.getElementById('s-network');
  if (!section) return;

  const routes  = section.querySelectorAll('.net-route');
  const crosses = section.querySelectorAll('.net-cross');

  routes.forEach(r => {
    const len = r.getTotalLength ? r.getTotalLength() : 1400;
    r.style.strokeDasharray  = len;
    r.style.strokeDashoffset = len;
  });
  crosses.forEach(c => {
    const len = c.getTotalLength ? c.getTotalLength() : 300;
    c.style.strokeDasharray  = len;
    c.style.strokeDashoffset = len;
  });

  const obs = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();

    routes.forEach((r, i) => {
      setTimeout(() => {
        r.style.transition       = 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)';
        r.style.strokeDashoffset = '0';
      }, i * 80);
    });

    const nodes = section.querySelectorAll('.net-node');
    nodes.forEach((n, i) => {
      setTimeout(() => { n.classList.add('visible'); }, 800 + i * 35);
    });

    crosses.forEach((c, i) => {
      setTimeout(() => {
        c.style.transition       = 'stroke-dashoffset 0.55s ease';
        c.style.strokeDashoffset = '0';
      }, 1200 + i * 110);
    });

    const labels = section.querySelectorAll('.net-label');
    labels.forEach((l, i) => {
      setTimeout(() => { l.classList.add('visible'); }, 1500 + i * 55);
    });

  }, { threshold: 0.12 });

  obs.observe(section);
}

/* ── NODE AMBIENT PULSE ─────────────────────── */
function initNodePulse() {
  const pulseEls = document.querySelectorAll('.node-pulse-ring');
  if (!pulseEls.length) return;

  function triggerPulse(el) {
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = 'nodeRipple 1.8s ease-out forwards';
  }

  let idx = 0;
  setInterval(() => {
    triggerPulse(pulseEls[idx % pulseEls.length]);
    idx++;
  }, 700);
}

/* ── INIT ───────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initPrismBeams();
  initNetwork();
  initNodePulse();

  const ks = document.createElement('style');
  ks.textContent = `
    @keyframes nodeRipple {
      0%   { r: 4;  opacity: 0.7; }
      100% { r: 18; opacity: 0; }
    }
    .node-pulse-ring { fill: none; }
  `;
  document.head.appendChild(ks);
});
