(() => {
  const $ = (s) => document.querySelector(s);
  const stage = $(".stage"),
    hero = $(".hero"),
    scene = $(".rally"),
    details = $("#details");
  const canvas = $(".rally canvas"),
    ctx = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  if (!ctx || typeof athlete === "undefined") return;
  motion.addEventListener("change", () => location.reload());
  if (!motion.matches) return;
  document.documentElement.classList.add("active");
  const ball = $(".ball"),
    art = $(".art"),
    skip = $(".skip");
  const fadeNodes = document.querySelectorAll("h1,.base,.cover");
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const range = (x, a, b) => clamp((x - a) / (b - a));
  const smooth = (x) => x * x * (3 - 2 * x);
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (a, b, p) => smooth(range(p, a, b));
  const contact = 0.65,
    floorHit = 0.75,
    freeze = 0.655;
  let w,
    h,
    distance,
    unit,
    ground,
    originX,
    originY,
    diameter,
    dirty = false;
  let swing, hitX, hitY, radius, landing, compact, printR, printY;

  // The screen direction remains south until the last stride. Arc to a
  // profile view of the plant, then lift the camera alongside the spiker.
  const track = [
    // scroll, floor Y, model height, azimuth, pitch
    [0, -0.38, 0.34, 90, 54],
    [0.102, 0.205, 0.408, 90, 45],
    [0.179, 0.573, 0.49, 88, 33],
    [0.24, 0.752, 0.556, 81, 20],
    [0.288, 0.855, 0.62, 69, 11],
    [0.323, 0.886, 0.666, 55, 6],
    [0.379, 0.884, 0.62, 15, 1],
    [0.395, 0.885, 0.592, 11, 1],
    [0.422, 0.885, 0.572, 9, 1],
    [0.453, 0.884, 0.618, 18, 0],
    [0.475, 0.888, 0.563, 23, -2],
    [0.493, 0.89, 0.488, 26, -4],
    [0.546, 0.866, 0.411, 26, -6],
    [0.59, 0.86, 0.365, 35, -5],
    [0.65, 0.86, 0.365, 62, -5],
    [0.712, 0.86, 0.365, 67, 0],
    [0.775, 0.86, 0.365, 54, 6],
  ];
  function player(p) {
    const [floor, height, angle, pitch] = athlete.spline(track, p);
    const scale = Math.min(
      (unit * height) / 0.365,
      w *
        (0.000958 +
          0.00011 * ease(0.424, 0.455, p) * (1 - ease(0.455, 0.49, p))),
    );
    const approach = ease(0.339, 0.393, p);
    const travel =
      scale *
      (105 * ease(0.368, 0.479, p) +
        26 * ease(0.392, 0.45, p) * (1 - ease(0.45, 0.49, p)));
    const drift = compact
      ? 0.109 * ease(0.429, 0.479, p) * (1 - ease(0.538, 0.606, p))
      : 0;
    const x =
      w *
        (0.49 -
          drift -
          approach * (compact ? 0.027 : 0.061) -
          (compact ? 0.129 : 0.037) * ease(0.652, 0.716, p)) +
      (travel +
        w * (compact ? 0.027 : 0.061) * ease(0.49, 0.59, p) -
        scale * 105 * ease(0.49, 0.59, p));
    return athlete.pose(p, x, h * floor, scale, angle, pitch, true);
  }
  function size() {
    w = hero.offsetWidth;
    h = hero.offsetHeight;
    distance = $("main").offsetHeight - stage.offsetHeight;
    compact = w / h < 1.22;
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const box = art.getBoundingClientRect(),
      base = hero.getBoundingClientRect();
    diameter = box.width;
    originX = box.left - base.left + diameter / 2;
    originY = box.top - base.top + diameter / 2;
    unit = Math.min(h * 0.000365, w * 0.000765);
    ground = h * 0.86;
    radius = unit * 117;
    // Project the striking hand for the swept lines behind the wrist.
    swing = Array.from({ length: 55 }, (_, i) => player(0.59 + i * 0.002).palm);
    const { palm } = player(contact);
    hitX = palm[0] + radius * 0.907;
    hitY = palm[1] + radius * 0.21;
    landing = w * (compact ? 0.81 : 0.726);
    printY = Math.max(h, details.offsetHeight) * 0.5;
    printR = Math.max(w * 1.68, 1.6 * printY);
    requestDraw();
  }

  // This one sphere moves from poster to toss, palm, bounce and print.
  // The final 0.79 radian rotation matches the panel angle in the artwork.
  function trajectory(p) {
    const arc = ease(0, 0.235, p),
      set = ease(0.471, contact, p);
    const tossX = mix(
      originX,
      w * (compact ? 0.807 : 0.709),
      ease(0, 0.138, p),
    );
    const tossY =
      mix(originY, h * 0.214, arc) - h * 0.098 * Math.sin(arc * Math.PI);
    const reach = range(p, 0.23, contact);
    let x = mix(tossX, hitX, set) + radius * 0.81 * Math.sin(set * Math.PI);
    if (compact)
      x += w * 0.079 * ease(0.32, 0.461, p) * (1 - ease(0.53, 0.603, p));
    let y =
      mix(tossY, hitY, set) -
      radius *
        (2.05 +
          (compact ? 0.81 : 0) *
            ease(0.32, 0.435, p) *
            (1 - ease(0.435, 0.53, p))) *
        Math.sin(reach * Math.PI) +
      radius *
        (compact ? 0.46 : 1.12) *
        ease(0.446, 0.525, p) *
        (1 - ease(0.525, 0.588, p));
    let r = mix(diameter * 0.5, radius, ease(0, 0.17, p));
    const smack = ease(0.646, contact, p) * (1 - ease(contact, 0.666, p));
    let sx = 1 - 0.124 * smack,
      sy = 1 + 0.052 * smack;
    const spin =
      0.79 +
      Math.PI * 6 -
      5.04 * (1 - arc) -
      3.3 * (1 - ease(0.21, contact, p)) -
      11.3 * (1 - ease(contact, 0.939, p));
    if (p >= contact) {
      const fly = range(p, contact, floorHit),
        bounce = range(p, floorHit, 0.956);
      const flatten = ease(0.735, floorHit, p) * (1 - ease(floorHit, 0.767, p));

      const grow = bounce ** 3.25;
      const bounceR = Math.min(w * 0.148, radius * 2.48);
      sx += 0.23 * flatten;
      sy -= 0.25 * flatten;
      r = mix(radius, bounceR, fly * fly) + (printR - bounceR) * grow;
      x = mix(hitX, landing, fly * (1.95 - 0.95 * fly));
      y = mix(hitY, ground - bounceR * sy, fly * (0.68 + 0.32 * fly));
      if (p >= floorHit) {
        const rebound = range(p, floorHit, 0.858);
        x = mix(landing, w * 0.5, ease(floorHit, 0.895, p));
        y = mix(ground - bounceR * sy, 0.364 * h, 2 * rebound - rebound ** 2);
        y = mix(y, printY, ease(0.858, 0.956, p));
      }
    }
    return { x, y, r, sx, sy, spin };
  }

  // Scroll distance and physical time are separate. Accelerate through
  // takeoff, stretch the last fraction of the wind-up, then snap to contact.
  const pace = [
    [0, 0],
    [0.12, 0.133],
    [0.26, 0.261],
    [0.34, 0.342],
    [0.393, 0.395],
    [0.416, 0.417],
    [0.433, 0.453],
    [0.467, 0.503],
    [0.5, 0.541],
    [0.542, 0.576],
    [0.572, 0.589],
    [0.605, 0.599],
    [0.622, 0.609],
    [0.648, contact],
    [0.659, contact],
    [0.75, 0.75],
    [1, 1],
  ];
  // Camera cues are keyed to the scroll clock, so the camera still moves
  // through the slow-motion beat at the apex.
  const framing = [
    // scroll, eye close-up, ball bias, roll
    [0, 0, 0, 0],
    [0.285, 0, 0, 0],
    [0.392, 0, 0, -2],
    [0.432, 0, 0, -3],
    [0.476, 0, 0.085, 1],
    [0.503, 0.015, 0.16, 2],
    [0.529, 0.32, 0.04, 2],
    [0.557, 0.89, 0, 1],
    [0.578, 0.98, 0, -1],
    [0.598, 1, 0, -2],
    [0.609, 0.95, 0, -2.5],
    [0.625, 0.563, 0.012, -3],
    [0.64, 0.124, 0.27, -5],
    [0.65, 0, 0.43, -6],
    [0.69, 0, 0.41, -2],
    [0.735, 0, 0.4, 0],
  ];
  function lens(p, scroll, body, orb) {
    const [focus, bias, rotation] = athlete.spline(framing, scroll);
    const follow = ease(0.477, 0.548, p) * (1 - ease(0.655, 0.737, p));
    const punch =
      ease(0.636, freeze, scroll) * (1 - ease(freeze, 0.705, scroll));
    const close = ease(0.278, 0.45, p) * (1 - ease(0.665, 0.767, p));
    const eyeZoom = Math.min(w / 103, h / 52) / body.head[3];
    const wide = 1 + follow * (compact ? 0.48 : 1.02);
    const zoom = wide * Math.pow(eyeZoom / wide, focus) + 0.115 * punch;
    const aim = ease(0.018, 0.7, focus);
    const cx = mix(mix(body.head[0], body.eyes[0], aim), orb.x, bias);
    const cy = mix(mix(body.head[1], body.eyes[1], aim), orb.y, bias);
    const tx = mix(cx, w * mix(0.473, 0.5, aim), follow);
    const ty = mix(
      cy,
      h * mix(0.292 + 0.161 * ease(0.538, 0.591, p), 0.494, aim),
      follow,
    );
    const view = new DOMMatrix()
      .translate(tx, ty)
      .rotate(rotation)
      .scale(zoom)
      .translate(-cx, -cy);
    const point = view.transformPoint({ x: orb.x, y: orb.y });
    return {
      view,
      zoom,
      close,
      punch,
      x: point.x,
      y: point.y,
      rotation,
      fx: tx,
      fy: ty,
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
  function atmosphere(cam) {
    const { close, punch, fx: x, fy: y } = cam;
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
    glow.addColorStop(0, "#0955de");
    glow.addColorStop(0.37, "#062769");
    glow.addColorStop(1, "#000e2d");
    ctx.globalAlpha = close * 0.39;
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
  function hitEffects(scroll, cam) {
    const wave = range(scroll, 0.645, 0.707);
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
        i % 4 ? "#fff" : "#77e3ff",
      );
    }
    ctx.restore();
  }

  // A low spray at the shoe soles gives the viewer a fixed point to
  // measure the rise against, even as the camera starts to track upward.
  function pushOff(p) {
    const t = range(p, 0.448, 0.532);
    if (t <= 0 || t >= 1) return;
    const a = 1 - (1 - t) ** 2;
    const size = Math.min(w * 0.44, h * 0.37);
    ctx.save();
    ctx.translate(w * 0.515, h * 0.887);
    for (let i = 0; i < 33; i++) {
      const direction = i % 2 ? 1 : -1;
      const seed = Math.sin(71 * i) ** 2;
      const spread = size * direction * (0.075 + a * (0.2 + 0.91 * seed));
      const elevation = size * (0.06 + 0.25 * Math.sin(i * 2.85) ** 2);
      const y = -elevation * (2.7 * t - 2.4 * t * t);
      ctx.globalAlpha = (1 - t) ** 1.5 * (i % 4 ? 0.75 : 1) * ease(0, 0.09, t);
      streak(
        spread,
        y,
        -spread * 0.31,
        -y * 0.5,
        size * (i % 4 ? 0.006 : 0.017),
        i % 3 ? "#1a72ff" : "#fffbed",
      );
    }
    ctx.restore();
  }
  function action(p, body, orb, cam, scroll) {
    ctx.clearRect(0, 0, w, h);
    atmosphere(cam);
    pushOff(p);
    const power = ease(0.411, 0.458, p) * (1 - ease(0.474, 0.553, p));
    if (power) {
      const chest = cam.view.transformPoint({
        x: body.shoulder[0],
        y: body.shoulder[1],
      });
      press.flash(
        ctx,
        chest.x,
        chest.y,
        Math.min(h * 0.57, w * 0.69),
        power,
        range(p, 0.38, 0.55),
      );
    }
    press.flash(
      ctx,
      cam.x,
      cam.y,
      Math.min(h * 0.78, w * 0.84),
      cam.punch,
      range(scroll, 0.63, 0.705),
    );
    ctx.save();
    const { a, b, c, d, e, f } = cam.view;
    ctx.transform(a, b, c, d, e, f);
    // Downward parallax from the runner, with lines lifting off on takeoff.
    const run = ease(0.048, 0.19, p) * (1 - ease(0.326, 0.42, p));
    const lift = ease(0.428, 0.462, p) * (1 - ease(0.485, 0.542, p));
    const [x, y] = body.hip;
    ctx.save();
    if (run || lift) {
      for (let i = 0; i < 44; i++) {
        const dir = i % 2 ? 1 : -1;
        const offset = w * (0.069 + 0.465 * Math.sin(i * 12.32) ** 2) * dir;
        const height = (p * 5.8 + i * 0.618) % 1;
        const origin = y + h * (height - 0.53);
        const len = h * (0.042 + (0.28 + 0.27 * lift) * Math.sin(i * 245) ** 2);
        ctx.globalAlpha = (run * 0.23 + lift * 0.77) * (0.3 + 0.7 * height);
        streak(
          x + offset,
          origin,
          -offset * 0.21,
          -len * (run - lift),
          unit * (i % 6 ? 2.5 : 8),
          "#a5e5ff",
        );
      }
    }
    const jump = ease(0.45, 0.523, p) * (1 - ease(0.64, 0.76, p));
    const floorY = h * athlete.spline(track, p)[0];
    ctx.globalAlpha = 0.38 - 0.3 * jump;
    ctx.fillStyle = "#000824";
    ctx.beginPath();
    ctx.ellipse(
      x,
      floorY,
      unit * (245 - 115 * jump),
      unit * (47 - 25 * jump),
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.restore();

    const flight = range(p, contact, floorHit);
    if (flight > 0 && flight < 1) {
      const tail = trajectory(Math.max(contact, p - 0.04));
      ctx.globalAlpha = 0.8 * Math.sin(flight * Math.PI);
      for (let i = -4; i <= 4; i++) {
        const lateral = i * 0.21 * orb.r;
        streak(
          orb.x + lateral,
          orb.y - lateral * 0.35,
          tail.x - orb.x,
          tail.y - orb.y,
          orb.r * 0.093,
          i % 3 ? "#c4eaff" : "#fff",
        );
      }
    }
    const speed = ease(0.612, contact, p) * (1 - ease(0.659, 0.694, p));
    if (speed) {
      const end = Math.min((p - 0.59) / 0.002, swing.length - 1);
      for (const side of [-1, 0, 1]) {
        ctx.beginPath();
        for (let i = 0; i <= 22; i++) {
          const t = Math.max(0, end - 22 + i),
            j = Math.min(swing.length - 2, Math.floor(t));
          const [x, y] = swing[j],
            [x2, y2] = swing[j + 1];
          const offset =
            (side * radius * 0.16) / Math.max(0.01, Math.hypot(x2 - x, y2 - y));
          ctx.lineTo(
            mix(x, x2, t - j) + (y - y2) * offset,
            mix(y, y2, t - j) + (x2 - x) * offset,
          );
        }
        ctx.strokeStyle = side ? "#b9f2ff" : "#fff";
        ctx.globalAlpha = (side ? 0.82 : 0.28) * speed;
        ctx.lineWidth = (side ? 4 : 25) * unit;
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    body.render(ctx);
    if (p > 0.665 && p < 0.857) {
      const bounce = range(p, floorHit, 0.815);
      const weight = ease(0.665, floorHit, p) * (1 - ease(floorHit, 0.857, p));
      ctx.globalAlpha = weight * 0.5;
      ctx.fillStyle = "#000824";
      ctx.beginPath();
      ctx.ellipse(
        orb.x,
        ground,
        radius * (1.7 + weight * 1.8),
        radius * (0.18 + 0.26 * weight),
        0,
        0,
        2 * Math.PI,
      );
      ctx.fill();
      if (bounce > 0 && bounce < 1) {
        ctx.globalAlpha = weight * (1 - bounce);
        ctx.lineWidth = radius * 0.15;
        ctx.strokeStyle = "#cbf8ff";
        ctx.beginPath();
        ctx.ellipse(
          landing,
          ground,
          radius * (1 + 7 * bounce),
          radius * (0.23 + bounce),
          0,
          0,
          2 * Math.PI,
        );
        ctx.stroke();
        for (let i = 0; i < 27; i++) {
          const a = i * 2.39996;
          const r = radius * (1 + bounce * (5 + (i % 5)));
          streak(
            landing + r * Math.cos(a),
            ground + r * Math.sin(a) * 0.26,
            r * 0.24 * Math.cos(a),
            r * 0.15 * Math.sin(a),
            radius * 0.067,
            "white",
          );
        }
      }
    }
    ctx.restore();
    hitEffects(scroll, cam);
  }
  function visible(node, show) {
    node.style.visibility = show ? "visible" : "hidden";
    node.inert = !show;
  }
  let progress = 0,
    previous = 0;
  function draw(now) {
    dirty = false;
    const target = clamp(scrollY / Math.max(1, distance));
    // Ease wheel steps, but keep direct navigation and the ends of the stage exact.
    const dt = Math.max(8, Math.min(32, now - previous));
    previous = now || 0;
    if (
      !now ||
      !target ||
      target === 1 ||
      Math.abs(target - progress) > 0.35 ||
      Math.abs(target - progress) < 0.00012
    )
      progress = target;
    else {
      // Cap the distance a coarse wheel step can advance through contact.
      const next = mix(progress, target, 1 - Math.exp(-dt / 76));
      const limit =
        dt *
        (progress > 0.5 && progress < 0.65
          ? 0.000325
          : progress > 0.11 && progress < 0.345
            ? 0.00046
            : progress > 0.345 && progress < 0.71
              ? 0.000595
              : 0.00118);
      progress += Math.max(-limit, Math.min(limit, next - progress));
      requestDraw();
    }
    const [p] = athlete.spline(pace, progress);
    const fade = 1 - ease(0.004, 0.095, p);
    const menuFade = 1 - ease(0.035, 0.084, p);
    const label = ease(0.098, 0.16, p) * (1 - ease(0.28, 0.339, p));
    const show = ease(0.923, 0.976, p);
    const animated = p > 0 && p < 0.921;
    visible(scene, animated);
    visible(skip, p > 0.093 && p < 0.875);
    skip.style.opacity = ease(0.093, 0.125, p) * (1 - ease(0.838, 0.875, p));
    visible(details, show > 0);
    details.inert = show < 0.72;
    for (const el of fadeNodes) el.style.opacity = fade;
    $(".cover").style.transform =
      "translateY(" +
      (1 - fade) * 12 +
      "%) scale(" +
      (1 + 0.145 * (1 - fade)) +
      ")";
    $("header").style.opacity = menuFade;
    $("header").inert = p > 0.078;
    $(".base").inert = p > 0.1;
    $("h1").style.translate = "0 " + -0.25 * h * (1 - fade) + "px";
    const orb = trajectory(p);
    const body = player(p);
    const cam = lens(p, progress, body, orb);
    const k = (2 * orb.r * cam.zoom) / diameter;
    const turn = 1 - ease(0, 0.18, p);
    ball.style.transform =
      "translate(" +
      (cam.x - originX) +
      "px," +
      (cam.y - originY) +
      "px) scale(" +
      k * orb.sx +
      "," +
      k * orb.sy +
      ") rotate(calc(" +
      (orb.spin + (cam.rotation * Math.PI) / 180) +
      "rad + var(--turn,0deg) * " +
      turn +
      "))";
    if (animated) {
      action(p, body, orb, cam, progress);
      $(".tracker").style.opacity = label;
      $(".tracker i").style.transform =
        "scaleX(" + range(p, 0.086, 0.339) + ")";
    }
    details.style.opacity = show;
    details.style.transform =
      show && show < 1
        ? "translateY(" + (orb.y - printY) + "px) scale(" + orb.r / printR + ")"
        : "none";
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
