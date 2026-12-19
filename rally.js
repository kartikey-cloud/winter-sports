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
  if (!ctx || typeof athlete === "undefined") return;
  motion.addEventListener("change", () => location.reload());
  if (!motion.matches) return;
  document.documentElement.classList.add("active");
  const ball = $(".ball"),
    art = $(".art"),
    beat = $("#beat"),
    skip = $(".skip");
  const fadeNodes = document.querySelectorAll("h1,.base,.orbit,.spark");
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const range = (x, a, b) => clamp((x - a) / (b - a));
  const smooth = (x) => x * x * (3 - 2 * x);
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (a, b, p) => smooth(range(p, a, b));
  const contact = 0.697,
    floorHit = 0.831;
  const keys = [
    [0, 45],
    [0.066, 95],
    [0.345, 338],
    [0.407, 385],
    [0.44, 410],
    [0.535, 475],
    [0.59, 616],
    [0.615, 640],
    [0.677, 752],
    [0.685, 880],
    [contact, 890],
    [0.756, 930],
    [0.856, 1016],
    [1, 1016],
  ];
  // Horizontal tracking and pull-back keep the full approach on the same stage.
  let w,
    h,
    distance,
    unit,
    ground,
    originX,
    originY,
    diameter,
    dirty = false;
  let hitX, hitY, radius, landing, compact;
  function player(p) {
    const idx = keys.findIndex(([time]) => time >= p);
    const [from, a] = keys[Math.max(0, idx - 1)],
      [to, b] = keys[idx];
    const frame = idx ? mix(a, b, range(p, from, to)) : a;
    const pull = ease(0.31, 0.472, p);
    const scale = mix(Math.min(0.58 * h, 0.86 * w) / 1000, unit, pull);
    const run = range(p, 0.039, 0.389);
    const x =
      -0.17 * w * (1 - ease(0, 0.115, p)) +
      mix(
        -0.125 * w,
        (compact ? 0.377 : 0.402) * w,
        run * (1.31 - 0.31 * run),
      ) +
      w *
        ((compact ? 0.037 : 0.103) * ease(0.375, 0.71, p) +
          (compact ? -0.04 : 0.026) * ease(0.696, 0.78, p));
    const angle =
      29 -
      35 * ease(0.32, 0.535, p) +
      44 * ease(0.586, 0.697, p) +
      10 * ease(0.697, 0.748, p) -
      19 * ease(0.749, 0.86, p);
    return athlete.pose(frame, x, ground, scale, angle);
  }
  function size() {
    w = hero.offsetWidth;
    h = hero.offsetHeight;
    distance = $("main").offsetHeight - stage.offsetHeight;
    compact = w / h < 1.22;
    const dpr = Math.min(devicePixelRatio, 1.65);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const box = art.getBoundingClientRect(),
      base = hero.getBoundingClientRect();
    diameter = box.width;
    originX = box.left - base.left + diameter / 2;
    originY = box.top - base.top + diameter / 2;
    unit = Math.min(h * 0.000374, w * 0.000755);
    ground = h * 0.84;
    radius = unit * 123;
    const { palm } = player(contact);
    hitX = palm[0] + radius * 0.79;
    hitY = palm[1] + radius * 0.22;
    landing = w * (compact ? 0.826 : 0.785);
    requestDraw();
  }
  function trajectory(p) {
    const approach = ease(0, 0.31, p);
    const set = range(p, 0.27, contact);
    const flight = range(p, contact, floorHit);
    const squash = Math.sin(Math.PI * range(p, 0.69, 0.713));
    const splat = ease(floorHit, 0.856, p);
    const expand = range(p, 0.85, 0.958) ** 1.65;
    let x = mix(originX, 0.795 * w, approach),
      y =
        mix(originY, 0.39 * h, approach) -
        0.086 * h * Math.sin(Math.PI * approach);
    let r = mix(diameter / 2, 1.32 * radius, ease(0, 0.252, p));
    if (p > 0.27) {
      x = mix(x, hitX, smooth(set ** (compact ? 3.36 : 1.7)));
      y = mix(y, hitY, smooth(set)) - 0.066 * h * Math.sin(Math.PI * set);
      r = mix(r, radius, smooth(set));
    }
    if (p > contact) {
      const zoom = Math.min(4.4, (w * 0.182) / radius);
      const size = 1 + (zoom - 1) * flight ** 2;
      r = radius * size;
      x = mix(hitX, landing, 1 - (1 - flight) ** (compact ? 4.4 : 2.12));
      y = mix(hitY, ground - radius * zoom, flight * (1.27 - 0.27 * flight));
      y += splat * r * 0.5;
      r += expand * 0.98 * Math.hypot(w, h);
    }
    const spin =
      320 * ease(0, 0.28, p) + 290 * set + 630 * flight + 105 * splat;
    return {
      x,
      y,
      r,
      spin,
      sx: 1 + 0.55 * splat - 0.21 * squash,
      sy: 1 - 0.5 * splat + 0.15 * squash,
    };
  }
  function streak(x, y, dx, dy, thick, color) {
    const length = Math.hypot(dx, dy) || 1;
    const nx = (dy / length) * thick,
      ny = (-dx / length) * thick;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + nx + dx * 0.18, y + ny + dy * 0.18);
    ctx.lineTo(x + dx, y + dy);
    ctx.lineTo(x - nx + dx * 0.18, y - ny + dy * 0.18);
    ctx.fill();
  }
  // The timeline holds the instant of contact, then lets the ball outrun the arm.
  // Integrate a short ramp into and out of the hold so reverse scroll follows it exactly.
  function timing(scroll) {
    const stops = [
      [0, 0],
      [0.6, 0.6],
      [0.664, 0.665],
      [0.691, contact],
      [0.711, contact],
      [0.729, 0.748],
      [0.796, floorHit],
      [0.843, 0.854],
      [1, 1],
    ];
    const i = stops.findIndex(([s]) => s >= scroll);
    if (i <= 0) return 0;
    const [s, a] = stops[i - 1],
      [end, b] = stops[i];
    return mix(a, b, range(scroll, s, end));
  }
  // The same camera projects the athlete's joints and the original DOM ball.
  function lens(p, scroll, body, orb) {
    const close = ease(0.465, 0.617, p) * (1 - ease(0.714, 0.789, p));
    const punch = ease(0.661, contact, p) * (1 - ease(0.714, 0.748, p));
    const recoil = range(scroll, 0.708, 0.755);
    const kick = Math.sin(13 * recoil) * Math.exp(-4 * recoil) * (1 - recoil);
    const rotation = -0.145 * close + 0.223 * punch + 0.033 * kick;
    const co = Math.cos(rotation),
      si = Math.sin(rotation);
    const [hx, hy] = body.head;
    const centerX = mix(hx, orb.x, 0.53),
      centerY = mix(hy, orb.y, 0.45);
    const tx = mix(centerX, w * 0.505, close) + kick * 12;
    const ty = mix(centerY, h * 0.434, close) + kick * 18;
    const dx = orb.x - centerX,
      dy = orb.y - centerY;
    const maxScale = Math.min(
      (w * 0.455) / (Math.abs(dx * co - dy * si) + orb.r),
      (h * 0.334) / (Math.abs(dx * si + dy * co) + orb.r),
    );
    const zoom =
      1 +
      close * (Math.max(1, Math.min(maxScale, compact ? 2.18 : 2.42)) - 1) +
      punch * 0.22;
    const view = new DOMMatrix()
      .translate(tx, ty)
      .rotate((rotation * 180) / Math.PI)
      .scale(zoom)
      .translate(-centerX, -centerY);
    const point = view.transformPoint({ x: orb.x, y: orb.y });
    return { view, zoom, close, punch, x: point.x, y: point.y, rotation };
  }
  function atmosphere(p, cam) {
    const { close, punch, x, y } = cam;
    if (!close && !punch) return;
    ctx.save();
    const size = Math.min(w, h);
    const glow = ctx.createRadialGradient(
      x,
      y,
      0,
      x,
      y,
      Math.hypot(w, h) * 0.77,
    );
    glow.addColorStop(0, "#22a8ff");
    glow.addColorStop(0.37, "#004ea5");
    glow.addColorStop(1, "#000f37");
    ctx.globalAlpha = close * 0.86;
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    // Perspective streaks converge on the palm as the camera pushes in.
    for (let i = 0; i < 124; i++) {
      const angle = i * 2.399963,
        cos = Math.cos(angle),
        sin = Math.sin(angle);
      const rand = Math.sin(i * 126.21) ** 2;
      const start = size * (0.35 + 0.48 * rand - 0.19 * punch);
      const len = size * (0.28 + 0.62 * Math.cos(i * 2.46) ** 2);
      ctx.globalAlpha = close * (0.045 + 0.23 * punch) * (0.5 + 0.5 * rand);
      streak(
        x + start * cos,
        y + start * sin,
        len * cos,
        len * sin,
        size * (i % 4 ? 0.0018 : 0.014),
        "#bde9ff",
      );
    }
    ctx.restore();
  }
  function hitEffects(p, scroll, cam) {
    const wave = range(scroll, 0.687, 0.749);
    if (wave === 0 || wave === 1) return;
    const size = Math.min(w, h),
      power = Math.sin(wave * Math.PI) ** 0.7;
    const spot = cam.view.transformPoint({ x: hitX, y: hitY });
    const r = radius * cam.zoom;
    ctx.save();
    ctx.translate(spot.x, spot.y);
    const flare = ctx.createRadialGradient(0, 0, r * 0.72, 0, 0, r * 3.5);
    flare.addColorStop(0, "#ffffff");
    flare.addColorStop(0.4, "#57d3ff66");
    flare.addColorStop(1, "#009bff00");
    ctx.fillStyle = flare;
    ctx.globalAlpha = 0.66 * power;
    ctx.fillRect(-4 * r, -4 * r, 8 * r, 8 * r);
    for (let i = 0; i < 3; i++) {
      ctx.globalAlpha = (1 - wave) * power;
      ctx.strokeStyle = i === 0 ? "white" : "#a7efff";
      ctx.lineWidth = (i === 0 ? 8 : 2) * power;
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        r + size * wave * (0.85 + 0.135 * i),
        r + size * wave * (0.26 + 0.04 * i),
        -0.78,
        0,
        2 * Math.PI,
      );
      ctx.stroke();
    }
    for (let i = 0; i < 60; i++) {
      const a = i * 2.4 + 0.12 * wave,
        d =
          r * (0.92 + (i % 7) * 0.09) +
          wave * wave * size * (0.37 + 0.7 * Math.sin(i * 12) ** 2);
      const len = r * (i % 3 ? 0.25 : 1.4) * (1 - wave);
      ctx.globalAlpha = power;
      streak(
        Math.cos(a) * d,
        Math.sin(a) * d,
        Math.cos(a) * len,
        Math.sin(a) * len,
        size * (i % 4 ? 0.003 : 0.009),
        i % 4 ? "#fff" : "#ffe069",
      );
    }
    ctx.restore();
  }

  function action(p, body, orb, cam, scroll) {
    const [x, y] = body.hip;
    const speed = ease(0.073, 0.175, p) * (1 - ease(0.329, 0.413, p));
    const jump = ease(0.404, 0.45, p) * (1 - ease(0.49, 0.59, p));
    const hit = ease(0.685, contact, p) * (1 - ease(contact, 0.743, p));
    const flight = range(p, contact, floorHit);
    const size = Math.min(h, w);
    ctx.clearRect(0, 0, w, h);
    atmosphere(p, cam);
    ctx.save();
    ctx.transform(
      cam.view.a,
      cam.view.b,
      cam.view.c,
      cam.view.d,
      cam.view.e,
      cam.view.f,
    );
    ctx.save();
    ctx.fillStyle = "#06166b55";
    ctx.beginPath();
    ctx.ellipse(
      x,
      ground + 3,
      unit * (370 - 170 * ease(0.414, 0.5, p)),
      unit * 29,
      0,
      0,
      2 * Math.PI,
    );
    ctx.fill();
    // Tapered strokes behind the runner, then the takeoff and the swing.
    for (let i = 0; i < 34; i++) {
      const f = (i * 0.61803 + p * 3) % 1;
      const len = (0.05 + (0.16 * (i % 5)) / 5) * size;
      const color = i % 6 ? "#b3eaff" : "#ffdf27";
      ctx.globalAlpha = (0.15 + 0.65 * Math.sin(f * Math.PI)) * speed;
      if (speed)
        streak(
          x - size * (0.07 + f * 0.52),
          y + size * (0.33 * Math.sin(i * 47)),
          -len,
          0.025 * len,
          1 + (i % 4) * 0.7,
          color,
        );
      ctx.globalAlpha = jump * Math.sin(f * Math.PI);
      if (jump)
        streak(
          x + size * 0.25 * Math.cos(i * 63),
          y + size * (0.2 + f * 0.42),
          -len * 0.25,
          len * 1.54,
          1 + (i % 3) * 0.7,
          color,
        );
      if (hit) {
        const a = i * 2.399,
          r = radius * (1.04 + 4 * (1 - hit));
        ctx.globalAlpha = hit;
        streak(
          hitX + r * Math.cos(a),
          hitY + r * Math.sin(a),
          len * Math.cos(a),
          len * Math.sin(a),
          unit * (i % 3 ? 7 : 19),
          i % 3 ? "#fffdf2" : "#ffdf27",
        );
      }
    }
    if (flight > 0 && flight < 1) {
      const tail = trajectory(Math.max(contact, p - 0.052));
      ctx.globalAlpha = 0.84 * Math.sin(flight * Math.PI);
      for (let i = -4; i <= 4; i++) {
        const f = i * 0.21 * orb.r;
        streak(
          orb.x + f,
          orb.y - f * 0.35,
          tail.x - orb.x,
          tail.y - orb.y,
          orb.r * 0.1,
          i % 3 ? "#c4eaff" : "#ffdf27",
        );
      }
    }
    ctx.restore();
    body.render(ctx);
    ctx.restore();
    hitEffects(p, scroll, cam);
  }
  function burst(node, radius) {
    const x = landing,
      y = ground;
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
    const p = timing(progress);
    const fade = 1 - ease(0.012, 0.135, p);
    const label = ease(0.106, 0.174, p) * (1 - ease(0.781, 0.83, p));
    const menuFade = 1 - ease(0.442, 0.565, p);
    visible(scene, p > 0 && p < 0.955);
    visible(hero, p < 0.98);
    visible(skip, (!$("nav").offsetWidth || p > 0.55) && p > 0.14 && p < 0.82);
    skip.classList.toggle("during-hit", p > 0.552);
    visible(details, p > 0.869);
    details.inert = p < 0.946;
    visible(ink, p > 0.85 && p < 1);
    if (p < 0.98) {
      for (const el of fadeNodes) el.style.opacity = fade;
      hero.style.setProperty("--fade", fade);
      $("header").style.opacity = menuFade;
      $("header").inert = p > 0.554;
      $(".base").inert = p > 0.1;
      $("h1").style.translate = -w * 0.42 * (1 - fade) + "px 0";
      const orb = trajectory(p);
      const body = player(p);
      const cam = lens(p, progress, body, orb);
      const k = (2 * orb.r * cam.zoom) / diameter;
      ball.style.transform =
        "translate(" +
        (cam.x - originX) +
        "px," +
        (cam.y - originY) +
        "px) scale(" +
        k * orb.sx +
        "," +
        k * orb.sy +
        ") rotate(calc(var(--turn,0deg) + " +
        (orb.spin + (cam.rotation * 180) / Math.PI) +
        "deg))";
      if (p > 0 && p < 0.955) {
        action(p, body, orb, cam, progress);
        const jump = p >= 0.394,
          smash = p >= 0.61;
        const slide = smash
          ? range(p, 0.61, 0.678)
          : jump
            ? range(p, 0.394, 0.49)
            : range(p, 0.09, 0.256);
        const alpha = smash
          ? 1
          : jump
            ? 1 - ease(0.558, 0.61, p)
            : 1 - ease(0.35, 0.394, p);
        beat.textContent = smash ? "SMASH!" : jump ? "JUMP." : "RUN.";
        beat.style.opacity =
          label * alpha * smooth(slide) * (1 - 0.94 * cam.close);
        beat.style.transform =
          "translateX(" + -32 * (1 - smooth(slide)) + "%) skewX(-8deg)";
        $(".tracker").style.opacity = label * (1 - ease(0.47, 0.555, p));
        $(".tracker i").style.transform = "scaleX(" + range(p, 0.1, 0.83) + ")";
      }
    }
    if (p > 0.85 && p < 1) {
      const r = 2 * Math.hypot(w, Math.max(h, details.offsetHeight));
      burst(ink, r * range(p, 0.85, 0.982) ** 1.6);
      burst(details, r * range(p, 0.869, 1) ** 1.6);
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
          ? 0.24 * distance
          : distance +
            (id === "#venue"
              ? Math.max(
                  0,
                  $("#venue").getBoundingClientRect().top -
                    details.getBoundingClientRect().top -
                    h * 0.32,
                )
              : 0);
    if (id === "#play" && scrollY < y) {
      scrollTo({ top: y, behavior: "smooth" });
      return;
    }
    scrollTo({ top: y, behavior: "instant" });
    draw();
    if (y >= distance) details.focus({ preventScroll: true });
    else if (y > 0)
      ($("nav").offsetWidth ? $("nav a") : skip).focus({ preventScroll: true });
    else $(".brand").focus({ preventScroll: true });
  }
  document.querySelectorAll('a[href^="#"]').forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        seek(a.hash);
      }),
  );
  $(".again").onclick = () => seek("#top");
  addEventListener("scroll", requestDraw, { passive: true });
  addEventListener("resize", size);
  new ResizeObserver(size).observe(stage);
  size();
  draw();
  document.fonts.ready.then(size);
  if (["#details", "#venue", "#play"].includes(location.hash))
    addEventListener("load", () => seek(location.hash));
})();
