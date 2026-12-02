/* =========================================================
   Camilo Cubillos · Portafolio v3 · Interacciones
   ========================================================= */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const NOMBRES = { juego: "Juego", util: "Herramienta", tema: "Web temática" };
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches && navigator.maxTouchPoints === 0;

/* ---------- Tema claro / oscuro ---------- */
(function theme() {
  const btn = document.getElementById("themeBtn");
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const sync = () => {
    btn.setAttribute("aria-label", root.dataset.theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    if (meta) meta.content = root.dataset.theme === "light" ? "#f4f5f2" : "#0b0c0e";
  };
  sync();
  btn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("cc-tema", root.dataset.theme); } catch (e) {}
    sync();
  });
  // Si el usuario no ha elegido tema, sigue los cambios día/noche del dispositivo
  if (window.matchMedia) {
    const mq = matchMedia("(prefers-color-scheme: light)");
    const follow = (e) => {
      let saved = null;
      try { saved = localStorage.getItem("cc-tema"); } catch (err) {}
      if (saved) return;
      root.dataset.theme = e.matches ? "light" : "dark";
      sync();
    };
    if (mq.addEventListener) mq.addEventListener("change", follow);
    else if (mq.addListener) mq.addListener(follow);
  }
})();

/* ---------- Reloj de Madrid ---------- */
(function clock() {
  const el = document.getElementById("clock");
  const fmt = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });
  const update = () => { el.textContent = fmt.format(new Date()); };
  update(); setInterval(update, 30000);
})();

/* ---------- Texto que se escribe solo ---------- */
(function typed() {
  const el = document.getElementById("typed");
  const words = ["HTML", "CSS", "JavaScript", "Diseño responsive", "Interfaces claras"];
  if (reduceMotion) { el.textContent = words.join(" · "); return; }
  let w = 0, c = 0, del = false;
  const step = () => {
    const word = words[w];
    c += del ? -1 : 1;
    el.textContent = word.slice(0, c);
    let wait = del ? 45 : 90;
    if (!del && c === word.length) { del = true; wait = 1500; }
    else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
    setTimeout(step, wait);
  };
  setTimeout(step, 1200);
})();

/* ---------- Terminal animada ---------- */
(function terminal() {
  const body = document.getElementById("termBody");
  if (!body) return;
  const lines = [
    ["cmd", "whoami"],
    ["out", '<span class="s">Camilo Cubillos</span> <span class="c">// desarrollador web junior</span>'],
    ["cmd", "cat perfil.json"],
    ["out", '{\n  <span class="k">"ciudad"</span>: <span class="s">"Madrid"</span>,\n  <span class="k">"stack"</span>: [<span class="s">"HTML"</span>, <span class="s">"CSS"</span>, <span class="s">"JavaScript"</span>],\n  <span class="k">"proyectos"</span>: <span class="s">13</span>,\n  <span class="k">"experiencia"</span>: <span class="s">"15+ años en retail"</span>,\n  <span class="k">"disponible"</span>: <span class="s">true</span>\n}'],
    ["cmd", "./contratar.sh"],
  ];
  const prompt = '<span class="p">➜</span> <span class="k">~</span> ';
  if (reduceMotion) {
    body.innerHTML = lines.map(([t, s]) => t === "cmd" ? prompt + s : s).join("\n") + '\n<span class="cur"></span>';
    return;
  }
  let html = "", i = 0;
  const next = () => {
    if (i >= lines.length) { body.innerHTML = html + '<span class="cur"></span>'; return; }
    const [type, text] = lines[i++];
    if (type === "out") {
      html += text + "\n";
      body.innerHTML = html + '<span class="cur"></span>';
      setTimeout(next, 450);
      return;
    }
    let k = 0;
    html += prompt;
    const typeChar = () => {
      body.innerHTML = html + text.slice(0, k) + '<span class="cur"></span>';
      if (k++ < text.length) setTimeout(typeChar, 55);
      else { html += text + "\n"; setTimeout(next, 280); }
    };
    typeChar();
  };
  setTimeout(next, 900);
})();

