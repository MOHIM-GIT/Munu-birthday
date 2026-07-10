/* ============================================================
   MUNU ❤️ — script.js
   ============================================================ */

/* ---------- CONFIG — edit these to personalize ---------- */
const CONFIG = {
  // The date your story began. Used by the "Still Counting" section.
  togetherSince: new Date('2023-01-01T00:00:00'),

  memories: [
    { img: 'images/memory-1.jpg', date: 'A quiet afternoon', quote: 'The day everything felt easy.' },
    { img: 'images/memory-2.jpg', date: 'Somewhere in between', quote: 'I remember exactly how you laughed.' },
    { img: 'images/memory-3.jpg', date: 'One of my favourites', quote: 'This one lives rent-free in my head.' },
    { img: 'images/memory-4.jpg', date: 'A good day', quote: 'You had no idea I was staring.' },
    { img: 'images/memory-5.jpg', date: 'Just us', quote: 'Simple. Ours. Perfect.' },
    { img: 'images/memory-6.jpg', date: 'Still my favourite', quote: 'I could look at this forever.' },
  ],

  reasons: [
    { icon: '😊', label: 'Your smile' },
    { icon: '💖', label: 'Your kindness' },
    { icon: '😤', label: 'Your cute anger' },
    { icon: '🎶', label: 'Your voice' },
    { icon: '😂', label: 'Your laugh' },
    { icon: '🤝', label: 'Your support' },
    { icon: '🌙', label: 'Your calm' },
    { icon: '✨', label: 'Everything about you' },
  ],

  quotes: [
    'You are my safest place.',
    'My favorite notification is yours.',
    'You are my peace.',
    'Every love story is beautiful, ours is my favorite.',
    'Home isn\u2019t a place. It\u2019s you.',
  ],
};

const reasonBacks = {
  'Your smile': 'It fixes my whole day, every single time.',
  'Your kindness': 'You make everyone around you feel a little safer.',
  'Your cute anger': 'Even when you\u2019re mad, I secretly find it adorable.',
  'Your voice': 'Some days it\u2019s the only sound I want to hear.',
  'Your laugh': 'Loud, unfiltered, completely yours. I live for it.',
  'Your support': 'You believe in me even when I forget how to.',
  'Your calm': 'You make chaos feel manageable.',
  'Everything about you': 'There\u2019s honestly nothing I would change.',
};

/* ---------- Utility ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const rand = (a, b) => a + Math.random() * (b - a);

/* ============================================================
   1. STAR / COSMOS CANVAS (persistent background)
   ============================================================ */
