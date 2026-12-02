/* ==========================================================================
   CHIC WINGS — V1 MOTION ENHANCEMENTS
   1. Re-triggerable factory metric rolling count-up (rolls EVERY time you return!)
   2. Smooth spring-pop text & heading entrance reveals across all pages
   ========================================================================== */
(function () {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function bootMotion() {
    initRepeatableMetricRoll();
    initKineticTextPop();
  }

  /* 1. Re-triggerable Count-Up on 3 / 1,550 / 34,300 / 3.5M (Rolls every time section enters view!) */
  function initRepeatableMetricRoll() {
    if (prefersReduced || !('IntersectionObserver' in window)) return;
    const splits = Array.from(document.querySelectorAll('.factory-split'));
    if (!splits.length) return;

    const parseMetric = (raw) => {
      const s = raw.trim();
      if (s.endsWith('M')) {
        const val = parseFloat(s);
        return Number.isNaN(val) ? null : { target: val, decimals: 1, suffix: 'M', commas: false };
      }
      const num = parseInt(s.replace(/,/g, ''), 10);
      if (Number.isNaN(num)) return null;
      return { target: num, decimals: 0, suffix: '', commas: s.includes(',') };
    };

    const formatMetric = (val, spec) => {
      if (spec.decimals > 0) return val.toFixed(spec.decimals) + spec.suffix;
      const r = Math.round(val);
      return (spec.commas ? r.toLocaleString('en-US') : String(r)) + spec.suffix;
    };

    splits.forEach((section) => {
      const items = Array.from(section.querySelectorAll('.factory-facts dt')).map((el) => {
        const raw = el.getAttribute('data-target-metric') || el.textContent.trim();
        el.setAttribute('data-target-metric', raw);
        return { el, spec: parseMetric(raw), raw, raf: 0 };
      }).filter((x) => x.spec);

      if (!items.length) return;

      let wasVisible = false;

      const startRoll = () => {
        items.forEach((item, idx) => {
          cancelAnimationFrame(item.raf);
          const delay = idx * 90;
          const duration = item.spec.target <= 10 ? 700 : 1150;
          const t0 = performance.now() + delay;
          item.el.textContent = formatMetric(0, item.spec);

          const step = (now) => {
            if (now < t0) {
              item.raf = requestAnimationFrame(step);
              return;
            }
            const progress = Math.min(1, (now - t0) / duration);
            // Smooth easeOutQuart roll
            const eased = 1 - Math.pow(1 - progress, 4);
            const cur = item.spec.target * eased;
            item.el.textContent = progress >= 1 ? item.raw : formatMetric(cur, item.spec);
            if (progress < 1) {
              item.raf = requestAnimationFrame(step);
            }
          };
          item.raf = requestAnimationFrame(step);
        });
      };

      const resetZero = () => {
        items.forEach((item) => {
          cancelAnimationFrame(item.raf);
          item.el.textContent = formatMetric(0, item.spec);
        });
      };

      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
            if (!wasVisible) {
              wasVisible = true;
              startRoll();
            }
          } else if (!entry.isIntersecting) {
            // Left viewport completely: arm to roll again next time user returns!
            wasVisible = false;
            resetZero();
          }
        });
      }, { threshold: [0, 0.25] });

      io.observe(section);
    });
  }

  /* 2. Refined Spring-Pop Text & Content Entrance Across All Pages */
  function initKineticTextPop() {
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    const selectors = [
      '.section-title > *',
      '.story-copy > *',
      '#factories .plant-grid article',
      '.brand-stories header > *',
      '.brand-story-grid a',
      '.buying > div > *',
      '.answers details',
      '.factory-facts dd',
      '.blog-card',
      '.cert-card',
      '.product-card',
      '.pdp-info > *',
      '.panel-card h2, .panel-card h3'
    ];

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

    const bindTargets = () => {
      const parentIdx = new Map();
      document.querySelectorAll(selectors.join(',')).forEach((el) => {
        if (el.classList.contains('cw-pop') || el.closest('.hero, .page-hero')) return;
        const p = el.parentElement || document.body;
        const n = parentIdx.get(p) || 0;
        parentIdx.set(p, n + 1);
        el.classList.add('cw-pop');
        el.style.setProperty('--pop-delay', Math.min(n * 65, 320) + 'ms');
        io.observe(el);
      });
    };

    bindTargets();

    // Catch dynamically rendered catalog / PDP / blog / account / certificate content
    const main = document.querySelector('main');
    if (main) {
      const mo = new MutationObserver(() => bindTargets());
      mo.observe(main, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootMotion);
  else bootMotion();
})();