/* ---------- Menú en móvil ---------- */
(function menu() {
  const btn = document.querySelector(".menu-btn");
  const list = document.getElementById("menu");
  btn.addEventListener("click", () => {
    const open = list.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  list.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    list.classList.remove("open");
    btn.setAttribute("aria-expanded", false);
  }));
})();

/* ---------- Progreso, sección activa, píldora del menú y línea de tiempo ---------- */
(function scrollUI() {
  const bar = document.querySelector(".progress");
  const links = [...document.querySelectorAll(".nav-links a")];
  const pill = document.querySelector(".nav-pill");
  const sections = links.map(a => document.querySelector(a.getAttribute("href")));
  const tl = document.querySelector(".timeline");
  const fill = document.querySelector(".tl-fill");
  let last = -2;
  const movePill = i => {
    if (i < 0) { pill.style.opacity = 0; return; }
    const a = links[i];
    pill.style.left = a.offsetLeft + "px";
    pill.style.width = a.offsetWidth + "px";
    pill.style.opacity = 1;
  };
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .45) current = i; });
    if (current !== last) {
      links.forEach((a, i) => a.classList.toggle("active", i === current));
      movePill(current); last = current;
    }
    const r = tl.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height));
    fill.style.transform = `scaleY(${k})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { last = -2; onScroll(); });
  onScroll();
})();

/* ---------- Luz que sigue al ratón e inclinación 3D ---------- */
(function pointer() {
  if (!finePointer || reduceMotion) { document.getElementById("glowMouse").remove(); return; }
  const glow = document.getElementById("glowMouse");
  let mx = innerWidth / 2, my = innerHeight / 3, gx = mx, gy = my;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
  const loop = () => {
    gx += (mx - gx) * .08; gy += (my - gy) * .08;
    glow.style.transform = `translate(${gx - 190}px, ${gy - 190}px)`;
    requestAnimationFrame(loop);
  };
  loop();

  document.querySelectorAll(".tilt").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });

  document.querySelectorAll(".magnet").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
})();

/* ---------- Tarjetas de proyectos ---------- */
(function renderProjects() {
  const grid = document.getElementById("projects");
  grid.innerHTML = PROYECTOS.map((p, i) => {
    const n = String(i + 1).padStart(2, "0");
    const fotos = p.galeria.length;
    return `
      <div class="card reveal${p.destacado ? " big" : ""}" data-cat="${p.categoria}" data-i="${i}" tabindex="0" role="button" aria-label="Ver detalles de ${p.titulo}">
        <div class="card-img">
          <div class="fallback">${n}</div>
          <img src="${p.galeria[0]}" alt="Captura de ${p.titulo}" loading="lazy" onerror="this.remove()">
          ${fotos > 1 ? `<span class="count mono">${fotos} imágenes</span>` : ""}
        </div>
        <div class="card-body">
          <div class="card-top mono"><span>${n}</span><span class="acc">${NOMBRES[p.categoria]}</span></div>
          <h3>${p.titulo}</h3>
          <p>${p.descripcion}</p>
          <div class="chips">${p.tecnologias.map(t => `<span class="chip">${t}</span>`).join("")}</div>
        </div>
        <div class="card-cta"><span>Ver proyecto</span><span class="arrow" aria-hidden="true">→</span></div>
      </div>`;
  }).join("");

  // Contadores de los filtros
  const counts = { todos: PROYECTOS.length };
  PROYECTOS.forEach(p => counts[p.categoria] = (counts[p.categoria] || 0) + 1);
  Object.entries(counts).forEach(([k, v]) => {
    const el = document.getElementById("n-" + k);
    if (el) el.textContent = String(v).padStart(2, "0");
  });

  // Filtros
  const buttons = document.querySelectorAll(".filters button");
  buttons.forEach(b => b.addEventListener("click", () => {
    buttons.forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    const f = b.dataset.filter;
    grid.querySelectorAll(".card").forEach(c => {
      const show = f === "todos" || c.dataset.cat === f;
      c.classList.toggle("hide", !show);
      if (show) { c.classList.remove("in"); requestAnimationFrame(() => c.classList.add("in")); }
    });
  }));

  grid.addEventListener("click", e => {
    const card = e.target.closest(".card");
    if (card) openModal(+card.dataset.i);
  });
  grid.addEventListener("keydown", e => {
    const card = e.target.closest(".card");
    if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(+card.dataset.i); }
  });
})();

/* ---------- Ventana con galería ---------- */
const modal = document.getElementById("modal");
let actual = 0, foto = 0, ultimoFoco = null;

function showPhoto(k) {
  const g = PROYECTOS[actual].galeria;
  foto = (k + g.length) % g.length;
  const img = document.getElementById("mImg");
  img.style.animation = "none"; img.offsetHeight; img.style.animation = "";
  img.src = g[foto];
  img.alt = `${PROYECTOS[actual].titulo}, imagen ${foto + 1} de ${g.length}`;
  document.querySelectorAll("#mThumbs button").forEach((b, i) => b.classList.toggle("active", i === foto));
}

function openModal(i) {
  actual = i;
  const p = PROYECTOS[i];
  ultimoFoco = document.activeElement;
  document.getElementById("mTitle").textContent = p.titulo;
  document.getElementById("mCat").textContent = `${String(i + 1).padStart(2, "0")} · ${NOMBRES[p.categoria]}`;
  document.getElementById("mDesc").textContent = p.descripcion;
  document.getElementById("mTech").textContent = p.tecnologias.join(" · ");
  document.getElementById("mLearn").textContent = p.aprendizaje;
  document.getElementById("mLink").href = p.enlace;
  document.getElementById("mCode").href = p.codigo;
  // Escena con portátil y móvil: solo si el proyecto tiene captura móvil ("movil" en proyectos.js)
  const conEscena = Boolean(p.movil);
  document.getElementById("mEscena").hidden = !conEscena;
  document.querySelector(".gallery-main").hidden = conEscena;
  if (conEscena) {
    document.getElementById("mPc").src = p.galeria[0];
    document.getElementById("mPc").alt = `${p.titulo} en ordenador`;
    document.getElementById("mMovil").src = p.movil;
    document.getElementById("mMovil").alt = `${p.titulo} en móvil`;
    // Dirección que se muestra en la barra del navegador de cada dispositivo
    const direccion = new URL(p.enlace, location.href);
    document.getElementById("mUrlPc").textContent = (direccion.host + direccion.pathname).replace(/\/$/, "");
    document.getElementById("mUrlMovil").textContent = direccion.host;
  }
  const multi = p.galeria.length > 1;
  document.getElementById("mPrev").hidden = !multi;
  document.getElementById("mNext").hidden = !multi;
  const thumbs = document.getElementById("mThumbs");
  thumbs.hidden = !multi;
  thumbs.innerHTML = p.galeria.map((src, k) => `<button aria-label="Imagen ${k + 1}"><img src="${src}" alt=""></button>`).join("");
  thumbs.querySelectorAll("button").forEach((b, k) => b.addEventListener("click", () => showPhoto(k)));
  showPhoto(0);
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
  if (ultimoFoco) ultimoFoco.focus();
}

modal.addEventListener("click", e => { if (e.target.hasAttribute("data-close")) closeModal(); });
document.getElementById("mPrev").addEventListener("click", () => showPhoto(foto - 1));
document.getElementById("mNext").addEventListener("click", () => showPhoto(foto + 1));
document.addEventListener("keydown", e => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") showPhoto(foto - 1);
  if (e.key === "ArrowRight") showPhoto(foto + 1);
});
// Deslizar con el dedo en móvil
(function swipe() {
  let x0 = null;
  const area = document.querySelector(".gallery-main");
  area.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  area.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) showPhoto(foto + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();

/* ---------- Aparición al hacer scroll ---------- */
(function reveal() {
  const items = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  items.forEach(el => io.observe(el));
})();

/* ---------- Contadores animados ---------- */
(function counters() {
  const els = document.querySelectorAll("[data-count]");
  const run = el => {
    const end = +el.dataset.count;
    if (reduceMotion) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1400;
    const step = t => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
  }, { threshold: .6 });
  els.forEach(el => io.observe(el));
})();

/* ---------- Copiar email ---------- */
(function copyMail() {
  const btn = document.getElementById("copyMail");
  const toast = document.getElementById("toast");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("c.cubilloscruz@gmail.com");
      toast.textContent = "Email copiado ✓";
    } catch {
      toast.textContent = "c.cubilloscruz@gmail.com";
    }
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  });
})();

/* ---------- Foto animada en Contacto (data-fx: codigo | particulas | pixel) ---------- */
(function avatarFx() {
  const fig = document.querySelector(".avatar");
  const cv = document.getElementById("codeFace");
  if (!fig || !cv) return;
  const img = fig.querySelector("img");
  const fx = fig.dataset.fx || "codigo";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { fig.classList.add("done"); return; }
  const done = () => fig.classList.add("done");
  let ctx, W, dpr;

  function setup() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = cv.height = Math.round(cv.clientWidth * dpr);
    ctx = cv.getContext("2d");
  }
  function sample(n) {
    const s = document.createElement("canvas"); s.width = s.height = n;
    const sx = s.getContext("2d");
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    sx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, n, n);
    return s;
  }

  /* --- Partículas que se juntan y se apartan del ratón --- */
  function particulas() {
    const N = 58, cell = W / N, src = sample(N);
    let data;
    try { data = src.getContext("2d").getImageData(0, 0, N, N).data; } catch (e) { return done(); }
    const ps = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const dx = x - N / 2 + .5, dy = y - N / 2 + .5;
      if (dx * dx + dy * dy > (N / 2) * (N / 2)) continue;          // solo dentro del círculo
      const k = (y * N + x) * 4, a = Math.random() * Math.PI * 2, d = W * (.6 + Math.random() * .5);
      const tx = x * cell + cell / 2, ty = y * cell + cell / 2;
      ps.push({ tx, ty, x: W / 2 + Math.cos(a) * d, y: W / 2 + Math.sin(a) * d, vx: 0, vy: 0,
        c: `rgb(${data[k]},${data[k + 1]},${data[k + 2]})`, delay: Math.random() * 600 });
    }
    let mx = -1e4, my = -1e4, hover = false, t0 = performance.now(), settled = false, raf;
    cv.parentElement.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) * dpr; my = (e.clientY - r.top) * dpr; });
    fig.addEventListener("pointerenter", () => { hover = true; if (!raf) loop(); });
    fig.addEventListener("pointerleave", () => { hover = false; mx = my = -1e4; });
    const R = W * .18;
    function loop() {
      const t = performance.now() - t0;
      ctx.fillStyle = "#07080a"; ctx.fillRect(0, 0, W, W);
      let moving = 0;
      for (const p of ps) {
        if (t < p.delay) continue;
        let ax = (p.tx - p.x) * .06, ay = (p.ty - p.y) * .06;
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < R * R) { const f = (1 - Math.sqrt(d2) / R) * 6; const d = Math.sqrt(d2) || 1; ax += dx / d * f; ay += dy / d * f; }
        p.vx = (p.vx + ax) * .78; p.vy = (p.vy + ay) * .78; p.x += p.vx; p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) > .05) moving++;
        ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, cell * .48, 0, 7); ctx.fill();
      }
      if (!settled && t > 1400 && moving < ps.length * .01) { settled = true; setTimeout(done, 400); }
      if (moving || hover || !settled) raf = requestAnimationFrame(loop); else raf = null;
    }
    loop();
  }

  /* --- Foto pixelada que se va enfocando --- */
  function pixel() {
    const steps = [4, 6, 9, 14, 20, 30, 44, 66, 100];
    ctx.imageSmoothingEnabled = false;
    const draw = n => { ctx.clearRect(0, 0, W, W); ctx.drawImage(sample(n), 0, 0, W, W); };
    let i = 0;
    (function next() {
      draw(steps[i]);
      if (++i < steps.length) setTimeout(next, i < 4 ? 260 : 170);
      else setTimeout(done, 150);
    })();
    fig.addEventListener("pointerenter", () => draw(16));
  }

  /* --- Foto que se escribe con caracteres de código --- */
  function codigo() {
    const RAMP = " .,:;-=+<>/(){}[]*#%$&@";   // de menos a más brillo
    const NOISE = "<>/{}()[];=+*#$&01";
    const N = 46, cell = W / N;
    let data;
    try { data = sample(N).getContext("2d").getImageData(0, 0, N, N).data; } catch (e) { return done(); }
    const cells = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const k = (y * N + x) * 4, r = data[k], g = data[k + 1], b = data[k + 2];
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255, bo = 1.6;
      cells.push({ x, y,
        ch: RAMP[Math.min(RAMP.length - 1, Math.floor(Math.pow(lum, .65) * RAMP.length))],
        col: `rgb(${Math.min(255, r * bo) | 0},${Math.min(255, g * bo) | 0},${Math.min(255, b * bo) | 0})`,
        t: y / N * 1400 + Math.random() * 700 });          // se "compila" de arriba abajo
    }
    ctx.font = `600 ${cell * 1.15}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const acc = getComputedStyle(document.documentElement).getPropertyValue("--acc").trim() || "#2ee6c5";
    const t0 = performance.now(), END = 2300;
    (function frame(now) {
      const t = now - t0;
      ctx.clearRect(0, 0, W, W);
      for (const c of cells) {
        const cx = c.x * cell + cell / 2, cy = c.y * cell + cell / 2;
        if (t >= c.t) { if (c.ch !== " ") { ctx.fillStyle = c.col; ctx.fillText(c.ch, cx, cy); } }
        else if (t > c.t - 500) { ctx.globalAlpha = .55; ctx.fillStyle = acc; ctx.fillText(NOISE[(Math.random() * NOISE.length) | 0], cx, cy); ctx.globalAlpha = 1; }
      }
      if (t < END) requestAnimationFrame(frame); else setTimeout(done, 700);
    })(t0);
  }

  function run() { setup(); fx === "pixel" ? pixel() : fx === "particulas" ? particulas() : codigo(); }
  const go = () => new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); run(); } }, { threshold: .5 }).observe(fig);
  if (img.complete && img.naturalWidth) go(); else img.addEventListener("load", go);
})();