(function stars() {
  const canvas = $('#bg-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, stars = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.floor((w * h) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: rand(0.4, 1.6),
      baseA: rand(0.25, 0.95),
      tw: rand(0.5, 2),
      phase: rand(0, Math.PI * 2),
      vy: rand(0.01, 0.05),
    }));
  }

  let mx = 0, my = 0, tmx = 0, tmy = 0;
  window.addEventListener('mousemove', (e) => {
    tmx = (e.clientX / window.innerWidth - 0.5) * 20;
    tmy = (e.clientY / window.innerHeight - 0.5) * 20;
  });

  let t = 0;
  function draw() {
    t += 0.016;
    mx += (tmx - mx) * 0.03;
    my += (tmy - my) * 0.03;
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const a = s.baseA * (0.6 + 0.4 * Math.sin(t * s.tw + s.phase));
      ctx.beginPath();
      ctx.arc(s.x + mx, s.y + my, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,248,240,${a})`;
      ctx.fill();
      s.y -= s.vy;
      if (s.y < -5) s.y = h + 5;
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
})();

/* ============================================================
   2. LOADER STAR FIELD (denser, self-contained)
   ============================================================ */
(function loaderStars() {
  const canvas = $('#loader-stars');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, stars = [];
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({ length: 220 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: rand(0.3, 1.6), a: rand(0.2, 1), tw: rand(0.5, 2), phase: rand(0, 7),
    }));
  }
  let t = 0, opacity = 0;
  function draw() {
    t += 0.016;
    opacity = Math.min(1, opacity + 0.01);
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const a = s.a * (0.5 + 0.5 * Math.sin(t * s.tw + s.phase)) * opacity;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.fill();
    }
    if ($('#loader') && !$('#loader').classList.contains('hidden')) {
      requestAnimationFrame(draw);
    }
  }
  window.addEventListener('resize', resize);
  resize();
  draw();
})();

/* ============================================================
   3. FIREFLY CANVAS
   ============================================================ */
(function fireflies() {
  const canvas = $('#firefly-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, flies = [];
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    flies = Array.from({ length: 16 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: rand(1, 2.4),
      speedX: rand(-0.25, 0.25), speedY: rand(-0.2, 0.2),
      phase: rand(0, 7), tw: rand(1, 3),
    }));
  }
  let t = 0;
  function draw() {
    t += 0.016;
    ctx.clearRect(0, 0, w, h);
    for (const f of flies) {
      f.x += f.speedX; f.y += f.speedY;
      if (f.x < 0) f.x = w; if (f.x > w) f.x = 0;
      if (f.y < 0) f.y = h; if (f.y > h) f.y = 0;
      const a = 0.35 + 0.55 * Math.sin(t * f.tw + f.phase);
      const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 6);
      grad.addColorStop(0, `rgba(255,210,122,${a})`);
      grad.addColorStop(1, 'rgba(255,210,122,0)');
      ctx.beginPath();
      ctx.fillStyle = grad;
      ctx.arc(f.x, f.y, f.r * 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,244,214,${a})`;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', resize);
  resize();
  draw();
})();

/* ============================================================
   4. ROSE PETAL CANVAS (occasional rain)
   ============================================================ */
(function petals() {
  const canvas = $('#petal-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, petals = [];
  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize);
  resize();

  function spawnPetal() {
    petals.push({
      x: Math.random() * w, y: -20,
      size: rand(8, 16),
      speedY: rand(0.6, 1.6),
      speedX: rand(-0.4, 0.4),
      rot: rand(0, Math.PI * 2),
      rotSpeed: rand(-0.02, 0.02),
      sway: rand(0, Math.PI * 2),
      opacity: rand(0.6, 0.95),
    });
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = Math.random() > 0.5 ? '#ff2f6d' : '#ffb6c9';
    ctx.beginPath();
    ctx.moveTo(0, -p.size / 2);
    ctx.bezierCurveTo(p.size / 2, -p.size / 2, p.size / 2, p.size / 2, 0, p.size / 2);
    ctx.bezierCurveTo(-p.size / 2, p.size / 2, -p.size / 2, -p.size / 2, 0, -p.size / 2);
    ctx.fill();
    ctx.restore();
  }

  let t = 0;
  function draw() {
    t += 0.02;
    ctx.clearRect(0, 0, w, h);
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(t + p.sway) * 0.4;
      p.rot += p.rotSpeed;
      drawPetal(p);
      if (p.y > h + 20) petals.splice(i, 1);
    }
    requestAnimationFrame(draw);
  }
  draw();

  function petalRain(duration = 6000, rate = 120) {
    const interval = setInterval(spawnPetal, rate);
    setTimeout(() => clearInterval(interval), duration);
  }

  // gentle occasional rose rain
  petalRain(4000, 300);
  setInterval(() => petalRain(5000, 200), 45000);

  window.__petalRain = petalRain;
})();

/* ============================================================
   5. CURSOR HEART TRAIL
   ============================================================ */
(function cursorTrail() {
  let last = 0;
  window.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - last < 90) return;
    last = now;
    const heart = document.createElement('div');
    heart.className = 'trail-heart';
    heart.textContent = '❤';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 900);
  });
})();

/* ============================================================
   6. LOADER SEQUENCE
   ============================================================ */
