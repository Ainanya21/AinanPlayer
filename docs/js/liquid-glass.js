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
     6. Liquid-Glass "Solar Eclipse" Dark/Light Mode Toggle Switch
     Click or drag smoothly through a midpoint golden-white annular solar eclipse.
     -------------------------------------------------------------------------- */
  function initEclipseThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn || !btn.classList.contains('lg-eclipse-toggle')) return;

    const thumb = btn.querySelector('.lg-eclipse-thumb');
    const slotSun = btn.querySelector('.lg-eclipse-slot-left');
    const slotMoon = btn.querySelector('.lg-eclipse-slot-right');
    const well = btn.querySelector('.lg-eclipse-well');
    const aura = btn.querySelector('.lg-eclipse-aura');
    const corona = btn.querySelector('.lg-eclipse-corona');
    const rays = btn.querySelector('.lg-eclipse-sun-rays');
    const core = btn.querySelector('.lg-eclipse-core');
    const moon = btn.querySelector('.lg-eclipse-moon');
    if (!thumb) return;

    const TRAVEL = 32; // 68px width - 6px padding - 2px border - 28px thumb
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smooth = (a, b, v) => {
      const t = clamp((v - a) / (b - a));
      return t * t * (3 - 2 * t);
    };
    const mixRgba = (c1, c2, t) =>
      `rgba(${Math.round(lerp(c1[0], c2[0], t))}, ${Math.round(lerp(c1[1], c2[1], t))}, ${Math.round(lerp(c1[2], c2[2], t))}, ${lerp(c1[3], c2[3], t).toFixed(3)})`;

    function stepSpring(s, target, omega, zeta, dt) {
      const d = s.x - target;
      if (zeta >= 0.9995) {
        const b = s.v + omega * d;
        const e = Math.exp(-omega * dt);
        s.x = target + (d + b * dt) * e;
        s.v = (s.v - omega * b * dt) * e;
      } else {
        const wd = omega * Math.sqrt(1 - zeta * zeta);
        const b = (s.v + zeta * omega * d) / wd;
        const e = Math.exp(-zeta * omega * dt);
        const cos = Math.cos(wd * dt);
        const sin = Math.sin(wd * dt);
        const x = (d * cos + b * sin) * e;
        s.x = target + x;
        s.v = e * wd * (b * cos - d * sin) - zeta * omega * x;
      }
      const settled = Math.abs(s.x - target) < 0.0012 && Math.abs(s.v) < 0.012;
      if (settled) {
        s.x = target;
        s.v = 0;
      }
      return !settled;
    }

    let isDark = document.documentElement.classList.contains('dark');
    let target = isDark ? 1 : 0;
    const pos = { x: target, v: 0 };
    const press = { x: 0, v: 0 };
    let pointerDown = false;
    let dragging = false;
    let pointerId = -1;
    let startX = 0;
    let startT = target;
    let dragT = null;
    let pendingFlip = false;
    let pendingDark = isDark;
    let rafId = 0;
    let lastTime = 0;

    function applyThemeDom(nextDark) {
      document.documentElement.classList.toggle('dark', nextDark);
      try {
        localStorage.setItem('theme', nextDark ? 'dark' : 'light');
      } catch (_) {}
      btn.setAttribute('aria-checked', String(nextDark));
    }

    function render(rawT, pressVal) {
      const t = clamp(rawT, 0, 1);
      const eclipse = Math.exp(-Math.pow((t - 0.5) / 0.165, 2));
      const vDark = clamp(t + eclipse * 0.24 * (1 - t));

      const tx = clamp(rawT, -0.05, 1.05) * TRAVEL;
      const sc = 1 - 0.06 * pressVal;
      thumb.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0) scale(${sc.toFixed(4)})`;

      btn.style.background = mixRgba([240, 236, 230, 0.72], [20, 18, 16, 0.58], vDark);
      btn.style.borderColor = mixRgba([255, 255, 255, 0.78], [255, 255, 255, 0.28], vDark);

      const d0 = mixRgba([255, 255, 255, 0.94], [255, 255, 255, 0.24], vDark);
      const d1 = mixRgba([236, 232, 224, 0.86], [28, 26, 24, 0.62], vDark);
      const d2 = mixRgba([206, 200, 190, 0.80], [18, 16, 14, 0.78], vDark);
      thumb.style.background = `linear-gradient(145deg, ${d0} 0%, ${d1} 54%, ${d2} 100%)`;

      const rimBase = mixRgba([255, 255, 255, 0.92], [255, 255, 255, 0.62], vDark);
      thumb.style.borderColor = eclipse > 0.15
        ? mixRgba([255, 255, 255, 0.78], [255, 236, 194, 0.92], eclipse * 0.75)
        : rimBase;

      if (slotSun) slotSun.style.opacity = smooth(0.76, 1.0, t).toFixed(3);
      if (slotMoon) slotMoon.style.opacity = smooth(0.24, 0.0, t).toFixed(3);

      const raysVis = smooth(0.38, 0.0, t);
      if (rays) {
        rays.style.opacity = raysVis.toFixed(3);
        rays.style.transform = `scale(${lerp(0.46, 1, raysVis).toFixed(3)}) rotate(${lerp(28, 0, raysVis).toFixed(1)}deg)`;
      }

      if (well) well.style.opacity = (eclipse * 0.90).toFixed(3);
      if (aura) aura.style.opacity = (eclipse * 0.98).toFixed(3);
      if (corona) {
        corona.style.opacity = eclipse.toFixed(3);
        corona.style.transform = `scale(${lerp(0.82, 1.05, eclipse).toFixed(3)})`;
      }

      if (core) {
        const coreVis = smooth(0.78, 0.54, t);
        const coreScale = 1 + 0.44 * eclipse;
        const carve = smooth(0.48, 0.80, t);
        core.style.opacity = coreVis.toFixed(3);
        core.style.transform = `translate3d(${(carve * 2.8).toFixed(2)}px, ${(-carve * 2.2).toFixed(2)}px, 0) scale(${coreScale.toFixed(3)})`;
      }

      if (moon) {
        const moonVis = smooth(0.46, 0.92, t);
        const moonT = smooth(0.46, 0.96, t);
        moon.style.opacity = moonVis.toFixed(3);
        moon.style.transform = `scale(${lerp(0.76, 1, moonT).toFixed(3)}) rotate(${lerp(-24, 0, moonT).toFixed(1)}deg)`;
      }
    }

    function tick(now) {
      rafId = 0;
      const dt = lastTime ? Math.min(0.045, Math.max(0.004, (now - lastTime) / 1000)) : 1 / 60;
      lastTime = now;

      const tGoal = dragT !== null ? dragT : target;
      const mPos = stepSpring(pos, tGoal, dragT !== null ? 38 : 9.8, dragT !== null ? 1 : 0.88, dt);
      const mPress = stepSpring(press, pointerDown ? 1 : 0, 22, 0.72, dt);

      if (pendingFlip) {
        const crossed = pendingDark ? pos.x >= 0.48 : pos.x <= 0.52;
        if (crossed) {
          pendingFlip = false;
          applyThemeDom(pendingDark);
        }
      }

      render(pos.x, press.x);

      if (mPos || mPress || pointerDown) {
        rafId = requestAnimationFrame(tick);
      } else {
        lastTime = 0;
        if (pendingFlip) {
          pendingFlip = false;
          applyThemeDom(pendingDark);
        }
      }
    }

    function kick() {
      if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    }

    function commit(nextDark) {
      const changed = nextDark !== isDark;
      isDark = nextDark;
      target = nextDark ? 1 : 0;
      if (prefersReducedMotion()) {
        pos.x = target;
        pos.v = 0;
        render(pos.x, 0);
        if (changed) applyThemeDom(nextDark);
        return;
      }
      if (changed) {
        const past = nextDark ? pos.x >= 0.48 : pos.x <= 0.52;
        if (past) {
          pendingFlip = false;
          applyThemeDom(nextDark);
        } else {
          pendingFlip = true;
          pendingDark = nextDark;
        }
      }
      kick();
    }

    btn.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      pointerDown = true;
      dragging = false;
      pointerId = e.pointerId;
      startX = e.clientX;
      startT = clamp(pos.x);
      dragT = null;
      btn.setPointerCapture(e.pointerId);
      kick();
    });

    btn.addEventListener('pointermove', (e) => {
      if (!pointerDown || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      if (!dragging && Math.abs(dx) >= 4) dragging = true;
      if (dragging) {
        dragT = clamp(startT + dx / TRAVEL);
        kick();
      }
    });

    const endPointer = (e) => {
      if (!pointerDown || e.pointerId !== pointerId) return;
      const wasDrag = dragging;
      const relT = dragT;
      pointerDown = false;
      dragging = false;
      dragT = null;
      try { btn.releasePointerCapture(e.pointerId); } catch (_) {}
      if (e.type === 'pointercancel') {
        kick();
        return;
      }
      const nextDark = wasDrag && relT !== null ? relT >= 0.5 : !isDark;
      commit(nextDark);
    };

    btn.addEventListener('pointerup', endPointer);
    btn.addEventListener('pointercancel', endPointer);
    btn.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        commit(!isDark);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        commit(false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        commit(true);
      }
    });

    btn.setAttribute('aria-checked', String(isDark));
    render(pos.x, 0);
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
    initEclipseThemeToggle();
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