/* ---------- Ventana HTML › CSS › JS ---------- */
(function layers() {
  const br = document.getElementById("browser");
  if (!br) return;
  const tabs = [...br.querySelectorAll(".br-tabs button")];
  const ind = br.querySelector(".br-ind"), cap = document.getElementById("brCap");
  const caps = {
    html: "<html> La estructura: contenido y significado.",
    css: "CSS: el diseño. Prueba el botón «Añadir»…",
    js: "JavaScript: la interacción. Ahora sí funciona."
  };
  const order = ["html", "css", "js"];
  let cur = "html", auto = true, timer;

  function set(l) {
    cur = l; br.dataset.layer = l;
    tabs.forEach(t => {
      const on = t.dataset.l === l;
      t.setAttribute("aria-selected", on);
      if (on) { ind.style.left = t.offsetLeft + "px"; ind.style.width = t.offsetWidth + "px"; }
    });
    cap.textContent = caps[l];
    if (l === "js") document.getElementById("shTip").classList.remove("show");
  }
  tabs.forEach(t => t.addEventListener("click", () => { auto = false; clearInterval(timer); set(t.dataset.l); }));
  // Cambia de capa sola hasta que el visitante pulse una pestaña
  const start = () => { set("html"); if (!reduceMotion) timer = setInterval(() => auto && set(order[(order.indexOf(cur) + 1) % 3]), 3200); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
  addEventListener("resize", () => set(cur));

  // Mini tienda: solo responde en la capa JS
  const count = document.getElementById("shCount"), bar = document.getElementById("shBar");
  const msg = document.getElementById("shMsg"), tip = document.getElementById("shTip"), cart = br.querySelector(".sh-cart");
  const GOAL = 60; let n = 0, total = 0, tt;
  br.querySelectorAll(".sh-add").forEach(b => b.addEventListener("click", () => {
    if (cur !== "js") { tip.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => tip.classList.remove("show"), 2200); return; }
    n++; total += +b.dataset.p;
    count.textContent = n;
    cart.classList.remove("pop"); void cart.offsetWidth; cart.classList.add("pop");
    bar.style.width = Math.min(100, total / GOAL * 100) + "%";
    msg.textContent = total >= GOAL ? `¡Envío gratis! Total: ${total} €` : `Te faltan ${GOAL - total} € para el envío gratis`;
  }));
})();