(function loaderSequence() {
  const loaderLine = $('#loaderLine');
  const loaderName = $('#loaderName');
  const loaderHeart = $('#loaderHeart');
  const enterBtn = $('#enterBtn');
  const loader = $('#loader');
  const topBar = $('#topBar');

  const lines = ['Someone very special deserves something unforgettable...'];
  let li = 0, ci = 0;

  function typeLine() {
    if (li >= lines.length) {
      revealName();
      return;
    }
    const text = lines[li];
    if (ci <= text.length) {
      loaderLine.textContent = text.slice(0, ci);
      ci++;
      setTimeout(typeLine, 38);
    } else {
      setTimeout(() => { li++; ci = 0; revealName(); }, 900);
    }
  }

  function revealName() {
    if (typeof gsap !== 'undefined') {
      gsap.to(loaderName, { opacity: 1, duration: 1.4, ease: 'power2.out', delay: 0.2 });
      gsap.to(loaderHeart, { opacity: 1, duration: 1, delay: 1.4 });
    } else {
      loaderName.style.opacity = 1;
      loaderHeart.style.opacity = 1;
    }
    setTimeout(() => enterBtn.classList.add('show'), 2600);
  }

  setTimeout(typeLine, 1400);

  function enter() {
    loader.classList.add('hidden');
    topBar.classList.add('show');
    document.body.style.cursor = 'default';
    startMusicIfAllowed();
    if (typeof gsap !== 'undefined') {
      gsap.from('.hero-inner > *', { opacity: 0, y: 40, duration: 1.2, stagger: 0.15, ease: 'power3.out', delay: 0.3 });
    }
    setTimeout(() => { document.body.style.overflow = 'auto'; }, 200);
  }

  enterBtn.addEventListener('click', enter);

  // fallback: allow scroll to auto-dismiss if user scrolls before clicking
  document.body.style.overflow = 'hidden';
})();

/* ============================================================
   7. LIVE CLOCK
   ============================================================ */
(function clock() {
  const el = $('#liveClock');
  function tick() {
    const now = new Date();
    el.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  tick();
  setInterval(tick, 1000);
})();

/* ============================================================
   8. MUSIC TOGGLE
   ============================================================ */
let musicAllowed = false;
function startMusicIfAllowed() {
  const audio = $('#bgMusic');
  const btn = $('#musicToggle');
  if (!audio) return;
  audio.volume = 0.4;
  audio.play().then(() => {
    btn.classList.add('playing');
  }).catch(() => { /* autoplay blocked or file missing — silent fail */ });
}
(function musicToggle() {
  const audio = $('#bgMusic');
  const btn = $('#musicToggle');
  btn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().then(() => btn.classList.add('playing')).catch(() => {});
    } else {
      audio.pause();
      btn.classList.remove('playing');
    }
  });
})();

/* ============================================================
   9. MEMORY TIMELINE — build cards + lightbox + tilt
   ============================================================ */
(function timeline() {
  const grid = $('#timelineGrid');
  CONFIG.memories.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.style.animationDelay = `-${i * 0.7}s`;
    card.innerHTML = `
      <img src="${m.img}" alt="Memory ${i + 1}" loading="lazy">
      <div class="memory-overlay">
        <div class="m-date">${m.date}</div>
        <div class="m-quote">${m.quote}</div>
        <div class="m-heart">❤️</div>
      </div>`;
    card.addEventListener('click', () => openLightbox(m.img));

    // tilt effect
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateY(${px * 14}deg) rotateX(${-py * 14}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });

    grid.appendChild(card);
  });

  // lightbox
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `<button class="lightbox-close">✕</button><img src="" alt="Memory">`;
  document.body.appendChild(lightbox);
  const lightboxImg = $('img', lightbox);

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('open');
    const audio = $('#bgMusic');
    if (audio && !audio.paused) gsap && gsap.to(audio, { volume: 0.75, duration: 1 });
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    const audio = $('#bgMusic');
    if (audio && !audio.paused) gsap && gsap.to(audio, { volume: 0.4, duration: 1 });
  }
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  $('.lightbox-close', lightbox).addEventListener('click', closeLightbox);
  window.openLightbox = openLightbox;
})();

