// Articulated athlete and pose curves adapted from the original classic.html canvas.
const athlete = (() => {
  "use strict";
  const e = 2 * Math.PI,
    o = Math.PI / 180,
    n = (t, e = 0, o = 1) => (t < e ? e : t > o ? o : t),
    a = (t, e, o) => t + (e - t) * o,
    s = (t, e, o) => n((o - t) / (e - t)),
    l = (t) => t * t * (3 - 2 * t),
    c = (t, e, o) => l(s(t, e, o)),
    r = (t) => 1 - (1 - t) * (1 - t) * (1 - t),
    h = (t) => {
      const e = 43758.5453 * Math.sin(127.1 * t + 311.7);
      return e - Math.floor(e);
    },
    i = (t, e = 0) => {
      const o = Math.floor(t),
        n = t - o,
        s = n * n * (3 - 2 * n);
      return a(h(o + 57.31 * e), h(o + 1 + 57.31 * e), s);
    },
    f = (t, e, o = 1) => [t[0] + e[0] * o, t[1] + e[1] * o, t[2] + e[2] * o],
    u = (t, e) => [t[0] - e[0], t[1] - e[1], t[2] - e[2]],
    d = (t, e) => [t[0] * e, t[1] * e, t[2] * e],
    p = (t, e) => t[0] * e[0] + t[1] * e[1] + t[2] * e[2],
    m = (t, e) => [
      t[1] * e[2] - t[2] * e[1],
      t[2] * e[0] - t[0] * e[2],
      t[0] * e[1] - t[1] * e[0],
    ],
    M = (t) => {
      const e = Math.hypot(t[0], t[1], t[2]) || 1;
      return [t[0] / e, t[1] / e, t[2] / e];
    },
    F = (t, e, o) => [a(t[0], e[0], o), a(t[1], e[1], o), a(t[2], e[2], o)],
    w = (t, e, o = 0.5) => [a(t[0], e[0], o), a(t[1], e[1], o)],
    g = (t) => [
      parseInt(t.slice(1, 3), 16),
      parseInt(t.slice(3, 5), 16),
      parseInt(t.slice(5, 7), 16),
    ],
    y = (t, e, o) => {
      const n = g(t),
        s = g(e);
      return (
        "#" +
        [0, 1, 2]
          .map((t) =>
            Math.round(a(n[t], s[t], o))
              .toString(16)
              .padStart(2, "0"),
          )
          .join("")
      );
    },
    k = {
      p: [0, 0, 0],
      f: [0, 0, -1],
      r: [1, 0, 0],
      u: [0, 1, 0],
      F: 1e3,
      cx: 0,
      cy: 0,
    };
  function v(t, e, n, a, s, l, c, r = 0) {
    const h = e * o,
      i = n * o,
      u = Math.cos(h),
      p = Math.sin(h),
      M = Math.cos(i),
      F = [-M * p, -Math.sin(i), -M * u];
    let w = [u, 0, -p],
      g = m(w, F);
    if (r) {
      const t = Math.cos(r * o),
        e = Math.sin(r * o),
        n = f(d(w, t), g, e),
        a = f(d(g, t), w, -e);
      ((w = n), (g = a));
    }
    ((k.p = f(t, F, -a)),
      (k.f = F),
      (k.r = w),
      (k.u = g),
      (k.F = s * a),
      (k.cx = l),
      (k.cy = c));
  }
  function N(t) {
    const e = t[0] - k.p[0],
      o = t[1] - k.p[1],
      n = t[2] - k.p[2],
      a = k.f,
      s = k.r,
      l = k.u,
      c = e * a[0] + o * a[1] + n * a[2],
      r = k.F / Math.max(c, 10);
    return [
      k.cx + (e * s[0] + o * s[1] + n * s[2]) * r,
      k.cy - (e * l[0] + o * l[1] + n * l[2]) * r,
      c,
      r,
    ];
  }
  const b = (t) => M(u(k.p, t)),
    x = 324,
    E = 44,
    T = 172,
    P = 154,
    S = 256,
    A = 250,
    C = 112,
    I = 58,
    B = [
      [0, 50, 54, 0],
      [0.3, 48, 50, 0],
      [0.72, 36, 38, 0],
      [1, 31, 33, 0],
    ],
    W = [
      [0, 30, 32, 0],
      [0.2, 31, 37, 6],
      [0.45, 26, 31, 6],
      [0.75, 18, 20, 2],
      [1, 15, 17, 0],
    ],
    R = [
      [0, 37, 38, 0],
      [0.3, 36, 36, 0],
      [0.8, 26, 26, 0],
      [1, 25, 25, 0],
    ],
    D = [
      [0, 26, 26, 0],
      [0.25, 30, 27, 0],
      [0.7, 22, 20, 0],
      [1, 17, 15, 0],
    ],
    J = [
      [0, 40, 42, 0],
      [1, 40, 42, 0],
    ],
    L = (t, e) => {
      for (let o = 1; o < t.length; o++)
        if (e <= t[o][0]) {
          const s = t[o - 1],
            c = t[o],
            r = l(n((e - s[0]) / (c[0] - s[0])));
          return [a(s[1], c[1], r), a(s[2], c[2], r), a(s[3], c[3], r)];
        }
      const o = t[t.length - 1];
      return [o[1], o[2], o[3]];
    },
    q = (t, e, n) => {
      const a = Math.sin(t * o),
        s = Math.cos(t * o),
        l = Math.cos(e * o);
      return [a * l, -s * l, n * Math.sin(e * o)];
    };
  function j(t) {
    const e = {},
      a = t.lean * o,
      s = (t.lean + t.arch) * o,
      l = 38 * t.tw * o,
      c = 24 * t.htw * o,
      r = [Math.sin(a), Math.cos(a), 0],
      h = [Math.sin(s), Math.cos(s), 0],
      i = [Math.cos(a), -Math.sin(a), 0],
      u = [Math.cos(s), -Math.sin(s), 0];
    ((e.P = [0, 0, 0]),
      (e.up0 = r),
      (e.up1 = h),
      (e.fw0 = i),
      (e.fw1 = u),
      (e.tw = l),
      (e.ht = c),
      (e.mid = f(e.P, r, 0.5 * x)),
      (e.neck = f(e.mid, h, 0.5 * x)));
    const d = [u[0] * Math.sin(l), u[1] * Math.sin(l), Math.cos(l)],
      p = [i[0] * Math.sin(c), i[1] * Math.sin(c), Math.cos(c)];
    ((e.lat0 = p), (e.lat1 = d));
    const F = f(e.neck, h, -34);
    for (const [a, s] of [
      ["N", 1],
      ["F", -1],
    ]) {
      const l = t["a" + a],
        c = 18 * n((l - 40) / 52) * n((330 - l) / 50),
        r = f(f(F, d, s * C), h, c),
        i = q(l, t["ab" + a], s),
        u = q(l + t["e" + a], t["fb" + a], s),
        m = q(l + t["e" + a] + t["w" + a], 0.6 * t["fb" + a], s);
      ((e["s" + a] = r),
        (e["E" + a] = f(r, i, T)),
        (e["W" + a] = f(e["E" + a], u, P)),
        (e["dh" + a] = m),
        (e["tip" + a] = f(e["W" + a], m, 92)));
      const M = f(e.P, p, s * I),
        w = t["h" + a],
        g = w - t["k" + a];
      ((e["h" + a] = M),
        (e["K" + a] = f(M, q(w, t["lb" + a], s), S)),
        (e["A" + a] = f(e["K" + a], q(g, 0.4 * t["lb" + a], s), A)));
      const y = (g + 90 + t["f" + a]) * o,
        k = [Math.sin(y), -Math.cos(y), 0],
        v = [k[1], -k[0], 0];
      ((e["fd" + a] = k),
        (e["sd" + a] = v),
        (e["toe" + a] = f(f(e["A" + a], k, 102), v, 50)),
        (e["heel" + a] = f(f(e["A" + a], k, -46), v, 50)));
    }
    const w = t.head * o,
      g = t.hy * o,
      y = [Math.cos(w) * Math.cos(g), Math.sin(w), Math.cos(w) * Math.sin(g)];
    return (
      (e.dF = y),
      (e.dR = M(m(y, [0, 1, 0]))),
      (e.dU = m(e.dR, y)),
      (e.head = f(f(e.neck, M(f(h, [0, 1, 0], 0.76)), E + 52), u, 22)),
      (e.drop = -Math.min(e.toeN[1], e.heelN[1], e.toeF[1], e.heelF[1])),
      e
    );
  }
  const z = [
      "P",
      "mid",
      "neck",
      "sN",
      "sF",
      "EN",
      "EF",
      "WN",
      "WF",
      "tipN",
      "tipF",
      "hN",
      "hF",
      "KN",
      "KF",
      "AN",
      "AF",
      "toeN",
      "toeF",
      "heelN",
      "heelF",
      "head",
    ],
    U = [
      "up0",
      "up1",
      "fw0",
      "fw1",
      "lat0",
      "lat1",
      "dF",
      "dR",
      "dU",
      "fdN",
      "fdF",
      "sdN",
      "sdF",
      "dhN",
      "dhF",
    ],
    H = (t, e, n = 0) => {
      const a = Object.assign({}, t),
        s = Math.cos(n * o),
        l = Math.sin(n * o),
        c = (t) => [t[0] * s - t[2] * l, t[1], t[0] * l + t[2] * s];
      for (const o of z) a[o] = f(c(t[o]), e);
      for (const e of U) a[e] = c(t[e]);
      return ((a.Z = c([0, 0, 1])), a);
    };
  function O(t, e) {
    const o = t.length,
      n = new Array(o);
    for (let a = 0; a < o; a++) {
      const s = t[Math.max(0, a - 1)].c,
        l = t[Math.min(o - 1, a + 1)].c,
        c = M(u(l, s));
      let r = e;
      Math.abs(p(r, c)) > 0.95 && (r = [1, 0, 0.01]);
      const h = M(f(r, c, -p(r, c))),
        i = m(c, h),
        d = t[a].r;
      n[a] = {
        c: f(t[a].c, i, d[2] || 0),
        u: h,
        v: i,
        a: d[0],
        b: d[1],
        ao: t[a].ao || 0,
      };
    }
    return n;
  }
  function $(t, e, o, n, a, s, l, c = 0, r = 2) {
    const h = [];
    for (let o = 0; o <= s; o++) {
      const a = o / s;
      a >= c - 1e-6 && a <= r + 1e-6 && h.push({ c: F(t, e, a), r: L(n, a) });
    }
    for (let t = 1; t <= l; t++) {
      const n = t / l;
      1 + n >= c - 1e-6 &&
        1 + n <= r + 1e-6 &&
        h.push({ c: F(e, o, n), r: L(a, n) });
    }
    return h;
  }
  const K = {};
  function _(t, o) {
    const n = ((t) =>
      K[t] ||
      (K[t] = Array.from({ length: t }, (o, n) => [
        Math.cos((n / t) * e),
        Math.sin((n / t) * e),
      ])))(o);
    for (const a of t) {
      ((a.w = new Array(o)), (a.n = new Array(o)), (a.s = new Array(o)));
      const t = a.c,
        s = a.u,
        l = a.v,
        c = a.wv || 0,
        r = a.ph || 0;
      for (let h = 0; h < o; h++) {
        const i = n[h][0],
          f = n[h][1],
          u = c
            ? 1 +
              c * Math.sin(((3 * h) / o) * e + r) +
              0.6 * c * Math.sin(((7 * h) / o) * e + 1.7 * r)
            : 1,
          d = a.a * u,
          p = a.b * u,
          m = [
            t[0] + s[0] * d * i + l[0] * p * f,
            t[1] + s[1] * d * i + l[1] * p * f,
            t[2] + s[2] * d * i + l[2] * p * f,
          ];
        ((a.w[h] = m),
          (a.n[h] = M([
            s[0] * i * p + l[0] * f * d,
            s[1] * i * p + l[1] * f * d,
            s[2] * i * p + l[2] * f * d,
          ])),
          (a.s[h] = N(m)));
      }
    }
  }
  const Y = (t, e, o) =>
    (e[0] - t[0]) * (o[1] - t[1]) - (e[1] - t[1]) * (o[0] - t[0]);
  function Z(t) {
    const e = (t = t.slice().sort((t, e) => t[0] - e[0] || t[1] - e[1])).length,
      o = [];
    for (let n = 0; n < e; n++) {
      for (; o.length >= 2 && Y(o[o.length - 2], o[o.length - 1], t[n]) <= 0;)
        o.pop();
      o.push(t[n]);
    }
    for (let n = e - 2, a = o.length + 1; n >= 0; n--) {
      for (; o.length >= a && Y(o[o.length - 2], o[o.length - 1], t[n]) <= 0;)
        o.pop();
      o.push(t[n]);
    }
    return (o.pop(), o);
  }
  function V(t, e) {
    const o = Z(e);
    t.moveTo(o[0][0], o[0][1]);
    for (let e = 1; e < o.length; e++) t.lineTo(o[e][0], o[e][1]);
    t.closePath();
  }
  function G(t, e, o, n, a, s, l) {
    const c = new Path2D(),
      r = k.p;
    let h = !1;
    for (let t = a; t < s; t++) {
      const a = e[t],
        s = e[t + 1];
      for (const t of n) {
        const e = (t + 1) % o,
          n = a.w[t],
          l = a.n[t],
          i = a.n[e];
        (l[0] + i[0]) * (r[0] - n[0]) +
          (l[1] + i[1]) * (r[1] - n[1]) +
          (l[2] + i[2]) * (r[2] - n[2]) <
          0 ||
          (c.moveTo(a.s[t][0], a.s[t][1]),
          c.lineTo(a.s[e][0], a.s[e][1]),
          c.lineTo(s.s[e][0], s.s[e][1]),
          c.lineTo(s.s[t][0], s.s[t][1]),
          c.closePath(),
          (h = !0));
      }
    }
    h && ((t.fillStyle = l), t.fill(c));
  }
  function Q(t, e, o) {
    const n = Math.min(t.length - 2, Math.max(0, Math.floor(e))),
      s = e - n,
      l = t[n],
      c = t[n + 1],
      r = F(l.c, c.c, s),
      h = M(F(l.u, c.u, s)),
      i = M(F(l.v, c.v, s)),
      u = a(l.a, c.a, s),
      p = a(l.b, c.b, s),
      m = Math.cos(o),
      w = Math.sin(o);
    return { p: f(f(r, h, u * m), i, p * w), n: M(f(d(h, m * p), i, w * u)) };
  }
  function X(t, e, n, a, s) {
    ((t.strokeStyle = s),
      (t.lineWidth = a),
      (t.lineCap = "round"),
      t.beginPath());
    let l = !1;
    for (const [a, s] of n) {
      const n = Q(e, a, s * o);
      if (!(p(n.n, b(n.p)) > 0.02)) {
        l = !1;
        continue;
      }
      const c = N(n.p);
      l ? t.lineTo(c[0], c[1]) : (t.moveTo(c[0], c[1]), (l = !0));
    }
    t.stroke();
  }
  function tt(t, e, n, a, s, l, c, r = 0.7) {
    const h = a * o,
      i = Q(e, n, h);
    if (p(i.n, b(i.p)) < 0.16) return;
    const f = N(i.p),
      u = N(Q(e, n, h + 0.62).p),
      d = N(Q(e, n, h - 0.62).p),
      m = N(Q(e, n + r, h).p),
      M = N(Q(e, n - r, h).p);
    (t.save(),
      t.transform(
        (u[0] - d[0]) / 2 / 50,
        (u[1] - d[1]) / 2 / 50,
        (M[0] - m[0]) / 2 / 50,
        (M[1] - m[1]) / 2 / 50,
        f[0],
        f[1],
      ),
      (t.font = `400 ${c}px Anton,Impact,sans-serif`),
      (t.textAlign = "center"),
      (t.textBaseline = "middle"),
      (t.fillStyle = l),
      t.fillText(s, 0, 2),
      t.restore());
  }
  function et(t, e, o) {
    ((t.fillStyle = o), t.beginPath(), t.moveTo(e[0][0], e[0][1]));
    for (let o = 1; o < e.length; o++) t.lineTo(e[o][0], e[o][1]);
    (t.closePath(), t.fill());
  }
  function ot(t, e, o, n, a, s, l = 0.25) {
    const c = [],
      r = [];
    for (let t = 0; t <= 10; t++) {
      const s = t / 10,
        h = 1 - s,
        i = h * h * e[0] + 2 * h * s * o[0] + s * s * n[0],
        f = h * h * e[1] + 2 * h * s * o[1] + s * s * n[1],
        u = 2 * h * (o[0] - e[0]) + 2 * s * (n[0] - o[0]),
        d = 2 * h * (o[1] - e[1]) + 2 * s * (n[1] - o[1]),
        p = Math.hypot(u, d) || 1,
        m =
          a *
          Math.pow(
            Math.sin(Math.PI * Math.min(1, s * (1 - l) + 0.6 * l)),
            0.8,
          ) *
          (s < 0.02 ? 0.35 : 1);
      (c.push([i - (d / p) * m, f + (u / p) * m]),
        r.push([i + (d / p) * m, f - (u / p) * m]));
    }
    et(t, c.concat(r.reverse()), s);
  }
  function nt(t, e, o, n) {
    const a = e.length;
    if (a < 2) return;
    const s = [],
      l = [];
    for (let t = 0; t < a; t++) {
      const n = e[Math.max(0, t - 1)],
        c = e[Math.min(a - 1, t + 1)],
        r = c[0] - n[0],
        h = c[1] - n[1],
        i = Math.hypot(r, h) || 1,
        f = t / (a - 1),
        u = o * Math.pow(f, 1.5);
      (s.push([e[t][0] - (h / i) * u, e[t][1] + (r / i) * u]),
        l.push([e[t][0] + (h / i) * u, e[t][1] - (r / i) * u]));
    }
    et(t, s.concat(l.reverse()), n);
  }
  // Brush shapes in head space. The two eyes turn and foreshorten independently.
  // The features rotate toward the set. In profile the distant eye disappears
  // behind the cheekbone and the nose becomes part of the silhouette.
  function portrait(ctx, center, pose) {
    const ink = "#001539",
      sun = "#ffc88e",
      shade = "#145dde",
      light = "#fff9e9";
    const { tilt, breath, fringe, look } = pose,
      turn = n(pose.turn);
    ctx.save();
    ctx.translate(center[0], center[1]);
    ctx.rotate(tilt);
    ctx.scale(center[3] * 0.96, center[3] * 0.96);
    ctx.lineJoin = "round";
    function paint(path, fill, stroke, width = 2) {
      const d = new Path2D(path);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill(d);
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke(d);
      }
    }
    const jaw = turn * 46,
      nose = turn * 80,
      cheek = 59 + turn * 10,
      dip = pose.dip * 0.72;
    const profile = `M-63 -29 Q-30 -87 54 -55 L${cheek} -20 L${cheek - 3} 0 L${Math.max(58, nose)} ${17 + dip} L${cheek - 5} 23 L${cheek - 5} 36 L${cheek - 10} 41 L${cheek - 7} 47 L${jaw + 13} 74 L${jaw - 8} 77 L${-40 + turn * 20} 51 -61 23Z`;
    paint(profile, sun, ink, 3);
    ctx.save();
    ctx.clip(new Path2D(profile));
    paint(
      `M-83 -42L${turn * 5 - 26} -19 L${turn * 10 - 35} 13 L${jaw - 28} 47 L${jaw + 8} 75 L-28 87 -75 22Z`,
      shade,
    );
    paint(`M-65 7 L-22 41 L${jaw + 6} 71 L${jaw + 20} 76L-30 84 -60 50Z`, ink);
    paint(
      `M-31 -44L56 -61 68 -16 51 -29 21 -15 27 -30 -16 -5 -5 -28 -50 -11Z`,
      "#e79362",
    );
    paint(
      `M${cheek - 12} -44L${cheek - 4} -5 L${nose + 7} 21 L88 19 L86 -29Z`,
      light,
    );
    ctx.translate(0, dip);
    // Carry the same eyelids, irises and catchlights from the full figure
    // into the close-up. Track the set, then tighten the lids on the swing.
    const focus = pose.focus,
      lock = pose.lock;
    for (const side of [-1, 1]) {
      const scale = side > 0 ? 1 - 0.97 * turn : 1 + 0.15 * turn;
      if (scale < 0.14) continue;
      ctx.save();
      ctx.translate(63 * turn + side * (27 - 13 * turn), -3 - side * turn * 3);
      ctx.scale(side * scale, 1);
      const upper = -7 - 2 * focus + 2.3 * lock;
      const lower = 8 + 1.1 * focus - 1.6 * lock;
      const opening = `M-15 4 Q -6 ${upper + 1} 17 ${upper} L14 1 Q10 ${lower + 3} -6 ${lower}Z`;
      paint(opening, light);
      ctx.save();
      ctx.clip(new Path2D(opening));
      paint(`M-17 3 L-12 -15 19 -14 18 -2 Q-2 -4 -17 6Z`, "#9cb5dc");
      const gaze = turn * 5 + focus * (5.6 - 3.7 * lock);
      ctx.translate(side * gaze, 2.4 - 3.1 * look - 1.32 * lock);
      function oval(x, y, rx, ry, color) {
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, 0, 0, e);
        ctx.fillStyle = color;
        ctx.fill();
      }
      oval(0, 0, 7.45, 9.05, ink);
      oval(0, 0.5, 6.32, 7.26, "#0341a4");
      paint("M-6 1 Q-1 5 6 1 Q1 14 -6 1Z", "#097aff");
      paint("M-4 4L-1 6 4 4 2 7 -2 7Z", "#56d0ff");
      oval(0, -0.6, 3.96 + lock * 0.53, 6.45, ink);
      oval(side * (2.3 - 1.6 * lock), -1.65 + 0.96 * lock, 1.64, 1.64, "#fff");
      oval(-side * 3.5, 2.4, 0.75, 0.86, "#fff");
      ctx.restore();
      paint(
        `M-17 5 Q-5 ${upper - 5} 23 ${upper - 2} L14 ${upper + 4} Q0 ${upper} -17 5Z`,
        ink,
      );
      paint(
        `M-11 ${lower - 1} Q6 ${lower + 1} 13 3 Q10 ${lower + 3} -11 ${lower - 1}Z`,
        ink,
      );
      paint(
        `M-18 ${-3 + lock * 2.5} L-8 ${-11 + lock * 1.6} Q8 -19 26 -21 L15 -14 19 -18 Q3 -11 -18 ${-3 + lock * 2.5}Z`,
        ink,
      );
      paint("M-9 14L11 9 2 13Z M10 12L17 8 12 12Z", ink);
      if (focus > 0.01) {
        ctx.globalAlpha = focus * 0.74;
        paint(
          "M15 11L19 8 15 12Z M17 14L22 10 17 15Z M-16 8L-13 10 -16 9Z M20 -12L28 -14 21 -13Z",
          ink,
        );
        paint("M-15 18L-8 14 9 13 -8 16Z", "#fff1ce");
      }
      ctx.restore();
    }
    paint(
      `M${nose * 0.77} 3L${nose + 3} 17L${nose * 0.83 - 7} 20L${nose * 0.92} 16Z`,
      ink,
    );
    ctx.translate(jaw * 1.04, 35);
    ctx.scale(1 - turn * 0.18, 0.45 + breath * 0.88);
    paint("M-22 4 Q-10 -6 18 -3 L14 10 -8 10Z", ink);
    paint("M-17 3L-6 0 15 -1 12 2Z", light);
    ctx.restore();
    ctx.save();
    ctx.transform(1, 0, fringe, 1, 0, 0);
    const hair =
      "M-55 43L-72 28 -86 32 -78 16 -97 0 -81 -2 -106 -29 -74 -23 -96 -53 -67 -46 -79 -84 -51 -65 -52 -92 -28 -76 -14 -108 -8 -78 Q17 -102 48 -102 L26 -81 85 -92 61 -73 94 -72 64 -46 42 -39 56 -53 14 -32 23 -48 -9 -21 -8 -37 -33 -14 -37 11 -52 13Z";
    paint(hair, ink, "#1467ff", 4);
    paint(
      "M-77 14L-94 -2 -71 6 -99 -25 -68 -17 -86 -47 -60 -31 -75 -75 -48 -52 -55 -28 -25 -46 -54 -16 -46 -4Z",
      shade,
    );
    paint(
      "M-69 -61L-55 -39 -62 -42Z M-29 -76L-13 -102 -11 -86Z M27 -82L76 -90 57 -84Z M-71 6L-88 0 -69 11Z",
      light,
    );
    paint(
      "M-38 -19 L-8 -41 -20 -13 15 -41 4 -12 43 -48 19 -38 31 -57 66 -53 45 -32 49 -49 77 -72 -6 -65Z",
      ink,
    );
    ctx.restore();
    ctx.translate(-55 + turn * 40, 9);
    paint("M13 -7Q-3 -24 -12 -8Q-17 1 -1 17L12 15", sun, ink, 3);
    paint("M-9 -6Q-4 -14 9 -4L4 2 10 10 -1 6 0 -1Z", ink);
    ctx.restore();
  }
  const ct = {
    day: {
      ink: "#001331",
      skin: "#ffc88f",
      shirt: "#fffcf3",
      panel: "#0962fa",
      sleeve: "#fffcf3",
      short: "#044bd9",
      sock: "#fffcf3",
      pad: "#00194c",
      padHi: "#1264ed",
      shoe: "#0e55df",
      sole: "#fffcf3",
      num: "#00205a",
      toneI: "#084be2",
      toneB: "#1a61ef",
      toneS: "#145fff",
      rim: "#397fff",
    },
  };
  const it = (_, color) => color;
  function ft(t, e) {
    const o = [],
      n = t.length,
      s = (t, e, o, n, a) => [
        Ct(t[0], e[0], o[0], n[0], a),
        Ct(t[1], e[1], o[1], n[1], a),
        Ct(t[2], e[2], o[2], n[2], a),
      ];
    for (let l = 0; l < n - 1; l++) {
      const c = t[Math.max(0, l - 1)],
        r = t[l],
        h = t[l + 1],
        i = t[Math.min(n - 1, l + 2)];
      for (let t = 0; t < e; t++) {
        const n = t / e;
        o.push({
          c: s(c.c, r.c, h.c, i.c, n),
          u: M(F(r.u, h.u, n)),
          v: M(F(r.v, h.v, n)),
          a: Math.max(1, Ct(c.a, r.a, h.a, i.a, n)),
          b: Math.max(1, Ct(c.b, r.b, h.b, i.b, n)),
          ao: a(r.ao, h.ao, n),
          wv: a(r.wv || 0, h.wv || 0, n),
          ph: r.ph || h.ph || 0,
        });
      }
    }
    return (o.push(t[n - 1]), o);
  }
  const ut = (t, e) => {
      const o = e ? t[0] : t[t.length - 1],
        n = e ? t[1] : t[t.length - 2];
      return p(M(u(o.c, n.c)), M(u(k.p, o.c)));
    },
    dt = (t) => {
      const e = new Path2D();
      return (
        t.s.forEach((t, o) =>
          o ? e.lineTo(t[0], t[1]) : e.moveTo(t[0], t[1]),
        ),
        e.closePath(),
        e
      );
    };
  function pt(t, e) {
    const o = Z(e),
      n = o.length;
    let a = o[n - 1],
      s = o[0];
    t.moveTo((a[0] + s[0]) / 2, (a[1] + s[1]) / 2);
    for (let e = 0; e < n; e++) {
      const a = o[e],
        s = o[(e + 1) % n];
      t.quadraticCurveTo(a[0], a[1], (a[0] + s[0]) / 2, (a[1] + s[1]) / 2);
    }
    t.closePath();
  }
  let mt = 1;
  function Mt(t, e, o, n, s, l) {
    const c = new Path2D();
    let r = !1;
    const h = l ? -1 : 1;
    for (let t = 0; t < e.length - 1; t++) {
      const n = e[t],
        l = e[t + 1];
      for (let t = 0; t < o; t++) {
        const e = (t + 1) % o;
        if (!(n.fr[t] || n.fr[e] || l.fr[t] || l.fr[e])) continue;
        const i = [n.s[t], n.s[e], l.s[e], l.s[t]],
          f = [n.val[t] * h, n.val[e] * h, l.val[e] * h, l.val[t] * h],
          u = s * h;
        if (f[0] >= u && f[1] >= u && f[2] >= u && f[3] >= u) continue;
        let d = !0;
        const p = (t, e) => {
          d ? (c.moveTo(t, e), (d = !1)) : c.lineTo(t, e);
        };
        for (let t = 0; t < 4; t++) {
          const e = (t + 1) % 4,
            o = f[t] < u,
            n = f[e] < u;
          if ((o && p(i[t][0], i[t][1]), o !== n)) {
            const o = (u - f[t]) / (f[e] - f[t]);
            p(a(i[t][0], i[e][0], o), a(i[t][1], i[e][1], o));
          }
        }
        (c.closePath(), (r = !0));
      }
    }
    r && ((t.fillStyle = n), t.fill(c));
  }
  function wt(t, e, o, n) {
    if (e.length < 2) return;
    const [s, l] = (function (t, e) {
        const o = t.length,
          n = [],
          s = [];
        for (let l = 0; l < o - 1; l++) {
          const c = t[Math.max(0, l - 1)],
            r = t[l],
            h = t[l + 1],
            i = t[Math.min(o - 1, l + 2)];
          for (let t = 0; t < 3; t++) {
            const o = t / 3;
            (n.push([
              Ct(c[0], r[0], h[0], i[0], o),
              Ct(c[1], r[1], h[1], i[1], o),
            ]),
              s.push(a(e[l], e[l + 1], o)));
          }
        }
        return (n.push(t[o - 1]), s.push(e[o - 1]), [n, s]);
      })(e, o),
      c = s.length,
      r = [],
      h = [];
    for (let t = 0; t < c; t++) {
      const e = s[Math.max(0, t - 1)],
        o = s[Math.min(c - 1, t + 1)],
        n = o[0] - e[0],
        a = o[1] - e[1],
        i = Math.hypot(n, a) || 1,
        f = Math.min(t, c - 1 - t) / Math.min(5, c / 2),
        u = l[t] * Math.min(1, f + 0.12);
      (r.push([s[t][0] - (a / i) * u, s[t][1] + (n / i) * u]),
        h.push([s[t][0] + (a / i) * u, s[t][1] - (n / i) * u]));
    }
    et(t, r.concat(h.reverse()), n);
  }
  function gt(t, e, o, a, s, l, c = 0, r = 0) {
    const h = e.length,
      f = e.map((t) => N(t.c)),
      u = [],
      d = [],
      p = [],
      m = [];
    for (let t = 0; t < h; t++) {
      const s = f[Math.max(0, t - 1)],
        M = f[Math.min(h - 1, t + 1)],
        F = M[0] - s[0],
        w = M[1] - s[1],
        g = Math.hypot(F, w) || 1,
        y = -w / g,
        k = F / g,
        v = e[t];
      let N = -1e9,
        b = 1e9,
        x = 0,
        E = 0;
      for (let e = 0; e < o; e++) {
        const o = (v.s[e][0] - f[t][0]) * y + (v.s[e][1] - f[t][1]) * k;
        (o > N && ((N = o), (x = e)), o < b && ((b = o), (E = e)));
      }
      const T = (e) => 1,
        P = (t, e) =>
          a * (0.55 + 0.65 * n(0.55 - 0.8 * (v.val ? v.val[t] : 0))) * T(e);
      (u.push([v.s[x][0] + c, v.s[x][1] + r]),
        d.push([v.s[E][0] + c, v.s[E][1] + r]),
        p.push(P(x, 1)),
        m.push(P(E, 5)));
    }
    (wt(t, u, p, s), wt(t, d, m, s));
  }
  function yt(t, e, o, n, a) {
    const s = [],
      l = [];
    let c = null;
    for (let t = 0; t <= 2 * o; t++) {
      const a = t % o;
      if (
        ((e.fr ? e.fr[a] : p(e.n[a], b(e.w[a])) > 0)
          ? (s.push(e.s[a]), l.push(n))
          : s.length &&
            ((!c || s.length > c.length) && (c = s.slice()),
            (s.length = 0),
            (l.length = 0)),
        t >= o && !s.length && c)
      )
        break;
    }
    const r = c && c.length > (s.length || 0) ? c : s;
    r &&
      r.length > 2 &&
      wt(
        t,
        r.slice(0, o + 1),
        r.slice(0, o + 1).map(() => n),
        a,
      );
  }
  const kt = (t) => 1.6 * t.tw;
  function vt(t, e, o, n) {
    return {
      body: [
        [-46, 25, 26, 18],
        [-30, 33, 36, 12],
        [0, 36, 42, 6],
        [30, 38, 30, 18],
        [60, 38, 22, 28],
        [88, 30, 16, 33],
        [104, 14, 8, 40],
      ].map(([a, s, l, c]) => ({
        c: f(f(t, e, a), o, c),
        u: n,
        v: o,
        a: s,
        b: l,
        ao: 0,
      })),
      sole: [
        [-46, 26],
        [-20, 34],
        [30, 38],
        [80, 34],
        [104, 16],
      ].map(([a, s]) => ({
        c: f(f(t, e, a), o, 47),
        u: n,
        v: o,
        a: s,
        b: 6,
        ao: 0,
      })),
    };
  }
  function Nt(t, e, o, n) {
    const a = t["h" + e],
      s = t["K" + e],
      l = t["A" + e],
      c = t.lat0,
      r = O($(a, s, l, B, W, 4, 5), c);
    ((r[2].ao = 0.42), (r[3].ao = 0.2));
    const h = O(
        $(a, s, l, J, J, 8, 8)
          .filter((t, e) => e >= 6 && e <= 10)
          .map((t, e) => ({
            c: t.c,
            r: [
              [36, 38],
              [35, 37],
              [34, 36],
              [33, 34],
              [31, 32],
            ][e].concat(0),
          })),
        c,
      ),
      i = O(
        $(s, l, l, W, W, 8, 1)
          .filter((t, e) => e >= 6 && e <= 8)
          .map((t) => ({ c: t.c, r: [t.r[0] + 1.5, t.r[1] + 1.5, t.r[2]] })),
        c,
      ),
      d = F(a, s, 0.58),
      p = M(u(s, a)),
      m = f(d, n, 20),
      w = O(
        [
          { c: f(a, p, -22), r: [58, 62, 0] },
          { c: f(a, p, 20), r: [66, 70, 0] },
          { c: F(a, s, 0.3), r: [67, 71, 0] },
          { c: m, r: [74, 78, 0] },
        ],
        c,
      );
    return (
      (w[3].wv = 0.06),
      (w[3].ph = 2 * o + kt(t)),
      {
        all: r,
        pad: h,
        sock: i,
        short: w,
        sh: vt(l, t["fd" + e], t["sd" + e], c),
        side: o,
      }
    );
  }
  function bt(t, e, o, n) {
    const a = t["s" + e],
      s = t["E" + e],
      l = t["W" + e],
      c = t.lat1,
      r = O($(a, s, l, R, D, 3, 4), c);
    r[2].ao = 0.2;
    const h = M(u(s, a)),
      i = f(F(a, s, 0.5), n, 6),
      d = O(
        [
          { c: f(a, h, -36), r: [16, 16, 0] },
          { c: f(a, h, -18), r: [36, 37, 0] },
          { c: f(a, h, 4), r: [40, 41, 0] },
          { c: F(a, s, 0.28), r: [38, 38, 0] },
          { c: i, r: [38, 37, 0] },
        ],
        c,
      );
    return (
      (d[4].wv = 0.05),
      (d[4].ph = o + kt(t)),
      { all: r, sleeve: d, side: o }
    );
  }
  function xt(t, e, o) {
    const s = (e) => {
        const o = n(e),
          a = 1 - o,
          s = [0, 1, 2].map(
            (e) =>
              a * a * t.P[e] +
              2 * a * o * t.mid[e] +
              o * o * t.neck[e] +
              0.26 * a * o * (2 * t.mid[e] - t.P[e] - t.neck[e]),
          );
        return e < 0
          ? f(s, t.up0, e * x)
          : e > 1
            ? f(s, t.up1, (e - 1) * x)
            : s;
      },
      l = (e, o, n, a, l, c) => {
        const r = s(e - 0.03),
          h = s(e + 0.03),
          i = M(u(h, r)),
          F = t.Z,
          w = m(i, F),
          g = l,
          y = M(f(d(F, Math.cos(g)), w, Math.sin(g))),
          k = M(f(y, i, -p(y, i))),
          v = m(i, k);
        return {
          c: f(f(s(e), v, a), c || [0, 0, 0], 1),
          u: k,
          v: v,
          a: o,
          b: n,
          ao: 0,
        };
      },
      r = (e) => a(t.ht, t.tw, c(0.1, 0.9, e)),
      h = [
        [-0.1, 84, 70],
        [0.02, 94, 76],
        [0.14, 92, 72],
        [0.26, 84, 62],
      ].map(([t, e, o]) => l(t, e, o, 0, r(t))),
      i = [
        [-0.075, 93, 77, 0, 1],
        [-0.018, 91, 74, 0, 0.7],
        [0.1, 87, 67, 0, 0.2],
        [0.28, 84, 60, 0, 0],
        [0.5, 98, 66, 4, 0],
        [0.7, 115, 72, 6, 0],
        [0.84, 128, 70, 4, 0],
        [0.93, 104, 52, 0, 0],
        [1, 62, 42, 0, 0],
        [1.05, 40, 35, 0, 0],
      ].map(([t, e, n, a, s]) => l(t, e, n, a, r(t), d(o, 16 * s)));
    ((i[0].wv = 0.085),
      (i[0].ph = 1 + kt(t)),
      (i[1].wv = 0.04),
      (i[1].ph = 1 + kt(t)));
    return {
      hip: h,
      jersey: i,
      neck: O(
        [
          { c: f(t.neck, t.up1, -16), r: [34, 33, 0], ao: 0.5 },
          { c: f(t.neck, t.up1, 16), r: [31, 31, 0], ao: 0.5 },
          { c: f(t.head, t.dU, -44), r: [30, 30, 0] },
          { c: f(t.head, t.dU, -14), r: [30, 30, 0] },
        ],
        t.Z,
      ),
    };
  }
  function Et(t, e, o) {
    return {
      legN: Nt(t, "N", 1, o),
      legF: Nt(t, "F", -1, o),
      armN: bt(t, "N", 1, o),
      armF: bt(t, "F", -1, o),
      torso: xt(t, 0, o),
    };
  }
  function Tt(t, n, s, l) {
    const r = l.pal,
      i = l.flat,
      F = l.k || 1,
      w = Math.max(0.7, (l.line || 2.15) * F),
      g = l.L,
      y = l.wind || [0, 0, 0],
      v = l.fig || Et(n, 0, y),
      x = r.ink,
      E = l.seed || 0,
      T = Math.max(3.1, 6 * F) / mt,
      P = Math.max(9, 46 * F),
      S = Math.max(0.75, 1.5 * F),
      A = F > 0.5,
      I = () => 0,
      B = (t, e) =>
        0.08 + 0.57 * Math.sin(e * 2 + 10 * t) * Math.sin(t * 12 + 2 * e),
      W = (t, e) => 0.06 + 0.35 * Math.sin(3 * e + t * 4),
      R = (t, e) => 0.2 * Math.sin(t * 8 + 5 * e),
      D = (o, n, a) => {
        _(o, n);
        const s = (function (t) {
          const e = new Path2D();
          for (let o = 0; o < t.length - 1; o++)
            V(e, t[o].s.concat(t[o + 1].s));
          return e;
        })(o);
        return i
          ? ((t.fillStyle = i), t.fill(s), s)
          : ((function (t, o, n, a) {
              const s = k.p,
                l = t.length;
              t.forEach((t, c) => {
                ((t.val = new Array(o)),
                  (t.fr = new Array(o)),
                  (t.k = c / (l - 1)));
                for (let l = 0; l < o; l++) {
                  const c = t.n[l],
                    r = t.w[l];
                  ((t.val[l] =
                    c[0] * n[0] +
                    c[1] * n[1] +
                    c[2] * n[2] -
                    t.ao +
                    (a ? a(t.k, (l / o) * e) : 0)),
                    (t.fr[l] =
                      c[0] * (s[0] - r[0]) +
                        c[1] * (s[1] - r[1]) +
                        c[2] * (s[2] - r[2]) >
                      0));
                }
              });
            })(o, n, g, a.fold),
            r.rim &&
              !1 !== a.rim &&
              gt(t, o, n, 1.65 * w, r.rim, E + 3, 1.3 * -w, 1.18 * -w),
            a.col === r.skin && gt(t, o, n, 1.75 * w, x, E + n),
            (t.fillStyle = a.col),
            t.fill(s),
            t.save(),
            t.clip(s),
            a.under && a.under(o),
            a.tone &&
              Mt(
                t,
                o,
                n,
                a.col === r.skin
                  ? "#1567fa"
                  : a.col === r.sleeve || a.col === r.shirt
                    ? "#1162f4"
                    : "#123f9f",
                a.t2,
              ),
            a.mid && a.mid(o),
            a.lit && Mt(t, o, n, a.lit, a.t3, true),
            Mt(
              t,
              o,
              n,
              a.col === r.skin
                ? "#00184a"
                : a.col === r.sleeve || a.col === r.shirt
                  ? "#00184b"
                  : a.col === r.short
                    ? "#00194c"
                    : "#031a53",
              a.t1 - 0.15,
            ),
            a.over && a.over(o),
            t.restore(),
            a.col !== r.skin && gt(t, o, n, w * (a.w || 1), x, E + n),
            s);
      },
      J = (e, n, a = 1) => {
        if (i || !A) return;
        const s = [];
        for (const [t, a] of n) {
          const n = Q(e, t, a * o);
          if (p(n.n, b(n.p)) < 0.06) {
            if (s.length > 1) break;
            s.length = 0;
          } else s.push(N(n.p));
        }
        s.length > 1 &&
          wt(
            t,
            s,
            s.map(() => S * a),
            x,
          );
      },
      L = (e, l) => {
        const c = n["W" + e],
          h = n["dh" + e],
          u = (s["roll" + e] || 0) * o,
          p = M(m(h, n.Z)),
          F = m(h, p),
          g = f(d(p, Math.cos(u)), F, Math.sin(u)),
          y = m(h, g),
          k = s["open" + e],
          v = (t, e, o) => f(f(f(c, h, t), y, e), g, o),
          b = [
            [-4, 15, 7],
            [-4, -15, 7],
            [-4, 15, -7],
            [-4, -15, -7],
            [26, 25, 8],
            [26, -25, 8],
            [26, 25, -8],
            [26, -25, -8],
            [50, 29, 6],
            [50, -29, 6],
            [50, 29, -6],
            [50, -29, -6],
          ].map((t) => N(v(t[0], t[1], t[2]))),
          E = a(1.5, 0.1, k),
          T = a(0.1, 1.7, k),
          P = new Path2D(),
          S = new Path2D(),
          A = [];
        pt(P, b);
        [
          [-23, -16, 38],
          [-8, -5, 48],
          [8, 5, 46],
          [23, 16, 36],
        ].forEach(([t, e, n]) => {
          const a = v(48, t, 0),
            s = e * T * o;
          let l = M(f(d(h, Math.cos(s)), y, Math.sin(s))),
            c = a,
            r = N(a);
          S.moveTo(r[0], r[1]);
          for (const [t, e] of [
            [0.5, 0.65],
            [0.3, 1],
            [0.2, 1],
          ]) {
            ((l = M(f(d(l, Math.cos(E * e)), g, Math.sin(E * e)))),
              (c = f(c, l, n * t)));
            const o = N(c);
            (S.lineTo(o[0], o[1]), A.push([o, l]));
          }
        });
        const C = v(16, -24, 4),
          I = M(f(f(d(h, 0.75), y, -0.75), g, a(0.8, 0.2, k)));
        {
          const t = N(C);
          S.moveTo(t[0], t[1]);
          let e = f(C, I, 24),
            o = N(e);
          (S.lineTo(o[0], o[1]),
            (e = f(e, M(f(I, h, 0.6)), 20)),
            (o = N(e)),
            S.lineTo(o[0], o[1]));
        }
        const B = N(c)[3],
          W = 11.8 * B;
        if (((t.lineCap = "round"), (t.lineJoin = "round"), i))
          return (
            (t.fillStyle = i),
            t.fill(P),
            (t.strokeStyle = i),
            (t.lineWidth = W),
            void t.stroke(S)
          );
        (r.rim &&
          (t.save(),
          t.translate(0.55 * -w, 0.65 * -w),
          (t.strokeStyle = r.rim),
          (t.lineWidth = W + 2.2 * w),
          t.stroke(S),
          (t.lineWidth = 2.2 * w),
          t.stroke(P),
          t.restore()),
          (t.strokeStyle = x),
          (t.lineWidth = W + 2 * w),
          t.stroke(S),
          (t.lineWidth = 2 * w),
          t.stroke(P),
          (t.fillStyle = r.skin),
          t.fill(P),
          (t.strokeStyle = r.skin),
          (t.lineWidth = W),
          t.stroke(S));
        {
          const e = N(f(c, h, -10)),
            o = N(f(c, h, 12));
          ((t.strokeStyle = r.skin),
            (t.lineCap = "round"),
            (t.lineWidth = 27 * B),
            t.beginPath(),
            t.moveTo(e[0], e[1]),
            t.lineTo(o[0], o[1]),
            t.stroke());
        }
        (t.save(),
          t.clip(P),
          (t.strokeStyle = x),
          (t.lineWidth = Math.max(0.7, 0.42 * w)));
        for (let e = 0; e < 7; e++) {
          const o = N(v(4 + 5 * e, 12 + 1.5 * e, 0)),
            n = N(v(14 + 5 * e, 24 + 0.8 * e, 0));
          (t.beginPath(),
            t.moveTo(o[0], o[1]),
            t.lineTo(n[0], n[1]),
            t.stroke());
        }
        (t.restore(),
          (t.strokeStyle = x),
          (t.lineWidth = Math.max(0.7, 0.55 * w)),
          (t.lineCap = "round"),
          A.forEach(([e], o) => {
            o % 3 != 2 &&
              (t.beginPath(),
              t.moveTo(e[0] - 3.4 * B, e[1] - 1.6 * B),
              t.lineTo(e[0] + 3.4 * B, e[1] + 1.6 * B),
              t.stroke());
          }));
      },
      q = (e, o) => {
        const n = v["arm" + e],
          a = ft(n.all, 3),
          s = ft(n.sleeve, 3),
          l = s[s.length - 1];
        if (i) return (D(a, 12, {}), L(e), void D(s, 14, {}));
        const c = (e) => {
            (D(e, 12, {
              col: r.skin,
              fold: I,
              tone: it(t, r.toneI),
              t2: 0.34,
              t1: -0.02,
              hatch2: !0,
            }),
              J(
                a,
                [
                  [8.2, 250],
                  [9, 270],
                  [8.6, 292],
                ],
                1.1,
              ),
              J(
                a,
                [
                  [10.5, 122],
                  [13, 106],
                  [16, 92],
                ],
                1,
              ),
              J(
                a,
                [
                  [10.5, 300],
                  [13, 290],
                  [15, 280],
                ],
                0.8,
              ),
              J(
                a,
                [
                  [19.6, 40],
                  [20.3, 62],
                ],
                0.8,
              ));
          },
          h = () =>
            D(s, 14, {
              col: r.sleeve,
              fold: W,
              tone: it(t, r.ink, 4, 1.1),
              t2: 0.28,
              t1: 0,
              len: 0.7 * P,
            });
        ut(s) > 0.14
          ? (h(),
            et(t, l.s, x),
            (t.strokeStyle = r.sock),
            (t.lineWidth = Math.max(1, 3.4 * F)),
            t.stroke(dt(l)),
            c(a.slice(5)),
            L(e))
          : (c(a), L(e), h(), yt(t, l, 14, Math.max(1, 4.2 * F), r.sock));
      },
      j = (e, o, a) => {
        const s = v["leg" + e],
          l = ft(s.all, 3),
          c = ft(s.short, 2),
          h = c[c.length - 1];
        if (i)
          return (
            D(l, 12, {}),
            D(s.sock, 10, {}),
            D(s.sh.sole, 10, {}),
            D(s.sh.body, 10, {}),
            D(s.pad, 10, {}),
            void D(c, 16, {})
          );
        const f = (e) => {
            (D(e, 12, {
              col: r.skin,
              fold: I,
              tone: it(t, r.toneI),
              t2: 0.34,
              t1: -0.04,
              hatch: !a,
              hatch2: !a,
            }),
              a ||
                (J(
                  l,
                  [
                    [15, 58],
                    [18, 88],
                    [21.5, 120],
                  ],
                  1.3,
                ),
                J(
                  l,
                  [
                    [15, 262],
                    [18.5, 270],
                    [22, 276],
                  ],
                  0.8,
                ),
                J(
                  l,
                  [
                    [7, 252],
                    [8.6, 264],
                    [10, 284],
                  ],
                  0.9,
                )));
          },
          u = () => {
            (D(s.sock, 10, {
              col: r.sock,
              tone: it(t, r.toneI),
              t2: 0.3,
              t1: -0.1,
              hatch: !1,
            }),
              yt(t, s.sock[0], 10, Math.max(0.8, 0.55 * w), x));
            const l = p(n["sd" + e], b(n["A" + e])) > 0.32;
            if (
              (D(s.sh.sole, 10, {
                col: l ? r.shoe : r.sole,
                t1: -2,
                hatch: !1,
              }),
              l)
            ) {
              const e = s.sh.sole,
                o = Math.max(0.8, 0.7 * w);
              ((t.strokeStyle = x), (t.lineWidth = o), (t.lineCap = "round"));
              for (let o = 0; o < 14; o++) {
                const n = (o / 14) * 3.8,
                  a = Q(e, n, 40),
                  s = Q(e, n + 0.14, 0),
                  l = Q(e, n, -40),
                  c = [N(a.p), N(s.p), N(l.p)];
                (t.beginPath(),
                  t.moveTo(c[0][0], c[0][1]),
                  t.lineTo(c[1][0], c[1][1]),
                  t.lineTo(c[2][0], c[2][1]),
                  t.stroke());
              }
              for (let o = 0; o < 5; o++) {
                const n = Q(e, 0.55 + 0.1 * o, 70 + 44 * o),
                  a = Q(e, 0.55 + ((o + 1) % 5) * 0.1, 70 + 44 * (o + 1)),
                  s = [N(n.p), N(a.p)];
                (t.beginPath(),
                  t.moveTo(s[0][0], s[0][1]),
                  t.lineTo(s[1][0], s[1][1]),
                  t.stroke());
              }
            }
            if (
              (D(s.sh.body, 10, {
                col: r.shoe,
                tone: it(t, r.toneI),
                t2: 0.28,
                t1: -0.16,
                len: 0.45 * P,
                hatch: !a,
              }),
              !a)
            ) {
              const e = s.sh.body;
              if (
                ([
                  [1.5, 0],
                  [2.1, 0],
                  [2.7, 0],
                ].forEach(([n]) =>
                  X(
                    t,
                    e,
                    [
                      [n, o > 0 ? -48 : 228],
                      [n + 0.1, o > 0 ? -8 : 188],
                      [n + 0.2, o > 0 ? 30 : 150],
                    ],
                    Math.max(1, 6.5 * F),
                    r.panel,
                  ),
                ),
                X(
                  t,
                  e,
                  [
                    [3.2, -70],
                    [3.5, -20],
                    [3.7, 20],
                  ],
                  Math.max(0.8, 2.4 * F),
                  x,
                ),
                X(
                  t,
                  e,
                  [
                    [3.7, -60],
                    [3.9, -20],
                    [4.1, 20],
                  ],
                  Math.max(0.8, 2.4 * F),
                  x,
                ),
                A)
              )
                for (let o = 0; o < 4; o++)
                  X(
                    t,
                    e,
                    [
                      [0.7 + 0.3 * o, 262],
                      [0.8 + 0.3 * o, 270],
                      [0.7 + 0.3 * o, 278],
                    ],
                    Math.max(0.8, 2 * F),
                    x,
                  );
            }
            const c = ft(s.pad, 2);
            (D(c, 12, {
              col: r.pad,
              lit: "#1243c2",
              t3: 0.7,
              t1: -2,
              hatch: !1,
              w: 1.1,
              rim: !1,
            }),
              a ||
                (X(
                  t,
                  c,
                  [
                    [0.6, 262],
                    [3.2, 246],
                    [6, 262],
                  ],
                  Math.max(1, 3.4 * F),
                  r.padHi,
                ),
                X(
                  t,
                  c,
                  [
                    [1, 300],
                    [3.4, 292],
                    [6, 300],
                  ],
                  Math.max(0.8, 1.6 * F),
                  r.padHi,
                ),
                X(
                  t,
                  c,
                  [
                    [1.6, 200],
                    [3.6, 190],
                    [5.6, 200],
                  ],
                  Math.max(0.8, 1.6 * F),
                  r.padHi,
                )));
          },
          d = () =>
            D(c, 16, {
              col: r.short,
              fold: R,
              lit: it(t, r.toneS, 4, 1.05),
              t3: 0.42,
              t1: 0,
              len: 0.7 * P,
              w: 1.15,
              hatch: !a,
              over: (e) =>
                G(t, e, 16, o > 0 ? [15, 0] : [7, 8], 2, e.length - 1, r.panel),
            });
        !a && ut(c) > 0.14
          ? (d(), et(t, h.s, x), f(l.slice(7)), u())
          : (f(l), u(), d());
      },
      z = (t) => {
        p(u(n.AN, n.AF), k.f) < 0
          ? (j("F", -1, t), j("N", 1, t))
          : (j("N", 1, t), j("F", -1, t));
      },
      U = () => {
        const e = v.torso,
          o = ft(e.jersey, 2),
          n = { col: r.short, t1: 0.1, hatch: !1, rim: !1 };
        if ((D(e.hip, 14, n), z(!1), i)) return void D(o, 28, {});
        (D(o, 28, {
          col: r.shirt,
          fold: B,
          tone: it(t, r.toneB, 5, 1.3),
          t2: 0.46,
          t1: -0.08,
          w: 1.15,
          len: 1.15 * P,
          hatch2: !0,
          under: (e) => {
            const o = Math.round(0.62 * (e.length - 1));
            (G(t, e, 28, [27, 0], 0, o, r.panel),
              G(t, e, 28, [13, 14], 0, o, r.panel));
          },
          over: (e) => {
            const o = e.length - 1;
            // Cloth folds follow the torso mesh as the shoulders rotate.
            const patch = (color, points) => {
              const poly = points.map(([u, d]) =>
                Q(e, o * u, (d * Math.PI) / 180),
              );
              if (poly.every((v) => p(v.n, b(v.p)) > 0))
                et(
                  t,
                  poly.map((v) => N(v.p)),
                  color,
                );
            };
            for (const side of [0, 180]) {
              const shade = "#001746";
              patch(shade, [
                [0.01, side + 21],
                [0.12, side + 36],
                [0.23, side + 108],
                [0.08, side + 55],
                [0.05, side + 94],
              ]);
              patch(shade, [
                [0.32, side + 36],
                [0.55, side + 20],
                [0.31, side + 46],
                [0.19, side + 68],
              ]);
              patch(shade, [
                [0.7, side + 144],
                [0.58, side + 122],
                [0.67, side + 150],
                [0.59, side + 148],
                [0.44, side + 130],
                [0.54, side + 159],
              ]);
              patch("#297eff", [
                [0.01, side + 15],
                [0.61, side + 15],
                [0.33, side + 23],
              ]);
              patch("#07285d", [
                [0.02, side + 10],
                [0.48, side + 4],
                [0.15, side + 16],
              ]);
            }
            (tt(t, e, 0.5 * o, 270, "65", r.num, 74, 1.9),
              tt(t, e, 0.46 * o, 90, "65", r.num, 88, 2.5),
              tt(t, e, 0.676 * o, 90, "AMEX", r.num, 25, 2.2));
          },
        }),
          X(
            t,
            o,
            Array.from({ length: 17 }, (t, e) => [o.length - 1.7, 22.5 * e]),
            Math.max(1, 5 * F),
            r.panel,
          ),
          X(
            t,
            o,
            [
              [o.length - 1.7, 62],
              [o.length - 4, 90],
              [o.length - 1.7, 118],
            ],
            Math.max(1, 5 * F),
            r.panel,
          ));
        const a = o[0];
        if (ut(o, !0) > 0.1) {
          const o = dt(a);
          (t.save(),
            t.clip(o),
            (t.fillStyle = x),
            t.fill(o),
            D(e.hip, 14, n),
            z(!0),
            t.restore(),
            (t.strokeStyle = x),
            (t.lineWidth = 2 * w),
            t.stroke(o));
        } else yt(t, a, 28, 1.3 * w, x);
      },
      H = () => {
        D(v.torso.neck, 10, { col: r.skin, tone: r.toneI, t2: 0.48, t1: 0.04 });
      },
      O = [
        ["armF", n.EF],
        ["armN", n.EN],
        ["neck", n.head],
        ["head", f(n.head, k.f, -175)],
        ["body", n.mid],
      ].map(([t, e]) => [t, p(u(e, k.p), k.f)]);
    O.sort((t, e) => e[1] - t[1]);
    for (const [part] of O) {
      if (part === "armF") q("F");
      else if (part === "armN") q("N");
      else if (part === "neck") H();
      else if (part === "head") portrait(t, N(n.head), l.face);
      else U();
    }
  }
  const Pt = {
      yaw: 0,
      lean: 0,
      arch: 0,
      tw: 0,
      htw: 0,
      head: 0,
      hy: 0,
      aN: 0,
      eN: 0,
      wN: 0,
      abN: 10,
      fbN: -4,
      aF: 0,
      eF: 0,
      wF: 0,
      abF: 10,
      fbF: -4,
      rollN: 90,
      rollF: -90,
      hN: 0,
      kN: 0,
      fN: 0,
      lbN: 2,
      hF: 0,
      kF: 0,
      fF: 0,
      lbF: 2,
      air: 0,
      openN: 0,
      openF: 0,
      mouth: 0,
    },
    St = Object.keys(Pt),
    At = (t) => Object.assign({}, Pt, t),
    Ct = (t, e, o, n, a) =>
      0.5 *
      (2 * e +
        (o - t) * a +
        (2 * t - 5 * e + 4 * o - n) * a * a +
        (3 * e - t - 3 * o + n) * a * a * a);

  // Shape-preserving cubic interpolation keeps a joint from snapping through
  // its anatomical limits at the ends of a swing. Times are scroll fractions.
  function spline(keys, t) {
    const last = keys.length - 1;
    if (t <= keys[0][0]) return keys[0].slice(1);
    if (t >= keys[last][0]) return keys[last].slice(1);
    const i = keys.findIndex((k) => k[0] > t) - 1;
    const width = keys[i + 1][0] - keys[i][0],
      v = (t - keys[i][0]) / width;
    return keys[i].slice(1).map((value, j) => {
      const slope = (k) =>
        (keys[k + 1][j + 1] - keys[k][j + 1]) / (keys[k + 1][0] - keys[k][0]);
      function tangent(k) {
        if (!k) return slope(0);
        if (k === last) return slope(k - 1);
        const b = slope(k - 1),
          d = slope(k);
        return b * d <= 0 ? 0 : (2 * b * d) / (b + d);
      }
      return (
        a(value, keys[i + 1][j + 1], l(v)) +
        width * v * (1 - v) * ((1 - v) * tangent(i) - v * tangent(i + 1))
      );
    });
  }
  // One cycle starts with the near foot landing. The other leg is half
  // a cycle ahead. The toe rolls off before the heel comes up behind.
  const stride = [
    [0, 150, 0, 6],
    [0.066, 66, 0, 0],
    [0.157, -51, 0, 0],
    [0.235, -158, 0, -12],
    [0.3, -246, 0, -43],
    [0.38, -329, 75, -69],
    [0.49, -332, 204, -85],
    [0.592, -204, 280, -78],
    [0.689, 26, 242, -51],
    [0.783, 204, 173, -25],
    [0.879, 255, 84, -4],
    [0.95, 211, 24, 6],
    [1, 150, 0, 6],
  ];
  // Shoulder, elbow, upper arm spread, forearm angle, wrist. The elbow
  // leads and the hand follows through on each reversal of the swing.
  const arm = [
    [0, -66, 72, 22, -8, -9],
    [0.067, -68, 78, 23, -7, -8],
    [0.185, -41, 83, 18, -13, 0],
    [0.318, 4, 92, 11, -21, 7],
    [0.45, 43, 105, 8, -31, 6],
    [0.524, 51, 102, 9, -35, 0],
    [0.62, 38, 95, 11, -30, -6],
    [0.748, 0, 83, 16, -22, -9],
    [0.873, -47, 72, 20, -11, -12],
    [1, -66, 72, 22, -8, -9],
  ];
  function running(phase) {
    const beat = e * phase;
    const drive = Math.cos(beat - 0.29);
    const low = Math.cos(2 * beat - 1.31);
    const hip = 483 - 32 * low + 4 * Math.sin(beat);
    const pose = At({
      lean: 19 + 4 * low + 2.6 * Math.sin(beat - 0.8),
      arch: -7 - 2.9 * Math.sin(beat * 2 - 0.84),
      tw: -0.64 * Math.cos(beat - 0.37),
      htw: 0.46 * drive,
      head: 8,
      rollN: 56,
      rollF: -56,
    });
    for (const side of ["N", "F"]) {
      const t = (phase + (side === "N" ? 0 : 0.5)) % 1;
      const [ahead, height, pitch] = spline(stride, t);
      const ankle =
        height +
        50 * Math.cos(pitch * o) +
        Math.max(46 * Math.sin(pitch * o), -102 * Math.sin(pitch * o));
      const drop = hip - ankle;
      const distance = Math.min(S + A - 0.5, Math.hypot(ahead, drop));
      const knee = Math.acos(
        n((distance ** 2 - S * S - A * A) / (2 * S * A), -1, 1),
      );
      const thigh =
        Math.atan2(ahead, drop) +
        Math.atan2(A * Math.sin(knee), S + A * Math.cos(knee));
      pose["h" + side] = thigh / o;
      pose["k" + side] = knee / o;
      pose["f" + side] = pitch - (thigh - knee) / o;
      pose["lb" + side] = 1.5 - 3.2 * Math.cos(e * t - 0.4);
      const [swing, bend, spread, cross, wrist] = spline(arm, t);
      pose["a" + side] = swing;
      pose["e" + side] = bend;
      pose["ab" + side] = spread;
      pose["fb" + side] = cross;
      pose["w" + side] = wrist;
      pose["open" + side] = 0.28 - 0.15 * Math.cos(e * t - 3);
    }
    return {
      pose,
      hip,
      sway: 19 * Math.cos(beat - 0.86),
      bank: 0.073 * Math.cos(beat - 0.95),
      roll: 0.049 * Math.sin(beat - 0.22),
    };
  }
  // The final two steps load the knees, draw both arms back and then
  // extend the hips. The torso unwinds before the elbow and wrist do.
  const plant = running(3.0);
  const poses = [
    [0.32, plant.pose],
    [
      0.348,
      At({
        lean: 26,
        arch: -3,
        tw: -0.34,
        htw: 0.3,
        head: 14,
        aN: -71,
        eN: 34,
        aF: -43,
        eF: 52,
        hN: 42,
        kN: 40,
        fN: 1,
        hF: -18,
        kF: 55,
        fF: 25,
      }),
    ],
    [
      0.375,
      At({
        lean: 34,
        arch: -9,
        tw: -0.26,
        head: 21,
        aN: -99,
        eN: 12,
        aF: -87,
        eF: 9,
        abN: 24,
        abF: 20,
        hN: 55,
        kN: 82,
        fN: 27,
        hF: 38,
        kF: 82,
        fF: 44,
        openN: 0.92,
        openF: 0.91,
      }),
    ],
    [
      0.395,
      At({
        lean: 30,
        arch: -22,
        tw: -0.21,
        head: 28,
        aN: -114,
        eN: 9,
        aF: -103,
        eF: 11,
        abN: 18,
        abF: 21,
        openN: 0.95,
        openF: 0.97,
      }),
    ],
    [
      0.415,
      At({
        lean: 17,
        arch: -55,
        tw: -0.12,
        head: 36,
        aN: -92,
        eN: 11,
        aF: -61,
        eF: 26,
        abN: 21,
        abF: 25,
        openN: 1,
        openF: 1,
      }),
    ],
    [
      0.431,
      At({
        lean: 5,
        arch: -47,
        tw: -0.1,
        head: 41,
        aN: -22,
        eN: 24,
        aF: 32,
        eF: 30,
        abN: 31,
        fbN: 20,
        abF: 24,
        openN: 1,
        openF: 1,
      }),
    ],
    [
      0.453,
      At({
        lean: 1,
        arch: -22,
        tw: -0.15,
        head: 39,
        aN: 99,
        eN: 29,
        abN: 41,
        fbN: 32,
        aF: 135,
        eF: 15,
        abF: 22,
        fbF: 15,
        hN: 4,
        kN: 10,
        fN: -17,
        hF: -4,
        kF: 12,
        fF: -18,
        openN: 0.95,
        openF: 1,
      }),
    ],
    [
      0.487,
      At({
        yaw: 11,
        lean: 0,
        arch: -14,
        tw: -0.42,
        head: 41,
        aN: 171,
        eN: -6,
        abN: 38,
        fbN: 11,
        aF: 153,
        eF: 9,
        abF: 17,
        fbF: 10,
        hN: -12,
        kN: 57,
        fN: -15,
        hF: 21,
        kF: 76,
        fF: -20,
        openN: 1,
        openF: 1,
      }),
    ],
    [
      0.544,
      At({
        yaw: 27,
        lean: -5,
        arch: -23,
        tw: -0.91,
        htw: 0.32,
        head: 30,
        aN: 243,
        eN: -106,
        wN: 2,
        abN: 36,
        fbN: 24,
        rollN: 27,
        aF: 128,
        eF: 14,
        abF: 18,
        fbF: 3,
        rollF: -31,
        hN: -14,
        kN: 82,
        fN: 11,
        hF: 23,
        kF: 105,
        fF: -9,
        openN: 1,
        openF: 1,
      }),
    ],
    [
      0.602,
      At({
        yaw: 29,
        lean: -4,
        arch: -31,
        tw: -1.06,
        htw: 0.43,
        head: 26,
        aN: 265,
        eN: -102,
        wN: -11,
        abN: 29,
        fbN: 19,
        rollN: 18,
        aF: 77,
        eF: 22,
        abF: 23,
        fbF: -3,
        rollF: -22,
        hN: -16,
        kN: 84,
        fN: 6,
        hF: 31,
        kF: 107,
        fF: -15,
        openN: 1,
        openF: 1,
      }),
    ],
    [
      0.624,
      At({
        yaw: 17,
        lean: -5,
        arch: -15,
        tw: -0.45,
        head: 36,
        aN: 213,
        eN: -44,
        abN: 31,
        fbN: 5,
        aF: 62,
        eF: 36,
        abF: 27,
        fbF: -12,
        hN: 7,
        kN: 75,
        fN: 0,
        hF: 32,
        kF: 77,
        fF: -19,
        openN: 1,
        openF: 0.86,
      }),
    ],
    [
      0.65,
      At({
        yaw: 5,
        lean: 13,
        arch: -2,
        tw: 0.88,
        htw: -0.22,
        head: 36,
        aN: 145,
        eN: 3,
        wN: 16,
        abN: 20,
        fbN: 10,
        rollN: 12,
        aF: 22,
        eF: 84,
        abF: 29,
        fbF: -22,
        hN: 28,
        kN: 59,
        fN: -18,
        hF: -11,
        kF: 63,
        fF: -16,
        lbN: 9,
        lbF: 6,
        openN: 1,
        openF: 0.62,
      }),
    ],
    [
      0.685,
      At({
        yaw: 0,
        lean: 24,
        arch: 11,
        tw: 0.94,
        htw: -0.38,
        head: -6,
        aN: 72,
        eN: 12,
        wN: 30,
        abN: -2,
        fbN: -17,
        rollN: 73,
        aF: -27,
        eF: 78,
        abF: 28,
        fbF: -12,
        hN: 34,
        kN: 38,
        fN: -26,
        hF: -17,
        kF: 39,
        fF: -4,
        openN: 0.95,
        openF: 0.66,
      }),
    ],
    [
      0.73,
      At({
        lean: 23,
        arch: 7,
        tw: 0.54,
        htw: -0.12,
        head: -11,
        aN: 9,
        eN: 29,
        abN: -14,
        fbN: -24,
        aF: -21,
        eF: 48,
        abF: 29,
        hN: 19,
        kN: 28,
        fN: -18,
        hF: 2,
        kF: 24,
        fF: -23,
        openN: 0.86,
        openF: 0.74,
      }),
    ],
    [
      0.777,
      At({
        lean: 43,
        arch: 8,
        tw: 0.21,
        head: -4,
        aN: -16,
        eN: 27,
        abN: 29,
        aF: 12,
        eF: 33,
        abF: 22,
        hN: 84,
        kN: 113,
        fN: 29,
        hF: 71,
        kF: 107,
        fF: 36,
        lbN: 15,
        lbF: 15,
        openN: 0.81,
        openF: 0.73,
      }),
    ],
    [
      0.88,
      At({
        lean: 24,
        arch: 3,
        head: 9,
        aN: -11,
        eN: 28,
        aF: 14,
        eF: 43,
        hN: 46,
        kN: 67,
        fN: 21,
        hF: 39,
        kF: 61,
        fF: 22,
        lbN: 10,
        lbF: 10,
        openN: 0.5,
        openF: 0.47,
      }),
    ],
  ];
  const controls = poses.map(([time, pose]) => [
    time,
    ...St.map((name) => pose[name]),
  ]);
  function pose(pct, x, ground, scale, angle, pitch, closeUp = false) {
    // Cadence builds toward the penultimate step. Follow the last stride
    // into the plant instead of freezing the run cycle on heel strike.
    const [phase] = spline(
      [
        [0, -0.14],
        [0.115, 0.69],
        [0.216, 1.66],
        [0.276, 2.39],
        [0.32, 3],
        [0.354, 3.41],
      ],
      pct,
    );
    const gait = pct < 0.354 ? running(phase) : plant;
    const angles =
      pct <= 0.32
        ? gait.pose
        : Object.fromEntries(
            spline(controls, pct).map((value, i) => [
              St[i],
              a(gait.pose[St[i]], value, c(0.317, 0.343, pct)),
            ]),
          );
    // Pin the feet during compression. The hips pass over the instep
    // before the heel lifts and the toes push off.
    const load = c(0.318, 0.326, pct) * (1 - c(0.439, 0.458, pct));
    if (load > 0) {
      const [height, advance, lift] = spline(
        [
          [0.318, 483, -113, -6],
          [0.32, 475, -100, -5],
          [0.33, 449, -89, 0],
          [0.348, 440, -74, 0],
          [0.374, 393, -48, 0],
          [0.395, 326, -27, 0],
          [0.411, 348, -9, 0],
          [0.432, 449, 17, 4],
          [0.45, 578, 36, 24],
          [0.458, 603, 45, 35],
        ],
        pct,
      );
      for (const side of ["N", "F"]) {
        const near = side === "N";
        // The trailing shoe recovers in one forward arc. Solve the knee
        // from this ankle target rather than tweening the joint angles.
        const recovering = !near && pct < 0.366;
        const [forward, clearance, roll] = recovering
          ? spline(
              [
                [0.318, -350, 194, 85],
                [0.325, -282, 258, 79],
                [0.336, -99, 211, 52],
                [0.349, -5, 116, 31],
                [0.36, 21, 22, 4],
                [0.366, 10, 0, 0],
              ],
              pct,
            )
          : [0, 0, lift];
        const pitch = roll * o;
        const reach = recovering
          ? forward
          : (near ? 50 : -46) -
            advance +
            102 * (1 - Math.cos(pitch)) +
            50 * Math.sin(pitch);
        const drop =
          height -
          clearance -
          50 * Math.cos(pitch) -
          Math.max(102 * Math.sin(pitch), -46 * Math.sin(pitch));
        const knee = Math.acos(
          n((reach ** 2 + drop ** 2 - S * S - A * A) / (2 * S * A), -1, 1),
        );
        const thigh =
          Math.atan2(reach, drop) +
          Math.atan2(A * Math.sin(knee), S + A * Math.cos(knee));
        angles["h" + side] = a(angles["h" + side], thigh / o, load);
        angles["k" + side] = a(angles["k" + side], knee / o, load);
        angles["f" + side] = a(
          angles["f" + side],
          (knee - thigh) / o - roll,
          load,
        );
        angles["lb" + side] *= 1 - load;
      }
    }
    const joints = j(angles);
    const plantWeight = c(0.319, 0.344, pct);
    // Preserve the centre of mass through take-off and the knee tuck.
    const floor = a(gait.hip, joints.drop, plantWeight);
    const ascent = s(0.453, 0.58, pct),
      descent = s(0.587, 0.748, pct);
    const height =
      596 + 503 * (2 * ascent - ascent * ascent) - 544 * descent * descent;
    const elevation = a(
      floor,
      height,
      c(0.447, 0.457, pct) * (1 - c(0.721, 0.754, pct)),
    );
    const lateral =
      (1 - plantWeight) * gait.sway -
      40 * Math.sin(c(0.443, 0.681, pct) * Math.PI);
    // A stance-side shoulder dips and the other shoulder drives forward.
    // Bank only the upper body so the grounded shoe stays planted.
    const bank = gait.bank * (1 - plantWeight);
    if (bank) {
      const cos = Math.cos(bank),
        sin = Math.sin(bank);
      for (const key of [
        "neck",
        "mid",
        "sN",
        "sF",
        "EN",
        "EF",
        "WN",
        "WF",
        "tipN",
        "tipF",
        "head",
        "lat1",
        "up1",
        "fw1",
        "dhN",
        "dhF",
      ]) {
        const [x, y, z] = joints[key];
        joints[key] = [x, y * cos - z * sin, y * sin + z * cos];
      }
    }
    const body = H(joints, [0, elevation, lateral], angles.yaw);
    v(
      [0, 490, 0],
      angle,
      pitch,
      3900,
      scale,
      x,
      ground - 490 * scale * Math.cos(pitch * o),
    );
    const hip = N(body.P),
      head = N(body.head),
      hand = N(body.tipN),
      wrist = N(body.WN);
    const palm = [a(wrist[0], hand[0], 0.62), a(wrist[1], hand[1], 0.62)];
    const focus = closeUp
      ? c(0.54, 0.586, pct) * (1 - c(0.616, 0.659, pct))
      : 0;
    const face = {
      focus,
      lock: focus * c(0.578, 0.611, pct),
      turn:
        0.04 +
        0.94 * c(0.275, 0.383, pct) -
        0.35 * c(0.467, 0.54, pct) -
        0.56 * c(0.61, 0.65, pct) +
        0.28 * c(0.65, 0.74, pct) -
        focus * 0.532,
      tilt:
        -0.03 +
        (1 - plantWeight) * gait.roll -
        0.47 * c(0.31, 0.424, pct) +
        0.21 * c(0.433, 0.55, pct) -
        0.134 * c(0.582, 0.631, pct) +
        0.59 * c(0.631, 0.65, pct) -
        0.037 * c(0.65, 0.74, pct) +
        0.135 * focus,
      dip:
        14 * c(4, 60, pitch) -
        7 * c(0.3, 0.423, pct) -
        3 * c(0.575, 0.646, pct) +
        16 * c(0.655, 0.737, pct),
      look: 0.16 + 0.8 * c(0.285, 0.415, pct) - 1.46 * c(0.65, 0.731, pct),
      breath:
        0.13 +
        0.15 * Math.sin(phase * e) * (1 - plantWeight) +
        0.48 * c(0.328, 0.42, pct) +
        0.38 * c(0.575, 0.646, pct) -
        0.76 * c(0.665, 0.788, pct) -
        0.4 * focus,
      fringe:
        0.09 * Math.sin((phase - 0.08) * e) * (1 - plantWeight) +
        0.12 * c(0.342, 0.425, pct) -
        0.27 * c(0.45, 0.54, pct) +
        0.23 * c(0.648, 0.727, pct),
    };
    // The lens target is the transformed midpoint of the eyes.
    const eyeX = 63 * n(face.turn),
      eyeY = face.dip * 0.72 - 3;
    const eyes = [
      head[0] +
        0.96 *
          head[3] *
          (eyeX * Math.cos(face.tilt) - eyeY * Math.sin(face.tilt)),
      head[1] +
        0.96 *
          head[3] *
          (eyeX * Math.sin(face.tilt) + eyeY * Math.cos(face.tilt)),
    ];
    function render(ctx) {
      ctx.save();
      Tt(ctx, body, angles, {
        pal: ct.day,
        k: hip[3],
        L: M([0.63, 0.8, 0.55]),
        face,
        wind: [
          -0.81 * (1 - plantWeight),
          -0.71 * c(0.407, 0.457, pct) * (1 - c(0.49, 0.55, pct)),
          0.08,
        ],
        seed: 0,
      });
      ctx.restore();
    }
    return {
      render,
      eyes,
      head,
      hip,
      palm,
      wrist,
      shoulder: N(body.neck),
      guide: N(body.tipF),
      feet: [N(body.toeN), N(body.toeF)],
      phase,
    };
  }
  return { pose, spline };
})();
