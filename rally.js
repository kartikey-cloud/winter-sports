(() => {
  const $ = (s) => document.querySelector(s);
  const stage = $(".stage"),
    hero = $(".hero"),
    scene = $(".rally"),
    details = $("#details"),
    ink = $(".ink");
  const canvas = $("canvas"),
    ctx = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  if (!ctx) return;
  motion.addEventListener("change", () => location.reload());
  if (!motion.matches) return;
  document.documentElement.classList.add("active");
  const ball = $(".ball"),
    art = $(".art"),
    beat = $("#beat"),
    skip = $(".skip");
  const fadeNodes = document.querySelectorAll("header,h1,.base,.orbit,.spark");
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const range = (x, a, b) => clamp((x - a) / (b - a));
  const smooth = (x) => x * x * (3 - 2 * x);
  const mix = (a, b, t) => a + (b - a) * t;
  let w,
    h,
    distance,
    scale,
    left,
    top,
    compact,
    originX,
    originY,
    diameter,
    dirty = false,
    current = -1;
  const impact = ball.cloneNode();
  impact.className = "impact";
  scene.append(impact);
  const frames = [],
    last = 136;
  const queue = [1, last, 119];
  for (let step = 16; step >= 1; step /= 2)
    for (let i = 1; i <= last; i += step) if (!queue.includes(i)) queue.push(i);
  function load() {
    if (!queue.length) return;
    const i = queue.shift(),
      image = new Image();
    image.decoding = "async";
    image.onload = () => {
      frames[i] = image;
      if (scrollY > 0) requestDraw();
      if (i !== 1) load();
    };
    image.onerror = load;
    image.src = "v2/f/p" + String(i).padStart(3, "0") + ".jpg";
  }
  function size() {
    w = hero.offsetWidth;
    h = hero.offsetHeight;
    distance = $("main").offsetHeight - stage.offsetHeight;
    compact = w / h <= 1.2;
    const dpr = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = Math.min(h / 425, Math.max(w / 960, Math.min(h / 540, w / 795)));
    left =
      Math.min(0, (w - 960 * scale) * 0.38) +
      Math.max(0, (w - 960 * scale) / 2);
    top = (h - 540 * scale) / 2;
    const box = art.getBoundingClientRect(),
      base = hero.getBoundingClientRect();
    diameter = box.width;
    originX = box.left - base.left + diameter / 2;
    originY = box.top - base.top + diameter / 2;
    current = -1;
    requestDraw();
  }
  function paint(target) {
    let i = target;
    for (let d = 0; d < last; d++) {
      if (frames[target - d]) {
        i = target - d;
        break;
      }
      if (frames[target + d]) {
        i = target + d;
        break;
      }
    }
    if (!frames[i] || i === current) return;
    current = i;
    ctx.save();
    ctx.clearRect(0, 0, w, h);
    // The narrow layout keeps both the approach and the ball inside one slanted panel.
    if (compact) {
      const tilt = Math.min(0.05 * w, 24),
        edge = Math.max(top, 0);
      ctx.beginPath();
      ctx.moveTo(-5, edge + tilt);
      ctx.lineTo(w + 5, edge);
      ctx.lineTo(w + 5, h - edge - tilt);
      ctx.lineTo(-5, h - edge);
      ctx.closePath();
      ctx.strokeStyle = "#fffdf2";
      ctx.lineWidth = 14;
      ctx.stroke();
      ctx.clip();
    }
    // Follow the toss as it travels to the right edge of the drawing.
    const follow = smooth(range(i, 1, 24)) * (1 - smooth(range(i, 56, 78)));
    const camera = left + Math.min(0, w - 960 * scale) * 0.62 * follow;
    ctx.drawImage(frames[i], camera, top, 960 * scale, 540 * scale);
    ctx.restore();
  }
  function burst(node, radius) {
    const x = left + 656 * scale,
      y = top + 436 * scale;
    const points = [];
    for (let i = 0; i < 88; i++) {
      const angle = (i * Math.PI) / 44;
      const r =
        radius *
        (i % 2
          ? 0.68 + 0.08 * Math.sin(i * 37)
          : 1.05 + 0.29 * Math.sin(i * 13));
      points.push(
        (x + r * Math.cos(angle)).toFixed(1) +
          "px " +
          (y + r * Math.sin(angle)).toFixed(1) +
          "px",
      );
    }
    node.style.clipPath = "polygon(" + points.join(",") + ")";
  }
  function visible(node, show) {
    node.style.visibility = show ? "visible" : "hidden";
    node.inert = !show;
  }
  let progress = 0,
    previous = 0;
  function draw(now) {
    dirty = false;
    const target = clamp(scrollY / distance);
    // Ease wheel steps, but keep direct navigation and the ends of the stage exact.
    const dt = Math.max(8, Math.min(32, now - previous));
    previous = now || 0;
    if (
      !now ||
      !target ||
      target === 1 ||
      Math.abs(target - progress) > 0.14 ||
      Math.abs(target - progress) < 0.00012
    )
      progress = target;
    else {
      progress = mix(progress, target, 1 - Math.exp(-dt / 46));
      requestDraw();
    }
    const p = progress;
    const enter = smooth(range(p, 0, 0.108)),
      fade = 1 - smooth(range(p, 0.01, 0.09));
    visible(hero, p < 0.154);
    hero.inert = p > 0.085;
    visible(scene, p > 0.01 && p < 0.999);
    visible(skip, p > 0.13 && p < 0.866);
    visible(details, p > 0.87);
    details.inert = p < 0.93;
    visible(ink, p > 0.852 && p < 1);
    if (p < 0.16) {
      for (const el of fadeNodes) el.style.opacity = fade;
      hero.style.setProperty("--fade", fade);
      $("h1").style.translate = -w * 0.4 * (1 - fade) + "px 0";
      const dx = left + 758 * scale - originX,
        dy = top + 123 * scale - originY;
      ball.style.transform =
        "translate(" +
        dx * enter +
        "px," +
        (dy * enter - h * 0.12 * Math.sin(enter * Math.PI)) +
        "px) rotate(calc(var(--turn,0deg) + " +
        enter * 420 +
        "deg)) scale(" +
        mix(1, (118 * scale) / diameter, enter) +
        ")";
      ball.style.opacity = 1 - smooth(range(p, 0.125, 0.151));
    }
    if (p > 0.01 && p < 1) {
      const reveal = smooth(range(p, 0.067, 0.145));
      scene.style.clipPath =
        reveal === 1
          ? "none"
          : "circle(" +
            reveal * Math.hypot(w, h) +
            "px at " +
            (left + 758 * scale) +
            "px " +
            (top + 123 * scale) +
            "px)";
      // Stretch the apex, compress the strike, then hold contact for the ink transition.
      const keys = [
        [0, 1],
        [0.15, 1],
        [0.46, 76],
        [0.57, 91],
        [0.69, 115],
        [0.735, 119],
        [0.78, 123],
        [0.84, 136],
        [1, 136],
      ];
      const k = keys.findIndex(([x]) => x >= p);
      const [a, b] = keys[k - 1],
        [c, d] = keys[k];
      const frame = Math.round(mix(b, d, range(p, a, c)));
      paint(frame);
      const start = p < 0.47 ? 0.14 : p < 0.68 ? 0.47 : 0.68;
      beat.textContent = p < 0.47 ? "RUN." : p < 0.68 ? "JUMP." : "SMASH!";
      const snap = smooth(range(p, start, start + 0.034));
      beat.style.opacity = snap * (1 - range(p, 0.8, 0.84));
      beat.style.transform =
        "translateX(" + -60 * (1 - snap) + "%) rotate(-6deg) skewX(-8deg)";
      $(".tracker i").style.transform = "scaleX(" + range(p, 0.14, 0.85) + ")";
    }
    if (p > 0.01 && p < 1) {
      const crush = smooth(range(p, 0.837, 0.862));
      const expand = range(p, 0.852, 0.917) ** 1.4;
      const diameter = 164 * scale;
      impact.style.width = diameter + "px";
      impact.style.left = left + 663 * scale - diameter / 2 + "px";
      impact.style.top = top + 366 * scale - diameter / 2 + "px";
      impact.style.opacity = smooth(range(p, 0.837, 0.847));
      impact.style.transform =
        "translateY(" +
        crush * 32 * scale +
        "px) scale(" +
        (1 + crush * 0.52 + expand * 7) +
        "," +
        (1 - crush * 0.39 + expand * 6) +
        ") rotate(" +
        (crush * 50 + expand * 140) +
        "deg)";
    }
    if (p > 0.852 && p < 1) {
      const radius = 2 * Math.hypot(w, Math.max(h, details.offsetHeight));
      burst(ink, radius * range(p, 0.852, 0.98) ** 1.6);
      burst(details, radius * range(p, 0.87, 1) ** 1.6);
    } else if (p >= 1) details.style.clipPath = "none";
  }
  function requestDraw() {
    if (!dirty) {
      dirty = true;
      requestAnimationFrame(draw);
    }
  }
  function seek(id) {
    const y =
      id === "#top"
        ? 0
        : id === "#play"
          ? 0.16 * distance
          : distance +
            (id === "#venue"
              ? Math.max(
                  0,
                  $("#venue").getBoundingClientRect().top -
                    details.getBoundingClientRect().top -
                    h * 0.32,
                )
              : 0);
    scrollTo({ top: y, behavior: "instant" });
    draw();
    if (y >= distance) details.focus({ preventScroll: true });
    else if (y > 0) skip.focus({ preventScroll: true });
    else $(".brand").focus({ preventScroll: true });
  }
  document.querySelectorAll('a[href^="#"]').forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        seek(a.hash);
      }),
  );
  $(".again").onclick = () => seek("#play");
  addEventListener("scroll", requestDraw, { passive: true });
  addEventListener("resize", size);
  new ResizeObserver(size).observe(stage);
  size();
  draw();
  document.fonts.ready.then(size);
  if (["#details", "#venue", "#play"].includes(location.hash))
    addEventListener("load", () => seek(location.hash));
  load();
  function preload() {
    for (let i = 0; i < 5; i++) load();
  }
  addEventListener("scroll", preload, { once: true, passive: true });
})();