/* ============================================================
   10. LOVE COUNTER
   ============================================================ */
(function counter() {
  const start = CONFIG.togetherSince.getTime();
  const dEl = $('#cDays'), hEl = $('#cHours'), mEl = $('#cMins'), sEl = $('#cSecs');
  function tick() {
    const diff = Date.now() - start;
    if (diff < 0) return;
    const s = Math.floor(diff / 1000);
    dEl.textContent = Math.floor(s / 86400);
    hEl.textContent = Math.floor((s % 86400) / 3600);
    mEl.textContent = Math.floor((s % 3600) / 60);
    sEl.textContent = s % 60;
  }
  tick();
  setInterval(tick, 1000);
})();

/* ============================================================
   11. REASONS — flip cards
   ============================================================ */
(function reasons() {
  const grid = $('#reasonsGrid');
  CONFIG.reasons.forEach((r) => {
    const card = document.createElement('div');
    card.className = 'flip-card';
    card.innerHTML = `
      <div class="flip-inner">
        <div class="flip-front">
          <div class="fc-icon">${r.icon}</div>
          <div class="fc-label">${r.label}</div>
        </div>
        <div class="flip-back">${reasonBacks[r.label] || 'Just... you.'}</div>
      </div>`;
    grid.appendChild(card);
  });
})();

/* ============================================================
   12. SECRET LETTER — envelope + modal
   ============================================================ */
(function letter() {
  const wrap = $('#envelopeWrap');
  const modal = $('#letterModal');
  const closeBtn = $('#letterClose');

  wrap.addEventListener('click', () => {
    if (!wrap.classList.contains('open')) {
      wrap.classList.add('open');
      setTimeout(() => modal.classList.add('open'), 1300);
    } else {
      modal.classList.add('open');
    }
  });
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    modal.classList.remove('open');
  });
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
})();

/* ============================================================
   13. BIRTHDAY REVEAL — cake, wish, confetti
   ============================================================ */
(function birthday() {
  const askBtn = $('#askBtn');
  const askWrap = $('#askBtnWrap');
  const cakeWrap = $('#cakeWrap');
  const blowBtn = $('#blowBtn');
  const finalReveal = $('#finalReveal');
  const wishTyped = $('#wishTyped');
  const flames = $$('.flame');

  askBtn.addEventListener('click', () => {
    askWrap.classList.add('hide');
    cakeWrap.classList.add('show');
    typeWish();
  });

  function typeWish() {
    const text = 'Make a wish, Munu...';
    let i = 0;
    wishTyped.textContent = '';
    (function step() {
      if (i <= text.length) {
        wishTyped.textContent = text.slice(0, i);
        i++;
        setTimeout(step, 45);
      }
    })();
  }

  blowBtn.addEventListener('click', () => {
    flames.forEach((f) => f.classList.add('blown'));
    blowBtn.disabled = true;
    launchConfetti();
    if (window.__petalRain) window.__petalRain(4500, 90);
    setTimeout(() => {
      cakeWrap.style.opacity = '0';
      cakeWrap.style.pointerEvents = 'none';
      finalReveal.classList.add('show');
    }, 1200);
  });

  function launchConfetti() {
    const colors = ['#ff2f6d', '#ffd27a', '#ffb6c9', '#ffffff'];
    for (let i = 0; i < 90; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const size = rand(6, 12);
      piece.style.width = size + 'px';
      piece.style.height = size * rand(0.4, 1) + 'px';
      piece.style.left = rand(0, 100) + 'vw';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.transform = `rotate(${rand(0, 360)}deg)`;
      document.body.appendChild(piece);
      const duration = rand(2200, 4200);
      const drift = rand(-120, 120);
      if (typeof gsap !== 'undefined') {
        gsap.to(piece, {
          y: window.innerHeight + 40,
          x: `+=${drift}`,
          rotation: rand(180, 720),
          duration: duration / 1000,
          ease: 'power1.in',
          onComplete: () => piece.remove(),
        });
      } else {
        piece.style.transition = `transform ${duration}ms linear`;
        requestAnimationFrame(() => {
          piece.style.transform += ` translateY(${window.innerHeight + 40}px)`;
        });
        setTimeout(() => piece.remove(), duration + 100);
      }
    }
  }
})();

