/* =========================================================
   For Simran — main.js
   Builds the story, drives smooth scroll & every interaction.
   ========================================================= */
(function () {
  "use strict";
  const S = window.STORY;
  const app = document.getElementById("app");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Helpers ---------- */
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const linesBlock = (arr, dim) => {
    const wrap = el("div", "lines" + (dim ? " dim" : ""));
    arr.forEach((t, i) => {
      const p = el("p", "reveal", t);
      p.dataset.delay = Math.min(i, 4);
      wrap.appendChild(p);
    });
    return wrap;
  };

  /* ---------- Build: Landing ---------- */
  function buildLanding() {
    const hero = el("section", "hero");
    const media = el("div", "hero__media");
    const img = el("img");
    img.src = S.landing.image;
    img.alt = "";
    media.appendChild(img);

    const particles = el("div", "particles");
    const count = reduceMotion ? 0 : 26;
    for (let i = 0; i < count; i++) {
      const p = el("span", "particle");
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDuration = 9 + Math.random() * 12 + "s";
      p.style.animationDelay = Math.random() * 12 + "s";
      const sz = 2 + Math.random() * 3;
      p.style.width = p.style.height = sz + "px";
      particles.appendChild(p);
    }

    const content = el("div", "hero__content");
    S.landing.lines.forEach((t) => content.appendChild(el("p", null, t)));

    const hint = el("div", "scroll-hint", "<span>Scroll</span>");

    hero.append(media, particles, content, hint);
    app.appendChild(hero);
    return content;
  }

  /* ---------- Build: Chapter ---------- */
  function buildChapter(ch) {
    const sec = el("section", "chapter");
    sec.id = ch.id;
    if (ch.kicker) { const k = el("p", "kicker reveal", ch.kicker); sec.appendChild(k); }
    if (ch.title) { const h = el("h2", "chapter__title reveal", ch.title); h.dataset.delay = 1; sec.appendChild(h); }
    if (ch.lines && ch.lines.length) sec.appendChild(linesBlock(ch.lines));

    if (ch.photos && ch.photos.length) {
      const media = el("div", "media");
      ch.photos.forEach((ph) => {
        const frame = el("figure", "frame frame--" + ph.style + " reveal parallax");
        const img = el("img");
        img.loading = "lazy";
        img.src = ph.src;
        img.alt = ph.caption || "";
        img.dataset.caption = ph.caption || "";
        frame.appendChild(img);
        if (ph.style === "polaroid" && ph.caption) frame.appendChild(el("figcaption", "frame__cap", ph.caption));
        media.appendChild(frame);
      });
      sec.appendChild(media);
    }
    app.appendChild(sec);
  }

  /* ---------- Build: Timeline ---------- */
  function buildTimeline() {
    const sec = el("section", "timeline");
    sec.appendChild(el("p", "kicker reveal", "The Story So Far"));
    const track = el("div", "timeline__track");
    S.timeline.forEach((node, i) => {
      const n = el("div", "timeline__node reveal", node);
      n.dataset.delay = Math.min(i, 4);
      track.appendChild(n);
      if (i < S.timeline.length - 1) track.appendChild(el("div", "timeline__bar reveal"));
    });
    sec.appendChild(track);
    app.appendChild(sec);
  }

  /* ---------- Build: Letter ---------- */
  function buildLetter() {
    const sec = el("section", "letter");
    sec.id = "letter";
    const stage = el("div", "letter__stage");
    S.letter.forEach((t) => stage.appendChild(el("p", "letter__line", t)));
    sec.appendChild(stage);
    app.appendChild(sec);
    return stage;
  }

  /* ---------- Build: Surprise + whiteout ---------- */
  function buildSurprise() {
    const sec = el("section", "surprise");
    const btn = el("button", "surprise__btn reveal", S.surprise.button);
    sec.appendChild(btn);
    app.appendChild(sec);

    const wo = el("div", "whiteout");
    const close = el("button", "whiteout__close", "✕");
    const lines = el("div", "whiteout__lines");
    S.surprise.lines.forEach((t) => lines.appendChild(el("p", null, t)));
    wo.append(close, lines);
    document.body.appendChild(wo);

    const openWO = () => {
      wo.classList.add("show");
      const ps = lines.querySelectorAll("p");
      ps.forEach((p, i) => setTimeout(() => p.classList.add("show"), 600 + i * 2200));
    };
    const closeWO = () => {
      wo.classList.remove("show");
      lines.querySelectorAll("p").forEach((p) => p.classList.remove("show"));
    };
    btn.addEventListener("click", openWO);
    close.addEventListener("click", closeWO);
  }

  /* ---------- Build: Ending ---------- */
  function buildEnding() {
    const sec = el("section", "ending");
    S.ending.lines.forEach((t) => {
      const p = el("p", "ending__line reveal", t);
      sec.appendChild(p);
    });
    sec.appendChild(el("p", "signoff reveal", "Forever starts with us"));
    app.appendChild(sec);
  }

  /* ---------- Assemble ---------- */
  const heroContent = buildLanding();
  S.chapters.forEach(buildChapter);
  buildTimeline();
  const letterStage = buildLetter();
  buildSurprise();
  buildEnding();

  /* ---------- Loader ---------- */
  function runLoader() {
    const loader = document.getElementById("loader");
    document.getElementById("loaderTitle").textContent = S.loading.title;
    const ul = document.getElementById("loaderSteps");
    S.loading.steps.forEach((s) => ul.appendChild(el("li", null, s)));
    const items = [...ul.children];
    items.forEach((li, i) => {
      setTimeout(() => {
        li.classList.add("show");
        setTimeout(() => li.classList.add("done"), 500);
      }, 400 + i * 520);
    });
    const total = 400 + items.length * 520 + 700;
    setTimeout(() => {
      loader.classList.add("hidden");
      startHero();
    }, total);
  }

  /* ---------- Hero line reveal ---------- */
  function startHero() {
    const ps = heroContent.querySelectorAll("p");
    ps.forEach((p, i) => setTimeout(() => p.classList.add("show"), 400 + i * 1500));
  }

  /* ---------- Smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (window.Lenis && !reduceMotion) {
    lenis = new Lenis({ duration: 1.4, smoothWheel: true, wheelMultiplier: 0.9 });
    function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

  /* ---------- Letter: line-by-line while in view ---------- */
  const letterLines = letterStage.querySelectorAll(".letter__line");
  let letterPlayed = false;
  const letterIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !letterPlayed) {
        letterPlayed = true;
        letterLines.forEach((ln, i) => {
          setTimeout(() => {
            letterLines.forEach((o) => o.classList.remove("show"));
            ln.classList.add("show");
          }, i * 3000);
        });
      }
    });
  }, { threshold: 0.6 });
  letterIO.observe(letterStage);

  /* ---------- Parallax ---------- */
  const parallax = [...document.querySelectorAll(".parallax")];
  function onScrollParallax() {
    const vh = window.innerHeight;
    parallax.forEach((n) => {
      const r = n.getBoundingClientRect();
      const img = n.querySelector("img");
      if (!img) return;
      const prog = (r.top + r.height / 2 - vh / 2) / vh;
      img.style.transform = `translateY(${prog * -22}px)`;
    });
  }
  if (!reduceMotion) {
    if (lenis) lenis.on("scroll", onScrollParallax);
    window.addEventListener("scroll", onScrollParallax, { passive: true });
  }

  /* ---------- Progress bar ---------- */
  const progressBar = document.querySelector(".progress span");
  function onScrollProgress() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? window.scrollY / h : 0;
    progressBar.style.transform = `scaleX(${p})`;
  }
  window.addEventListener("scroll", onScrollProgress, { passive: true });
  if (lenis) lenis.on("scroll", onScrollProgress);
  onScrollProgress();

  /* ---------- Cursor glow ---------- */
  const glow = document.querySelector(".cursor-glow");
  window.addEventListener("mousemove", (e) => {
    glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  });

  /* ---------- Floating hearts on click ---------- */
  const HEARTS = ["❤️", "🤍", "❤︎"];
  document.addEventListener("click", (e) => {
    if (e.target.closest("button, a, .lightbox, .frame img")) return;
    const h = el("span", "heart", HEARTS[Math.floor(Math.random() * HEARTS.length)]);
    h.style.left = e.clientX - 10 + "px";
    h.style.top = e.clientY - 10 + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1900);
  });

  /* ---------- Lightbox ---------- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  document.querySelectorAll(".frame img").forEach((img) => {
    img.addEventListener("click", (e) => {
      e.stopPropagation();
      lbImg.src = img.src;
      lbCap.textContent = img.dataset.caption || "";
      lb.classList.add("show");
    });
  });
  const closeLB = () => lb.classList.remove("show");
  document.getElementById("lightboxClose").addEventListener("click", closeLB);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLB(); });

  /* ---------- Music ---------- */
  const music = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicToggle");
  music.volume = 0.0;
  let musicOn = false;
  function fadeTo(target) {
    const step = target > music.volume ? 0.02 : -0.02;
    const iv = setInterval(() => {
      music.volume = Math.min(1, Math.max(0, music.volume + step));
      if ((step > 0 && music.volume >= target) || (step < 0 && music.volume <= target)) {
        music.volume = target; clearInterval(iv);
        if (target === 0) music.pause();
      }
    }, 40);
  }
  function toggleMusic() {
    if (musicOn) { musicOn = false; musicBtn.classList.add("muted"); fadeTo(0); }
    else {
      musicOn = true; musicBtn.classList.remove("muted");
      music.play().then(() => fadeTo(0.4)).catch(() => {});
    }
  }
  musicBtn.classList.add("muted");
  musicBtn.addEventListener("click", toggleMusic);
  // Try to start music on first interaction (browsers block autoplay)
  const tryStart = () => {
    if (!musicOn) toggleMusic();
    window.removeEventListener("pointerdown", tryStart);
  };
  window.addEventListener("pointerdown", tryStart);

  /* ---------- Replay ---------- */
  document.getElementById("replayBtn").addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0, { duration: 2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Go ---------- */
  runLoader();
})();
