const cream = "#f6ff95";
const vermilion = "#ff7536";

function landscape(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const horizon = h * 0.7;
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  ["#100d1e", "#132a39", "#275264", "#be5523", "#ff8856"].forEach((color, i) =>
    sky.addColorStop([0, 0.48, 0.68, 0.91, 1][i], color),
  );
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  for (let i = 1; i < 155; i++) {
    const x = w * ((i * 0.618034) % 1);
    const y = h * (0.31 + 0.29 * Math.sin(i * 191.3));
    const size = i % 11 === 0 ? 3 : 0.7;
    ctx.fillStyle = i % 3 ? "#ffe3af77" : cream;
    ctx.fillRect(x - size, y, size * 2, 1);
    ctx.fillRect(x, y - size, 1, size * 2);
  }
  const r = Math.min(h * 0.115, w * 0.18);
  ctx.save();
  ctx.beginPath();
  ctx.arc(w / 2, horizon, r, Math.PI, 2 * Math.PI);
  ctx.clip();
  ctx.fillStyle = cream;
  for (let i = 0; i < 16; i++)
    ctx.fillRect(
      w / 2 - r,
      horizon - r + (i * r) / 16,
      2 * r,
      (r / 16) * (1.05 - i * 0.036),
    );
  ctx.restore();
  ["#ba5024", "#4a3932", "#1b2932", "#100e19"].forEach((ink, layer) => {
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w + 2; x += 2) {
      const distance = Math.abs((2 * x) / w - 1);
      const t = x / w + layer * 4.2;
      const ridge =
        0.22 -
        0.041 * layer +
        0.04 * Math.sin(t * 24) +
        0.024 * Math.cos(t * 62) +
        0.009 * Math.sin(t * 175) +
        0.006 * Math.sin(t * 672);
      ctx.lineTo(x, horizon - h * distance ** 0.72 * ridge + 2 * layer);
    }
    ctx.lineTo(w, h);
    ctx.fillStyle = ink;
    ctx.fill();
  });
}

function note(ctx: CanvasRenderingContext2D, pair: boolean) {
  const head = (x: number, y: number) => {
    ctx.beginPath();
    ctx.ellipse(x, y, 5.5, 3.7, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 3.6, y - 20, 1.8, 19);
  };
  head(0, 0);
  if (pair) {
    head(14, -3);
    ctx.transform(1, -3 / 14, 0, 1, 0, 0);
    ctx.fillRect(3.6, -19.2, 15.8, 5);
  } else {
    ctx.beginPath();
    ctx.moveTo(4, -20);
    ctx.bezierCurveTo(7, -14, 16, -15, 9, -5);
    ctx.quadraticCurveTo(12, -11, 4, -13);
    ctx.fill();
  }
}