/* ============================================================
   14. QUOTES CAROUSEL
   ============================================================ */
(function quotes() {
  const track = $('#quoteTrack');
  const dotsWrap = $('#quoteDots');
  CONFIG.quotes.forEach((q, i) => {
    const slide = document.createElement('div');
    slide.className = 'quote-slide' + (i === 0 ? ' active' : '');
    slide.innerHTML = `<q>${q}</q>`;
    track.appendChild(slide);
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dotsWrap.appendChild(dot);
  });
  const slides = $$('.quote-slide', track);
  const dots = $$('span', dotsWrap);
  let idx = 0;
  setInterval(() => {
    slides[idx].classList.remove('active');
    dots[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
    dots[idx].classList.add('active');
  }, 5000);
})();

/* ============================================================
   15. ENDING — typewriter + signature
   ============================================================ */
(function ending() {
  const el = $('#endingTyped');
  const sign = $('#endingSign');
  const lines = ["No matter what happens...", "I'll choose you.", "Again.", "Again.", "And forever."];
  let played = false;

  function play() {
    if (played) return;
    played = true;
    let li = 0;
    function nextLine() {
      if (li >= lines.length) {
        setTimeout(() => sign.classList.add('show'), 500);
        return;
      }
      let ci = 0;
      const text = lines[li];
      const lineEl = document.createElement('div');
      el.appendChild(lineEl);
      (function step() {
        if (ci <= text.length) {
          lineEl.textContent = text.slice(0, ci);
          ci++;
          setTimeout(step, 45);
        } else {
          li++;
          setTimeout(nextLine, 500);
        }
      })();
    }
    nextLine();
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) play(); });
  }, { threshold: 0.5 });
  obs.observe($('#ending'));
})();

/* ============================================================
   16. HERO PARALLAX (mouse-follow 3D)
   ============================================================ */
(function heroParallax() {
  const wrap = $('#heroPhoto');
  const hero = $('#hero');
  if (!wrap || !hero) return;
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    wrap.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
  });
  hero.addEventListener('mouseleave', () => { wrap.style.transform = ''; });
})();

/* ============================================================
   17. SCROLL-TRIGGERED REVEALS (GSAP)
   ============================================================ */
(function scrollReveals() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  $$('.section-head').forEach((el) => {
    gsap.from(el, {
      opacity: 0, y: 40, duration: 1,
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });

  gsap.from('#timelineGrid .memory-card', {
    opacity: 0, y: 50, duration: 0.8, stagger: 0.08,
    scrollTrigger: { trigger: '#timelineGrid', start: 'top 80%' },
  });

  gsap.from('#reasonsGrid .flip-card', {
    opacity: 0, y: 40, duration: 0.7, stagger: 0.06,
    scrollTrigger: { trigger: '#reasonsGrid', start: 'top 85%' },
  });

  gsap.from('.counter-grid', {
    opacity: 0, scale: 0.95, duration: 1,
    scrollTrigger: { trigger: '.counter-grid', start: 'top 85%' },
  });
})();

/* ============================================================
   18. SMOOTH SCROLL (Lenis, with GSAP ScrollTrigger sync)
   ============================================================ */
(function smoothScroll() {
  if (typeof Lenis === 'undefined') return;
  const lenis = new Lenis({
    duration: 1.8,
    easing: (t) => 1 - Math.pow(1 - t, 4), // gentle quartic ease-out — no abrupt stop
    smoothWheel: true,
    smoothTouch: false,
    touchMultiplier: 1.4,
    wheelMultiplier: 0.9,
    normalizeWheel: true,
    lerp: 0.09,
  });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
  if (typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
    if (typeof gsap !== 'undefined') gsap.ticker.lagSmoothing(0);
  }
  window.__lenis = lenis;
})();
