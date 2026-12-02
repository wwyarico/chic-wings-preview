/* CHIC WINGS — Smooth Magnetic Full-Screen Scroll-Snap Controller */
(function () {
  function initSnap() {
    if (!document.documentElement.classList.contains('snap-page')) return;
    const sections = Array.from(document.querySelectorAll('.snap-section, .snap-footer-wrap'));
    if (!sections.length) return;

    const headerOffset = () => {
      const h = document.getElementById('cw-header') || document.querySelector('.site-header');
      return h ? Math.round(h.getBoundingClientRect().height) : 107;
    };

    // Sync exact measured header height to CSS variable so zero pixels of prev/next section leak
    function syncHeaderVar() {
      const hh = headerOffset();
      if (hh > 0) document.documentElement.style.setProperty('--header-h', hh + 'px');
    }
    syncHeaderVar();
    window.addEventListener('load', syncHeaderVar);
    window.addEventListener('resize', syncHeaderVar);
    window.addEventListener('cw:langchange', () => requestAnimationFrame(syncHeaderVar));
    const header = document.getElementById('cw-header');
    if (header && window.ResizeObserver) new ResizeObserver(syncHeaderVar).observe(header);
    const mobile = matchMedia('(max-width: 860px), (pointer: coarse) and (max-height: 560px) and (max-width: 1000px)');

    // Build minimalist right-side section indicator rail
    const rail = document.createElement('nav');
    rail.className = 'snap-rail';
    rail.setAttribute('aria-label', 'Page sections');
    const dots = sections.map((sec, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'snap-dot' + (idx === 0 ? ' active' : '');
      btn.setAttribute('data-label', sec.getAttribute('data-snap-label') || `0${idx + 1}`);
      btn.setAttribute('aria-label', sec.getAttribute('data-snap-label') || `Section ${idx + 1}`);
      btn.addEventListener('click', () => goTo(idx));
      rail.appendChild(btn);
      return btn;
    });
    document.body.appendChild(rail);

    let activeIdx = 0;
    let locked = false;
    let wheelAccum = 0;
    let wheelResetTimer = null;

    function updateRail(idx) {
      activeIdx = idx;
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }

    // Deterministically find the section currently occupying the viewport below the sticky header
    function getCurrentIndex() {
      const hh = headerOffset();
      const probe = hh + Math.min(140, (window.innerHeight - hh) * 0.28);
      for (let i = 0; i < sections.length; i++) {
        const r = sections[i].getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) return i;
      }
      let bestIdx = 0;
      let bestDist = Infinity;
      sections.forEach((sec, i) => {
        const d = Math.abs(sec.getBoundingClientRect().top - hh);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      });
      return bestIdx;
    }

    function finishSnap() {
      clearTimeout(goTo._t);
      document.documentElement.classList.remove('is-snapping');
      locked = false;
      wheelAccum = 0;
    }

    function goTo(idx) {
      const clamped = Math.max(0, Math.min(sections.length - 1, idx));
      syncHeaderVar();
      const hh = headerOffset();
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const rawTop = Math.round(window.scrollY + sections[clamped].getBoundingClientRect().top - hh);
      const targetTop = Math.max(0, Math.min(maxScroll, rawTop));
      const instant = matchMedia('(prefers-reduced-motion: reduce)').matches;

      locked = true;
      updateRail(clamped);

      if (instant) {
        window.scrollTo({ top: targetTop, behavior: 'instant' });
        finishSnap();
        return;
      }

      // Pause CSS mandatory snap strictly during JS smooth animation so Chromium never bounces mid-scroll
      document.documentElement.classList.add('is-snapping');
      window.scrollTo({ top: targetTop, behavior: 'smooth' });

      const onScrollEnd = () => {
        window.removeEventListener('scrollend', onScrollEnd);
        finishSnap();
      };
      window.addEventListener('scrollend', onScrollEnd, { once: true });

      clearTimeout(goTo._t);
      goTo._t = setTimeout(() => {
        window.removeEventListener('scrollend', onScrollEnd);
        finishSnap();
      }, 650);
    }

    // Track current visible section on manual / touch scroll
    let scrollSyncRaf = 0;
    window.addEventListener('scroll', () => {
      if (locked || scrollSyncRaf) return;
      scrollSyncRaf = requestAnimationFrame(() => {
        scrollSyncRaf = 0;
        const idx = getCurrentIndex();
        if (idx !== activeIdx) updateRail(idx);
      });
    }, { passive: true });

    // Check if an overlay (cart/search/menu) is open
    function overlayOpen() {
      const bd = document.getElementById('cw-backdrop');
      return bd && bd.classList.contains('open');
    }

    // Only take over a vertical gesture that began at the reading boundary.
    // Leave horizontal galleries, pinch zoom and scrolling inside tall panels native.
    let swipe = null;
    function endSwipe() { swipe = null; }
    document.addEventListener('touchstart', event => {
      endSwipe();
      if (!mobile.matches || overlayOpen() || event.touches.length !== 1 || window.visualViewport?.scale > 1) return;
      const panel = event.target.closest('.snap-section, .snap-footer-wrap');
      if (!panel || event.target.closest('input, select, textarea, [contenteditable="true"]')) return;
      const touch = event.touches[0];
      swipe = {
        x: touch.clientX, y: touch.clientY, index: sections.indexOf(panel), step: 0,
        atStart: panel.scrollTop <= 2,
        atEnd: panel.scrollHeight - panel.clientHeight - panel.scrollTop <= 2
      };
    }, { passive: true });
    document.addEventListener('touchmove', event => {
      if (!swipe) return;
      if (event.touches.length !== 1 || overlayOpen()) return endSwipe();
      const dx = event.touches[0].clientX - swipe.x;
      const dy = swipe.y - event.touches[0].clientY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 4) return;
      const step = Math.sign(dy);
      const next = swipe.index + step;
      if (Math.abs(dx) >= Math.abs(dy) || !(step > 0 ? swipe.atEnd : swipe.atStart) ||
          next < 0 || next >= sections.length || !event.cancelable) return endSwipe();
      event.preventDefault();
      swipe.step = Math.abs(dy) >= 24 ? step : 0;
    }, { passive: false });
    document.addEventListener('touchend', () => {
      if (swipe?.step && !locked) goTo(swipe.index + swipe.step);
      endSwipe();
    });
    document.addEventListener('touchcancel', endSwipe);

    // Desktop magnetic mouse-wheel snap (respects sections taller than viewport, e.g. final footer screen)
    window.addEventListener('wheel', (e) => {
      if (mobile.matches || overlayOpen()) return;
      if (Math.abs(e.deltaY) < 4) return;

      const curIdx = locked ? activeIdx : getCurrentIndex();
      if (!locked && curIdx !== activeIdx) updateRail(curIdx);

      const cur = sections[curIdx];
      const top = headerOffset();
      const rect = cur.getBoundingClientRect();
      const goingDown = e.deltaY > 0;

      // Allow internal scrolling inside sections taller than the viewport (e.g., Journal + Partners + Footer)
      if (goingDown && rect.bottom > window.innerHeight + 12) return;
      if (!goingDown && rect.top < top - 12) return;

      // At document boundaries, do not block
      if (goingDown && curIdx >= sections.length - 1) return;
      if (!goingDown && curIdx <= 0) return;

      e.preventDefault();
      if (locked) return;

      wheelAccum += e.deltaY;
      clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => { wheelAccum = 0; }, 140);

      if (Math.abs(wheelAccum) >= 20) {
        goTo(curIdx + (wheelAccum > 0 ? 1 : -1));
        wheelAccum = 0;
      }
    }, { passive: false });

    // Keyboard stepping
    window.addEventListener('keydown', (e) => {
      if (overlayOpen()) return;
      const tag = (e.target && e.target.tagName) || '';
      if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(tag)) return;
      const curIdx = locked ? activeIdx : getCurrentIndex();
      if (e.key === 'PageDown' || e.key === 'ArrowDown') {
        if (curIdx < sections.length - 1) {
          e.preventDefault();
          goTo(curIdx + 1);
        }
      } else if (e.key === 'PageUp' || e.key === 'ArrowUp') {
        if (curIdx > 0) {
          e.preventDefault();
          goTo(curIdx - 1);
        }
      }
    });

    // Update rail labels when language changes
    function syncLabels() {
      const lang = window.CW ? window.CW.getLang() : 'en';
      sections.forEach((sec, i) => {
        const lbl = lang === 'zh'
          ? (sec.getAttribute('data-snap-label-zh') || sec.getAttribute('data-snap-label'))
          : sec.getAttribute('data-snap-label');
        if (lbl) {
          dots[i].setAttribute('data-label', lbl);
          dots[i].setAttribute('aria-label', lbl);
        }
      });
    }
    syncLabels();
    window.addEventListener('cw:langchange', syncLabels);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSnap);
  else initSnap();
})();