export function animateRoad(
  canvas: HTMLCanvasElement,
  disc: HTMLElement | null,
) {
  const ctx = canvas.getContext("2d");
  const backdrop = document.createElement("canvas");
  const sky = backdrop.getContext("2d");
  if (!ctx || !sky) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const smooth = (value: number) => {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  };
  let frame = 0;
  let start = 0;
  const draw = (now: number) => {
    if (!start) start = now;
    const time = reduced.matches ? 2.5 : (now - start) / 1000;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h || !canvas.isConnected) return;
    const ratio = Math.min(2, window.devicePixelRatio);
    if (
      canvas.width !== Math.round(w * ratio) ||
      canvas.height !== Math.round(h * ratio)
    ) {
      canvas.width = backdrop.width = Math.round(w * ratio);
      canvas.height = backdrop.height = Math.round(h * ratio);
      sky.scale(ratio, ratio);
      landscape(sky, w, h);
    }
    const travel = disc ? smooth(time / 1.05) : 1;
    const flatten = disc ? smooth((time - 0.42) / 1.15) : 1;
    const reveal = disc ? smooth((time - 0.43) / 0.63) : 1;
    const rise = disc ? smooth((time - 1.14) / 0.62) : 1;
    let cx = 0,
      cy = 0,
      radius = 0;
    if (disc && reveal < 1) {
      const dx = (w / 2 - disc.offsetLeft) * travel,
        dy = (h * 0.7 - disc.offsetTop) * travel;
      disc.style.translate = dx + "px " + dy + "px";
      disc.style.transform =
        "translate(-50%,-50%) rotate(-14deg) scale(" +
        (1 - 0.48 * travel) +
        ")";
      disc.style.visibility = "visible";
    } else if (disc) disc.style.visibility = "hidden";
    if (disc && flatten < 1) {
      cx = (disc.offsetLeft - w / 2) * (1 - travel);
      cy = (disc.offsetTop - h * 0.7) * (1 - travel);
      radius = (disc.offsetWidth - 10) * 0.5 * (1 - 0.48 * travel);
    }
    if (reveal < 1) ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = reveal;
    ctx.drawImage(backdrop, 0, 0);
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.scale(ratio, ratio);
    ctx.translate(w / 2, h * 0.7);
    const open = 0.38 + 0.62 * flatten;
    const width = w * (0.025 + 0.42 * open);
    const length = h * 0.31;
    const bend = (z: number) =>
      w * 0.054 * z * Math.sin(z * 5 - time * 0.68) * open;
    const line = (
      lane: number,
      from: number,
      to: number,
      color: string,
      weight: number,
    ) => {
      ctx.beginPath();
      for (let n = 0; n <= 40; n++) {
        const z = from + ((to - from) * n) / 40;
        ctx.lineTo(bend(z) + lane * z * width, z * length);
      }
      ctx.lineWidth = weight;
      ctx.strokeStyle = color;
      ctx.stroke();
    };
    for (const side of [-1, 1]) {
      // Each half-groove unfolds into the corresponding edge of the road.
      for (let i = 0; i < 5; i++) {
        const lane = side * (0.9 + i * 0.045);
        const ink = [cream, "#55e5cc", vermilion, "#3b898d", cream][i];
        const weight = i === 2 ? 3 : 1;
        if (flatten === 1) {
          line(lane, 0, 1, ink, weight);
          continue;
        }
        const r = radius * (0.52 + i * 0.1);
        ctx.beginPath();
        for (let n = 0; n <= 128; n++) {
          const z = n / 128;
          const angle = Math.PI * z;
          const x = side * r * Math.sin(angle),
            y = -r * Math.cos(angle);
          ctx.lineTo(
            cx + x * (1 - flatten) + (bend(z) + lane * z * width) * flatten,
            cy + y * (1 - flatten) + z * length * flatten,
          );
        }
        ctx.globalAlpha = 0.32 + 0.68 * smooth(time / 0.4);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1 + (weight - 1) * flatten;
        ctx.stroke();
      }
      ctx.globalAlpha = rise;
      for (let i = 0; i < 18; i++) {
        const z = ((time * 0.43 + i / 18) % 1) ** 3;
        line(side * 1.16, z, z * 1.17, vermilion, 1 + z * 4);
      }
    }
    for (let i = 0; i < 14; i++) {
      const z = ((time * 0.36 + i / 14) % 1) ** 3;
      line(0, z, z * 1.24, cream, z * 9);
    }
    // Five staff lines lift off each side of the road, carrying the notes.
    for (const side of [-1, 1]) {
      const staffY = (z: number, lane: number) =>
        -h *
        z *
        (0.28 +
          0.13 * Math.sin(z * 5 + time * 0.65 + side * 0.7) +
          lane * 0.046);
      for (let lane = -2; lane <= 2; lane++) {
        ctx.beginPath();
        for (let j = 0; j <= 80; j++) {
          const z = j / 80;
          ctx.lineTo(side * z * w * 0.56 * open, staffY(z, lane) * open);
        }
        ctx.strokeStyle = lane === 0 ? "#ff9445aa" : "#ffe2ab70";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      for (let i = 0; i < 9; i++) {
        const z = ((time * 0.145 + i / 9 + side * 0.031 + 1) % 1) ** 1.5;
        ctx.save();
        ctx.translate(
          side * z * w * 0.56 * open,
          staffY(z, (i % 5) - 2) * open,
        );
        ctx.rotate(side * (z - 0.4) * 0.7);
        const size = (0.24 + z * 1.75) * Math.min(1, w / 600) * open;
        ctx.scale(size, size);
        ctx.fillStyle = i % 3 ? cream : "#ff8838";
        note(ctx, i % 2 === 0);
        ctx.restore();
      }
    }
    ctx.restore();
    if (!reduced.matches) frame = requestAnimationFrame(draw);
  };
  const restart = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  };
  const observer = new ResizeObserver(restart);
  observer.observe(canvas);
  reduced.addEventListener("change", restart);
  return () => {
    if (disc) {
      disc.style.translate = "";
      disc.style.transform = "";
      disc.style.visibility = "";
    }
    observer.disconnect();
    cancelAnimationFrame(frame);
    reduced.removeEventListener("change", restart);
  };
}
