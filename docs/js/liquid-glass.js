/**
 * AinanPlayer Official Website - Liquid Glass Optical & Interaction Engine
 *
 * Implements:
 * 1. Procedural SDF Rounded-Lens Displacement Map + Chromatic Dispersion SVG filters
 *    so Chromium/Edge bends live DOM content behind glass pills & thumbs with RGB rim dispersion.
 * 2. Pointer-reactive caustic specular sheen + subtle elastic pull physics on Liquid Glass buttons/cards.
 * 3. Sliding Magnifying Lens indicator for the floating header nav pill, Showcase tabs, and Download tabs.
 * 4. Interactive "Slide to Explore" Liquid Glass capsule slider with spring velocity squash-and-stretch.
 */
(function () {
  'use strict';

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. Procedural Rounded-Rectangle SDF Displacement Map (RGB-encoded normals)
     R channel = horizontal refraction vector (0..255, 128 = 0)
     G channel = vertical refraction vector (0..255, 128 = 0)
     Generates convex glass bezel profile (Apple Liquid Glass curved rim)
     -------------------------------------------------------------------------- */
  function createLensDisplacementDataUrl(width, height, radius, bezelRatio) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    const img = ctx.createImageData(width, height);
    const data = img.data;
    const halfW = width * 0.5;
    const halfH = height * 0.5;
    const r = Math.min(radius, halfW, halfH);
    const bx = halfW - r;
    const by = halfH - r;
    const bezel = Math.max(4, Math.min(halfW, halfH) * bezelRatio);

    for (let y = 0; y < height; y++) {
      const py = y + 0.5 - halfH;
      const ay = Math.abs(py);
      const qy = ay - by;

      for (let x = 0; x < width; x++) {
        const px = x + 0.5 - halfW;
        const ax = Math.abs(px);
        const qx = ax - bx;

        // Signed distance to rounded box boundary (negative inside)
        const ox = Math.max(qx, 0);
        const oy = Math.max(qy, 0);
        const outsideDist = Math.hypot(ox, oy);
        const insideDist = Math.min(Math.max(qx, qy), 0);
        const sdf = outsideDist + insideDist - r;

        let dx = 0;
        let dy = 0;

        if (sdf < 0) {
          const distFromEdge = -sdf;
          if (distFromEdge < bezel) {
            // Smooth convex glass refraction profile: strongest bending near rim, flat in center
            const t = 1 - distFromEdge / bezel; // 0 at inner bezel -> 1 at outer rim
            const bend = Math.pow(t, 2.2) * (1 - 0.12 * t);

            // Inward-pointing surface normal of rounded box
            let nx = 0;
            let ny = 0;
            if (qx > 0 && qy > 0) {
              const len = Math.hypot(qx, qy) || 1;
              nx = (px >= 0 ? 1 : -1) * (qx / len);
              ny = (py >= 0 ? 1 : -1) * (qy / len);
            } else if (qx > qy) {
              nx = px >= 0 ? 1 : -1;
            } else {
              ny = py >= 0 ? 1 : -1;
            }

            // Plus subtle global dome magnification
            dx = nx * bend * 0.92 + (px / halfW) * 0.08;
            dy = ny * bend * 0.92 + (py / halfH) * 0.08;
          } else {
            // Gentle central magnifying dome
            dx = (px / halfW) * 0.06;
            dy = (py / halfH) * 0.06;
          }
        }

        const idx = (y * width + x) * 4;
        data[idx] = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL('image/png');
  }

  function injectOpticalSvgFilters() {
    if (document.getElementById('lg-optical-svg')) return;

    // Detect Chromium (supports SVG filter inside backdrop-filter natively on GPU)
    const isChromium = !!window.chrome || /Edg\/|Chrome\//.test(navigator.userAgent);
    const isFirefox = /Firefox\//.test(navigator.userAgent);
    if (!isChromium || isFirefox || prefersReducedMotion()) {
      return;
    }

    const pillMap = createLensDisplacementDataUrl(220, 64, 32, 0.44);
    const lensMap = createLensDisplacementDataUrl(128, 72, 36, 0.58);
    const cardMap = createLensDisplacementDataUrl(180, 140, 22, 0.22);
    if (!pillMap || !lensMap || !cardMap) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('id', 'lg-optical-svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:fixed;width:0;height:0;pointer-events:none;opacity:0;';

    // Build chromatic dispersion displacement filter (separates R / G / B scales slightly for rainbow glass rim)
    const buildChromaticFilter = (id, href, scaleR, scaleG, scaleB) => `
      <filter id="${id}" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feImage href="${href}" preserveAspectRatio="none" result="dispMap"/>
        <feDisplacementMap in="SourceGraphic" in2="dispMap" scale="${scaleR}" xChannelSelector="R" yChannelSelector="G" result="dispR"/>
        <feColorMatrix in="dispR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="redCh"/>
        <feDisplacementMap in="SourceGraphic" in2="dispMap" scale="${scaleG}" xChannelSelector="R" yChannelSelector="G" result="dispG"/>
        <feColorMatrix in="dispG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="greenCh"/>
        <feDisplacementMap in="SourceGraphic" in2="dispMap" scale="${scaleB}" xChannelSelector="R" yChannelSelector="G" result="dispB"/>
        <feColorMatrix in="dispB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blueCh"/>
        <feBlend in="redCh" in2="greenCh" mode="screen" result="rg"/>
        <feBlend in="rg" in2="blueCh" mode="screen"/>
      </filter>`;

    svg.innerHTML = `<defs>
      ${buildChromaticFilter('lg-pill-filter', pillMap, 18, 15, 12)}
      ${buildChromaticFilter('lg-lens-filter', lensMap, 28, 23, 18)}
      <filter id="lg-card-filter" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feImage href="${cardMap}" preserveAspectRatio="none" result="dispMap"/>
        <feDisplacementMap in="SourceGraphic" in2="dispMap" scale="11" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>`;

    document.body.appendChild(svg);
    document.documentElement.classList.add('lg-svg-refract');
  }

  /* --------------------------------------------------------------------------
     2. Pointer Caustic Glare & Magnetic Liquid Pull Physics
     -------------------------------------------------------------------------- */
  function attachSpecularAndPull() {
    const reduced = prefersReducedMotion();

    document.querySelectorAll('.lg-specular').forEach((el) => {
      const pullStrength = parseFloat(el.getAttribute('data-lg-pull') || '0');

      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        el.style.setProperty('--mx', `${relX.toFixed(1)}px`);
        el.style.setProperty('--my', `${relY.toFixed(1)}px`);
        el.style.setProperty('--glare-op', '1');

        if (pullStrength > 0 && !reduced) {
          const nx = relX / rect.width - 0.5;
          const ny = relY / rect.height - 0.5;
          const tx = nx * pullStrength;
          const ty = ny * pullStrength;
          const sx = 1 + Math.abs(nx) * 0.025;
          const sy = 1 + Math.abs(ny) * 0.025;
          el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
        }
      });

      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--glare-op', '0');
        if (pullStrength > 0) {
          el.style.transform = '';
        }
      });

      if (pullStrength > 0 && !reduced) {
        el.addEventListener('pointerdown', () => {
          el.style.transform = 'scale(0.965)';
        });
        el.addEventListener('pointerup', () => {
          el.style.transform = '';
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Floating Header Nav Pill Lens
     -------------------------------------------------------------------------- */
  function initHeaderNavPill() {
    const pill = document.getElementById('lgNavPill');
    const lens = document.getElementById('lgNavLens');
    if (!pill || !lens) return;

    const links = Array.from(pill.querySelectorAll('.lg-nav-item'));
    if (!links.length) return;

    let activeLink = null;

    const moveLensTo = (target, visible = true) => {
      if (!target) {
        lens.style.opacity = '0';
        return;
      }
      const pillRect = pill.getBoundingClientRect();
      const rect = target.getBoundingClientRect();
      const x = rect.left - pillRect.left - 4;
      lens.style.width = `${rect.width}px`;
      lens.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      lens.style.opacity = visible ? '1' : '0';
    };

    links.forEach((link) => {
      link.addEventListener('mouseenter', () => moveLensTo(link, true));
      link.addEventListener('focus', () => moveLensTo(link, true));
    });

    pill.addEventListener('mouseleave', () => {
      if (activeLink) moveLensTo(activeLink, true);
      else lens.style.opacity = '0';
    });

    // Track scroll section to keep lens softly docked on current section
    const sectionMap = links
      .map((link) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return null;
        const sec = document.querySelector(href);
        return sec ? { link, sec } : null;
      })
      .filter(Boolean);

    const syncActiveOnScroll = () => {
      const header = document.getElementById('mainHeader');
      if (header) {
        header.classList.toggle('lg-header-scrolled', window.scrollY > 24);
      }

      const mid = window.scrollY + window.innerHeight * 0.35;
      let matched = null;
      for (const entry of sectionMap) {
        const top = entry.sec.offsetTop;
        const bottom = top + entry.sec.offsetHeight;
        if (mid >= top && mid < bottom) {
          matched = entry.link;
          break;
        }
      }
      activeLink = matched;
      if (!pill.matches(':hover')) {
        moveLensTo(activeLink, !!activeLink);
      }
    };

    window.addEventListener('scroll', syncActiveOnScroll, { passive: true });
    window.addEventListener('resize', () => {
      if (activeLink) moveLensTo(activeLink, true);
    });
    syncActiveOnScroll();
  }

  /* --------------------------------------------------------------------------
     4. Sliding Magnifying Lens for Segmented Tabs (Showcase & Download)
     -------------------------------------------------------------------------- */
  function positionTabLens(trackId, lensId, activeBtn, extraClass) {
    const track = document.getElementById(trackId);
    const lens = document.getElementById(lensId);
    if (!track || !lens || !activeBtn) return;

    const trackRect = track.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (!btnRect.width || !btnRect.height) return;

    const x = btnRect.left - trackRect.left;
    const y = btnRect.top - trackRect.top;

    lens.style.width = `${btnRect.width}px`;
    lens.style.height = `${btnRect.height}px`;
    lens.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;

    lens.classList.remove('lg-lens-emerald', 'lg-lens-pink');
    if (extraClass) lens.classList.add(extraClass);
  }

  /* --------------------------------------------------------------------------
     5. Hero Interactive "Slide to Explore" Liquid Glass Slider
     -------------------------------------------------------------------------- */
  function initSlideToExplore() {
    const track = document.getElementById('lgSlideTrack');
    const thumb = document.getElementById('lgSlideThumb');
    const fill = document.getElementById('lgSlideFill');
    const label = document.getElementById('lgSlideLabel');
    if (!track || !thumb) return;

    let dragging = false;
    let startX = 0;
    let currentX = 0;
    let targetX = 0;
    let velocity = 0;
    let rafId = 0;
    let completed = false;

    const getMaxX = () => Math.max(1, track.clientWidth - thumb.offsetWidth - 10);

    const render = () => {
      const maxX = getMaxX();
      const stiffness = dragging ? 0.38 : 0.18;
      const damping = dragging ? 0.62 : 0.72;
      const force = (targetX - currentX) * stiffness;
      velocity = (velocity + force) * damping;
      currentX += velocity;

      if (!dragging && Math.abs(targetX - currentX) < 0.25 && Math.abs(velocity) < 0.15) {
        currentX = targetX;
        velocity = 0;
      }

      const progress = Math.max(0, Math.min(1, currentX / maxX));
      // Elastic liquid stretch proportional to velocity + gentle swell while dragging
      const speedStretch = Math.min(0.16, Math.abs(velocity) * 0.008);
      const scaleX = (dragging ? 1.07 : 1.0) + speedStretch;
      const scaleY = (dragging ? 1.05 : 1.0) - speedStretch * 0.42;

      thumb.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      if (fill) {
        const fillProgress = Math.min(1, (currentX + thumb.offsetWidth * 0.65) / track.clientWidth);
        fill.style.transform = `scaleX(${fillProgress.toFixed(3)})`;
      }
      if (label) {
        label.style.opacity = String(Math.max(0.18, 1 - progress * 0.95));
      }
      track.setAttribute('aria-valuenow', String(Math.round(progress * 100)));

      if (dragging || Math.abs(targetX - currentX) >= 0.25 || Math.abs(velocity) >= 0.15) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const kick = () => {
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    const triggerExplore = () => {
      if (completed) return;
      completed = true;
      dragging = false;
      thumb.classList.remove('is-dragging');
      targetX = getMaxX();
      kick();

      const targetEl = document.querySelector('#showcase');
      if (targetEl) {
        if (typeof gsap !== 'undefined' && gsap.plugins && gsap.plugins.scrollTo) {
          gsap.to(window, { duration: 0.9, scrollTo: { y: targetEl, offsetY: 72 }, ease: 'power3.inOut' });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }

      // Reset smoothly after navigation so user can slide again anytime
      setTimeout(() => {
        completed = false;
        targetX = 0;
        kick();
      }, 1150);
    };

    const onPointerDown = (e) => {
      if (completed) return;
      dragging = true;
      track.setPointerCapture(e.pointerId);
      thumb.classList.add('is-dragging');

      const trackRect = track.getBoundingClientRect();
      const clickOffset = e.clientX - trackRect.left - thumb.offsetWidth * 0.5 - 5;
      if (clickOffset > 12 && clickOffset <= getMaxX()) {
        targetX = clickOffset;
      }
      startX = e.clientX - targetX;
      kick();
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const maxX = getMaxX();
      targetX = Math.max(0, Math.min(maxX, e.clientX - startX));
      kick();
      if (targetX >= maxX * 0.94) {
        triggerExplore();
      }
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      thumb.classList.remove('is-dragging');
      if (targetX >= getMaxX() * 0.78) {
        triggerExplore();
      } else {
        targetX = 0;
        kick();
      }
    };

    track.addEventListener('pointerdown', onPointerDown);
    track.addEventListener('pointermove', onPointerMove);
    track.addEventListener('pointerup', onPointerUp);
    track.addEventListener('pointercancel', onPointerUp);

    // Keyboard accessibility (Enter / Space / ArrowRight)
    track.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        triggerExplore();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Public API exposed on window.LiquidGlassUI
     -------------------------------------------------------------------------- */
  window.LiquidGlassUI = {
    positionTabLens,
    refreshLenses() {
      const activeShowcase = document.querySelector('#showcaseTabsTrack .tab-btn.is-active');
      if (activeShowcase) positionTabLens('showcaseTabsTrack', 'showcaseTabsLens', activeShowcase);

      const activeVer = document.querySelector('#versionTabsTrack .ver-btn.is-active');
      if (activeVer) {
        const cls = activeVer.id === 'ver-tab-stable' ? 'lg-lens-emerald' : 'lg-lens-pink';
        positionTabLens('versionTabsTrack', 'versionTabsLens', activeVer, cls);
      }
    }
  };

  function boot() {
    injectOpticalSvgFilters();
    attachSpecularAndPull();
    initHeaderNavPill();
    initSlideToExplore();
    window.LiquidGlassUI.refreshLenses();

    window.addEventListener('resize', () => {
      window.LiquidGlassUI.refreshLenses();
    });
    window.addEventListener('load', () => {
      window.LiquidGlassUI.refreshLenses();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
