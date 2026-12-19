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
        c =
          18 *
          n(
            (Math.abs(Math.cos(l * o)) < 0.4 || l > 60) && l > 60 && l < 300
              ? 1
              : 0,
          ),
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
      (e.head = f(f(e.neck, h, E + 66), u, 12)),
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
  // Original cel portrait drawn in the head's local coordinates.
  function portrait(ctx, centre, tilt, exertion, airflow) {
    const ink = "#101933",
      skin = "#ffcca1",
      shadow = "#cc795f",
      glow = "#ffebca";
    ctx.save();
    ctx.translate(centre[0], centre[1]);
    ctx.rotate((-tilt * Math.PI) / 180);
    ctx.scale(centre[3] * 0.94, centre[3] * 0.94);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const paint = (fill, d, line = null, width = 2.2) => {
      const path = new Path2D(d);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill(path);
      }
      if (line) {
        ctx.strokeStyle = line;
        ctx.lineWidth = width;
        ctx.stroke(path);
      }
    };
    const stroke = (d, width = 1.5, color = ink) =>
      paint(null, d, color, width);
    const oval = (x, y, rx, ry, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    };
    // Rear locks and the ends of a tied headband.
    ctx.save();
    ctx.rotate(airflow * 0.065);
    paint(
      "#133464",
      "M-58 -12Q-103 -22 -139 6L-119 2 -127 10Q-83 -6 -48 12Z",
      ink,
    );
    paint(
      "#72daff",
      "M-52 -4Q-95 -10 -137 -34L-119 -15 -129 -15Q-104 -2 -49 9Z",
      ink,
    );
    ctx.restore();
    paint(
      skin,
      "M-53 -20 Q-38 -81 28 -61 Q64 -56 66 -25L61 1 76 19 66 23 64 39 54 64Q52 70 45 70L8 62 -24 43 -48 20Z",
      ink,
      3,
    );
    paint(
      shadow,
      "M-26 -20L60 -30 61 -16 39 -18 45 -11 16 -3 9 15 0 19 7 40 43 68 9 61 -34 35Z",
    );
    paint(glow, "M60 5L74 18 61 19 54 14Z");
    stroke("M61 23L55 21M40 58L47 59M21 21L15 24M24 23L19 27", 1.25, "#9a5145");
    // Eye, foreshortened upper lid and angled brow.
    paint("#ffffff", "M14 -8Q33 -12 53 -3Q54 14 38 15Q21 14 14 -8Z", ink, 1.7);
    oval(41, 4, 8, 11, ink);
    oval(42, 6, 5.7, 7.2, "#ad572e");
    oval(43, 3, 3.3, 7, "#15172b");
    oval(44, 10, 2.7, 1.9, "#ffc973");
    oval(38, 0, 2.5, 2.6, "#fff");
    paint(ink, "M6 -14Q26 -14 54 -5L56 -1Q33 -8 21 -6L24 4Z");
    stroke("M16 -17L43 -11M30 17Q42 20 49 15M52 -13L57 -9", 1.25);
    paint("#151629", "M6 -33Q18 -31 32 -22L59 -10 46 -11 20 -22Z");
    // Open jaw at takeoff, clenched teeth through the strike.
    ctx.save();
    ctx.translate(56, 36);
    ctx.rotate(-0.14);
    ctx.scale(1, 0.65 + 0.78 * exertion);
    paint("#621e2c", "M-24 3Q-14 -4 7 -4L3 12Q-11 6 -24 3Z", ink, 1.8);
    paint("#fff", "M-20 2Q-10 -2 6 -3L4 1Q-7 0 -20 2");
    paint("#f38c80", "M-8 6L2 6 2 10Z");
    ctx.restore();
    paint(
      ink,
      "M-55 52L-80 58 -70 41 -94 43 -76 22 -99 16 -86 9 -109 -3 -76 -14 -101 -28 -78 -30 -92 -54 -58 -50 -63 -72 -41 -67Q-51 -82 -38 -100L-24 -84 -19 -110 -1 -89Q20 -111 42 -109L30 -96Q59 -100 88 -80L61 -80Q90 -70 92 -44L73 -52 85 -27 63 -34 68 -17 44 -31 48 -20 30 -26Q29 -5 15 5L13 -13 2 -8 -6 16 -15 8 -26 34 -35 28 -41 54 -53 41Z",
      ink,
      2.6,
    );
    paint(
      "#29365b",
      "M-90 -25Q-53 -20 -30 -43L-75 -48 -33 -50 -50 -65 -14 -55Q-36 -75 -34 -88L-7 -67 -13 -95 1 -79Q17 -101 31 -102L17 -86Q33 -96 69 -85L34 -80 64 -71Q40 -76 18 -65L30 -60Q-18 -67 -49 -24L-49 -37 -66 -21Z",
    );
    paint(
      "#455b83",
      "M-58 -43L-28 -50 -38 -40 -17 -51 -25 -42 -52 -32ZM-12 -64L-24 -76 0 -67 18 -82 8 -70 27 -73 9 -62Z",
    );
    paint("#006fcf", "M-79 -8Q-29 -21 4 -44L-8 -26 -12 -14 -67 9Z");
    paint("#8ce6ff", "M-78 -6L-3 -36 -16 -28 -77 -2Z");
    paint(skin, "M-8 12Q-31 -12 -40 5Q-41 21 -21 31Q-10 35 -7 26", ink, 2.4);
    paint(shadow, "M-33 8Q-26 -1 -12 17L-22 16 -18 25Z");
    stroke("M-34 11Q-33 1 -22 9L-14 17 -20 17 -16 22M-29 28L-35 40", 1.9);
    stroke(
      "M-89 -59Q-57 -42 -34 -54M37 -85Q81 -84 99 -56M65 -68L85 -48M-76 15L-96 33",
      1.7,
    );
    stroke("M-68 -41L-55 -37M-20 -83L-12 -76M48 -85L67 -82", 2, "#93d6ff");
    paint("#fff9", "M6 17Q9 32 4 32Q-2 30 6 17Z");
    ctx.restore();
  }

  const ct = {
    day: {
      ink: "#0b1934",
      skin: "#ffcca1",
      shirt: "#ffffff",
      panel: "#0079d8",
      sleeve: "#006fcf",
      short: "#102955",
      sock: "#f8fbff",
      pad: "#142442",
      padHi: "#526896",
      shoe: "#ffffff",
      sole: "#0c204a",
      num: "#002663",
      toneI: "#e99470",
      toneB: "#bdcfe6",
      toneS: "#254577",
      rim: "#8cdfff",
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
            (e) => a * a * t.P[e] + 2 * a * o * t.mid[e] + o * o * t.neck[e],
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
        [-0.13, 92, 76, 0, 1],
        [-0.04, 91, 74, 0, 0.7],
        [0.1, 87, 67, 0, 0.2],
        [0.28, 84, 60, 0, 0],
        [0.5, 98, 66, 4, 0],
        [0.7, 115, 72, 6, 0],
        [0.84, 128, 70, 4, 0],
        [0.93, 104, 52, 0, 0],
        [1, 62, 42, 0, 0],
        [1.05, 40, 35, 0, 0],
      ].map(([t, e, n, a, s]) => l(t, e, n, a, r(t), d(o, 22 * s)));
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
      w = Math.max(0.8, (l.line || 2.55) * F),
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
        0.1 + 0.25 * Math.sin(e * 2 + 10 * t) * Math.sin(t * 12 + 2 * e),
      W = (t, e) => 0.08 + 0.15 * Math.sin(3 * e + t * 4),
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
              gt(t, o, n, 0.8 * w, r.rim, E + 3, 0.55 * -w, 0.7 * -w),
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
                  ? "#dc8b68"
                  : a.col === r.sleeve
                    ? "#0050a8"
                    : "#becfe7",
                a.t2,
              ),
            a.mid && a.mid(o),
            a.lit && Mt(t, o, n, a.lit, a.t3, true),
            Mt(
              t,
              o,
              n,
              a.col === r.skin
                ? "#b75c49"
                : a.col === r.sleeve
                  ? "#002c78"
                  : a.col === r.short
                    ? "#071937"
                    : "#839dc6",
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
            (t.strokeStyle = r.shirt),
            (t.lineWidth = Math.max(1, 3.4 * F)),
            t.stroke(dt(l)),
            c(a.slice(5)),
            L(e))
          : (c(a), L(e), h(), yt(t, l, 14, Math.max(1, 3.6 * F), r.shirt));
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
              lit: "#324671",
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
              const shade = "#3d66923b";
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
              patch("#6ccfff", [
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
              tt(t, e, 0.46 * o, 90, "65", r.num, 76, 2.45),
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
        portrait(t, N(n.head), s.head, s.mouth, y[0]);
      },
      O = [
        ["armF", n.EF],
        ["armN", n.EN],
        ["head", n.head],
        ["body", n.mid],
      ].map(([t, e]) => [t, p(u(e, k.p), k.f)]);
    O.sort((t, e) => e[1] - t[1]);
    for (const [t] of O)
      "armF" === t ? q("F") : "armN" === t ? q("N") : "head" === t ? H() : U();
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
        (3 * e - t - 3 * o + n) * a * a * a),
    It = [
      [0, 30, 16, 12],
      [0.1, 18, 38, -2],
      [0.22, 0, 30, 2],
      [0.34, -26, 18, -14],
      [0.42, -40, 28, -45],
      [0.5, -38, 60, -40],
      [0.6, -16, 112, -22],
      [0.72, 24, 128, -10],
      [0.82, 58, 95, -6],
      [0.92, 52, 42, 8],
    ];
  function Bt(t) {
    t = ((t % 1) + 1) % 1;
    const e = It.length;
    let o = e - 1;
    for (let n = 0; n < e; n++) {
      const a = It[n][0],
        s = n + 1 < e ? It[n + 1][0] : 1;
      if (t >= a && t < s) {
        o = n;
        break;
      }
    }
    const n = It[o][0],
      a = (t - n) / ((o + 1 < e ? It[o + 1][0] : 1) - n),
      s = (t) => It[(t + e) % e];
    return [1, 2, 3].map((t) =>
      Ct(s(o - 1)[t], s(o)[t], s(o + 1)[t], s(o + 2)[t], a),
    );
  }
  function Wt(t) {
    const [o, n, a] = Bt(t),
      [s, l, c] = Bt(t + 0.5),
      r = e * (t - 0.42),
      h = Math.cos(r);
    return At({
      lean: 22 + 2.4 * Math.cos(2 * r),
      arch: -3,
      tw: 0.42 * h,
      htw: -0.45 * h,
      head: 4,
      aN: -11 + 62 * h,
      eN: 91 + 18 * h,
      wN: 6,
      aF: -11 - 62 * h,
      eF: 91 - 18 * h,
      wF: 6,
      abN: 13,
      abF: 13,
      fbN: -10,
      fbF: -10,
      hN: o,
      kN: n,
      fN: -Math.min(26, Math.max(-65, o - n)) + a * 0.48,
      hF: s,
      kF: l,
      fF: -Math.min(26, Math.max(-65, s - l)) + c * 0.48,
      air: 18 * Math.pow(Math.max(0, Math.cos(e * (2 * t - 0.92))), 2),
      mouth: 0.4,
      openN: 0.3,
      openF: 0.3,
    });
  }
  const Rt = At({
      lean: 20,
      arch: 4,
      tw: 0.15,
      htw: 0.08,
      head: 6,
      aN: -8,
      eN: 30,
      aF: 14,
      eF: 36,
      hN: 34,
      kN: 50,
      fN: 8,
      hF: -6,
      kF: 30,
      fF: -10,
      openN: 0.5,
      openF: 0.5,
      mouth: 0.1,
    }),
    Dt = At({
      lean: 26,
      arch: 4,
      tw: -0.3,
      htw: 0.15,
      head: 10,
      aN: -88,
      eN: 6,
      aF: -82,
      eF: 10,
      rollN: 0,
      rollF: 0,
      hN: 46,
      kN: 44,
      fN: 6,
      hF: -30,
      kF: 14,
      fF: -36,
      mouth: 0.4,
      openN: 0.8,
      openF: 0.8,
    }),
    Jt = At({
      lean: 30,
      arch: 4,
      tw: -0.2,
      htw: 0.1,
      head: 18,
      aN: -66,
      eN: 10,
      aF: -62,
      eF: 12,
      rollN: 0,
      rollF: 0,
      hN: 34,
      kN: 70,
      fN: 0,
      hF: 8,
      kF: 84,
      fF: -22,
      mouth: 0.4,
      openN: 0.8,
      openF: 0.8,
    }),
    Lt = At({
      lean: 30,
      arch: 8,
      tw: -0.1,
      htw: 0,
      head: 36,
      aN: -60,
      eN: 14,
      aF: -52,
      eF: 16,
      abN: 14,
      abF: 14,
      rollN: 0,
      rollF: 0,
      hN: 88,
      kN: 119,
      fN: 31,
      hF: 72,
      kF: 100,
      fF: 28,
      lbN: 7,
      lbF: 7,
      mouth: 0.5,
      openN: 0.9,
      openF: 0.9,
    }),
    qt = At({
      lean: 10,
      arch: -4,
      tw: 0.1,
      head: 42,
      aN: 112,
      eN: 38,
      aF: 112,
      eF: 18,
      rollN: 0,
      rollF: 0,
      hN: 6,
      kN: 12,
      fN: -46,
      hF: 0,
      kF: 10,
      fF: -50,
      mouth: 0.8,
      openN: 0.9,
      openF: 0.9,
    }),
    jt = At({
      yaw: 20,
      lean: -2,
      arch: -12,
      tw: -0.5,
      htw: 0.1,
      head: 42,
      aN: 236,
      eN: -62,
      aF: 134,
      eF: 6,
      rollN: 0,
      rollF: 0,
      hN: 14,
      kN: 64,
      fN: -42,
      hF: -4,
      kF: 82,
      fF: -44,
      air: 300,
      mouth: 0.8,
      openN: 0.9,
      openF: 1,
    }),
    zt = At({
      yaw: 56,
      lean: -6,
      arch: -22,
      tw: -0.95,
      htw: 0.3,
      head: 21,
      hy: -8,
      aN: 249,
      eN: -102,
      wN: -14,
      abN: 24,
      fbN: 10,
      aF: 134,
      eF: 6,
      wF: 8,
      abF: 6,
      fbF: 0,
      rollN: 24,
      rollF: -50,
      hN: 22,
      kN: 108,
      fN: -46,
      hF: 42,
      kF: 104,
      fF: -46,
      air: 430,
      mouth: 0.8,
      openN: 1,
      openF: 1,
    }),
    Ut = Object.assign({}, zt, { air: 438, lean: -8, arch: -24 }),
    Ht = Object.assign({}, zt, {
      air: 436,
      lean: -14,
      arch: -28,
      aN: 274,
      eN: -100,
      tw: -1.05,
      head: 29,
      aF: 112,
    }),
    Ot = At({
      yaw: 18,
      lean: 6,
      arch: 4,
      tw: 0.8,
      htw: -0.3,
      head: 38,
      hy: -4,
      aN: 170,
      eN: 0,
      wN: 8,
      abN: 6,
      fbN: 0,
      rollN: 0,
      aF: 44,
      eF: 112,
      abF: 18,
      fbF: -22,
      rollF: -40,
      hN: 6,
      kN: 18,
      fN: -20,
      hF: -10,
      kF: 43,
      fF: 6,
      air: 430,
      mouth: 1,
      openN: 1,
      openF: 0.9,
    }),
    $t = At({
      yaw: 6,
      lean: 28,
      arch: 8,
      tw: 0.75,
      htw: -0.2,
      head: -12,
      aN: 74,
      eN: 6,
      wN: 26,
      abN: 8,
      fbN: -6,
      rollN: 80,
      aF: -6,
      eF: 96,
      rollF: -40,
      hN: 16,
      kN: 22,
      fN: -40,
      hF: 10,
      kF: 26,
      fF: -42,
      air: 300,
      mouth: 0.8,
      openN: 1,
      openF: 0.7,
    }),
    Kt = At({
      lean: 40,
      arch: 8,
      tw: 0.2,
      head: 6,
      aN: 34,
      eN: 18,
      aF: 8,
      eF: 44,
      rollN: 60,
      rollF: -60,
      hN: 72,
      kN: 92,
      fN: 4,
      hF: 62,
      kF: 90,
      fF: 4,
      lbN: 8,
      lbF: 8,
      air: 0,
      mouth: 0.5,
      openN: 0.8,
      openF: 0.8,
    }),
    _t = Object.assign({}, Ot, { air: 424, lean: 9, arch: 6 }),
    Qt = {
      hero: 42,
      run: 338,
      stride: 355,
      pen: 368,
      crouch: 385,
      launch: 410,
      rise: 442,
      cock: 475,
      hold: 616,
      wind: 640,
      contact: 752,
      fb: 764,
      fc: 776,
      comp: 880,
      fol: 930,
      s5: 950,
      land: 1016,
      sw0: 350,
      sw1: 470,
      wipe: 1022,
      floor: 1029,
      hit: 1088,
      full: 1162,
      card: 1172,
    },
    Ie = [
      [Qt.run, Wt(2.85)],
      [Qt.stride, Dt],
      [Qt.pen, Jt],
      [Qt.crouch, Lt],
      [Qt.launch, qt],
      [Qt.rise, jt],
      [Qt.cock, zt, 1],
      [Qt.hold, Ut, 1],
      [Qt.wind, Ht, 1],
      [Qt.contact, Ot, 1],
      [Qt.comp, _t, 1],
      [Qt.fol, $t],
      [Qt.land, Kt],
    ];
  function Be(t) {
    if (t <= Qt.hero) return Rt;
    if (t < Qt.run) {
      const e = s(Qt.hero, Qt.run, t);
      return ((t, e, o) => {
        const n = {};
        for (const s of St) n[s] = a(t[s], e[s], o);
        return n;
      })(Rt, Wt(0.85 + 2 * Math.pow(e, 1.18)), c(0, 0.16, e));
    }
    if (t >= Qt.land) return Kt;
    let e = 0;
    for (; e < Ie.length - 2 && t >= Ie[e + 1][0];) e++;
    const o = Ie[e],
      n = Ie[e + 1],
      l = o[2] ? o : Ie[Math.max(0, e - 1)],
      r = n[2] ? n : Ie[Math.min(Ie.length - 1, e + 2)];
    let h = s(o[0], n[0], t);
    n[1] === Ot && (h = Math.pow(h, 1.7));
    const i = {};
    for (const t of St) i[t] = Ct(l[1][t], o[1][t], n[1][t], r[1][t], h);
    return i;
  }
  // Project the joint positions into CSS pixels. The upward offset compensates
  // for bending the knees in midair so the hips keep moving along the jump arc.
  function pose(frame, x, ground, scale, angle) {
    const angles = Be(frame);
    const joints = j(angles);
    // Ease from the planted feet to a ballistic arc. Knee flexion no longer pulls the hips down in flight.
    const takeoff = s(410, 475, frame),
      fall = s(880, 1016, frame);
    const altitude = 625 + 504 * (1 - (1 - takeoff) ** 2) - 665 * fall ** 1.7;
    const lift =
      (altitude - joints.drop - angles.air) *
      c(401, 435, frame) *
      (1 - c(978, 1016, frame));
    const body = H(joints, [0, joints.drop + angles.air + lift, 0], angles.yaw);
    v([0, lift, 0], angle, 0, 5600, scale, x, ground - lift * scale);
    const hand = N(body.tipN),
      hip = N(body.P),
      wrist = N(body.WN);
    const palm = [a(wrist[0], hand[0], 0.61), a(wrist[1], hand[1], 0.61)];
    const light = M([0.72, 0.81, 0.62]);
    const wind = [
      -0.94 * (1 - c(338, 385, frame)),
      -0.66 * c(385, 415, frame) * (1 - c(438, 490, frame)),
      0.08,
    ];
    function render(ctx) {
      ctx.save();
      Tt(ctx, body, angles, {
        pal: ct.day,
        k: hip[3],
        L: light,
        R: M([-0.62, 0.5, -0.6]),
        wind,
        seed: Math.floor(frame / 7),
      });
      ctx.restore();
    }
    return {
      render,
      palm,
      hip,
      head: N(body.head),
      wrist,
      guide: N(body.tipF),
      heel: N(body.heelN),
    };
  }
  return { pose };
})();
