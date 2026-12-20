// Draw the poster at the current screen density. The same rig is used on the
// first page and in the moving sequence, including the reduced-motion cover.
const press = (() => {
  const paper = "#fffbf2",
    blue = "#1064ff";
  function bolt(ctx, x, y, length, angle, width, color, flip = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(length, width * flip);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0.47, -0.62);
    ctx.lineTo(0.41, -0.26);
    ctx.lineTo(1, -0.83);
    ctx.lineTo(0.53, -0.03);
    ctx.lineTo(0.65, -0.12);
    ctx.lineTo(0.24, 0.4);
    ctx.lineTo(0.28, 0.14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function flash(ctx, x, y, size, power, phase) {
    if (power <= 0) return;
    ctx.save();
    ctx.globalAlpha *= power;
    for (let i = 0; i < 13; i++) {
      const angle = 2.4 * i + phase * 0.107,
        rad = size * (0.13 + 0.09 * Math.sin(i * 173) ** 2);
      const len =
        size * (0.56 + 0.56 * Math.sin(i * 3.76) ** 2) * (0.8 + 0.23 * power);
      bolt(
        ctx,
        x + rad * Math.cos(angle),
        y + rad * Math.sin(angle),
        len,
        angle,
        size * (i % 4 ? 0.071 : 0.157),
        i % 3 ? blue : paper,
        i % 2 ? 1 : -1,
      );
    }
    ctx.restore();
  }
  const hero = document.querySelector(".hero"),
    cover = hero.querySelector("canvas"),
    ctx = cover.getContext("2d");
  function print() {
    const w = hero.offsetWidth,
      h = hero.offsetHeight,
      scale = Math.min(devicePixelRatio, 2);
    cover.width = w * scale;
    cover.height = h * scale;
    ctx.scale(scale, scale);
    const small = matchMedia(
      "(max-aspect-ratio: 9/10) and (orientation: portrait)",
    ).matches;
    const size = small
      ? Math.min(w * 1.015, h * 0.436)
      : Math.min(w * 0.53, h * 0.764);
    const cx = w * (small ? 0.486 : 0.715),
      cy = h * (small ? 0.675 : 0.544);
    const player = athlete.pose(0.591, 0, 0, 1, 14, -7);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(size / 990, size / 990);
    const rays = [
      [-2.68, 730, 77],
      [-2.53, 506, 95],
      [-1.91, 431, 46],
      [-1.03, 562, 112],
      [-0.91, 540, 96],
      [-0.53, 498, 31],
      [-0.12, 841, 67],
      [0.04, 719, 38],
      [0.55, 705, 126],
      [0.59, 553, 65],
      [1.07, 505, 37],
      [2.57, 800, 56],
      [2.91, 727, 106],
      [3.12, 557, 49],
    ];
    for (const [i, [angle, length, width]] of rays.entries()) {
      const r = i % 3 ? 105 : 89;
      bolt(
        ctx,
        r * Math.cos(angle),
        r * Math.sin(angle),
        length,
        angle,
        width,
        i % 3 === 1 ? paper : blue,
        i % 2 ? -1 : 1,
      );
    }
    ctx.rotate(0.098);
    ctx.translate(-21, 1143);
    player.render(ctx);
    ctx.restore();
  }
  if (ctx) {
    new ResizeObserver(print).observe(hero);
    document.fonts.load("400 80px Anton").then(print, print);
    print();
  }
  return { flash };
})();
