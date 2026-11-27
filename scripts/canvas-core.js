/**
 * GPU-lightweight, HiDPI-aware interactive Silicon & Tensor Canvas Engines
 * 1) NeuralSiliconField: Ambient PCB trace + tensor graph responding to cursor & active persona
 * 2) GemmTileVisualizer: Live 8x8 register-tile visualizer comparing Scalar, OpenMP Tiled & AVX2/AMX GEMM
 */

export class NeuralSiliconField {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.nodes = [];
    this.pulses = [];
    this.pointer = { x: -9999, y: -9999, active: false };
    this.accent = { r: 0, g: 240, b: 255 };
    this.secondary = { r: 255, g: 85, b: 51 };
    this.isLight = false;
    this.rafId = null;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.handleResize = this.handleResize.bind(this);
    this.handlePointer = this.handlePointer.bind(this);
    this.animate = this.animate.bind(this);

    this.handleResize();
    window.addEventListener("resize", this.handleResize, { passive: true });
    window.addEventListener("pointermove", this.handlePointer, { passive: true });
    window.addEventListener("pointerleave", () => {
      this.pointer.active = false;
    });

    if (!this.reducedMotion) {
      this.rafId = requestAnimationFrame(this.animate);
    } else {
      this.drawFrame(0);
    }
  }

  setAccentHex(hex) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    if (!Number.isNaN(num)) {
      this.accent = {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255
      };
    }
    if (this.reducedMotion) this.drawFrame(0);
  }

  setTheme(isLight) {
    this.isLight = isLight;
    if (this.reducedMotion) this.drawFrame(0);
  }

  handlePointer(e) {
    this.pointer.x = e.clientX;
    this.pointer.y = e.clientY;
    this.pointer.active = true;
  }

  handleResize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.max(24, Math.min(62, Math.floor((this.width * this.height) / 28000)));
    this.nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      size: idx % 5 === 0 ? 2.4 : 1.5,
      isHot: idx % 6 === 0
    }));

    this.pulses = Array.from({ length: 6 }, () => this.spawnPulse());
  }

  spawnPulse() {
    const horizontal = Math.random() > 0.45;
    const grid = 64;
    return {
      x: horizontal ? -40 : Math.round((Math.random() * this.width) / grid) * grid,
      y: horizontal ? Math.round((Math.random() * this.height) / grid) * grid : -40,
      speed: 1.6 + Math.random() * 2.2,
      horizontal,
      len: 50 + Math.random() * 70
    };
  }

  drawFrame() {
    const { ctx, width, height, accent, secondary, isLight } = this;
    ctx.clearRect(0, 0, width, height);

    const baseAlpha = isLight ? 0.16 : 0.22;

    // Orthogonal silicon data bus pulses
    for (let i = 0; i < this.pulses.length; i++) {
      const p = this.pulses[i];
      if (p.horizontal) {
        p.x += p.speed;
        if (p.x - p.len > width) this.pulses[i] = this.spawnPulse();
        const grad = ctx.createLinearGradient(p.x - p.len, p.y, p.x, p.y);
        grad.addColorStop(0, `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0)`);
        grad.addColorStop(1, `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${isLight ? 0.35 : 0.42})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x - p.len, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      } else {
        p.y += p.speed;
        if (p.y - p.len > height) this.pulses[i] = this.spawnPulse();
        const grad = ctx.createLinearGradient(p.x, p.y - p.len, p.x, p.y);
        grad.addColorStop(0, `rgba(${secondary.r}, ${secondary.g}, ${secondary.b}, 0)`);
        grad.addColorStop(1, `rgba(${secondary.r}, ${secondary.g}, ${secondary.b}, ${isLight ? 0.3 : 0.35})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - p.len);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
    }

    // Update & connect tensor nodes
    const maxDist = 148;
    for (let i = 0; i < this.nodes.length; i++) {
      const n = this.nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      if (this.pointer.active) {
        const dx = this.pointer.x - n.x;
        const dy = this.pointer.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < 190 && d > 1) {
          n.x += (dx / d) * 0.28;
          n.y += (dy / d) * 0.28;
        }
      }

      for (let j = i + 1; j < this.nodes.length; j++) {
        const m = this.nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < maxDist * maxDist) {
          const alpha = (1 - Math.sqrt(distSq) / maxDist) * baseAlpha;
          ctx.strokeStyle = isLight
            ? `rgba(47, 53, 92, ${alpha})`
            : `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = n.isHot
        ? `rgba(${secondary.r}, ${secondary.g}, ${secondary.b}, ${isLight ? 0.65 : 0.85})`
        : isLight
          ? "rgba(47, 53, 92, 0.45)"
          : `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.65)`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  animate() {
    this.drawFrame();
    this.rafId = requestAnimationFrame(this.animate);
  }
}

export class GemmTileVisualizer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.gridSize = 8;
    this.mode = "kai_amx";
    this.color = "#00f0ff";
    this.stepDelay = 22;
    this.cursor = 0;
    this.heat = new Float32Array(64);
    this.lastStep = 0;
    this.cycles = 0;

    this.resize = this.resize.bind(this);
    this.loop = this.loop.bind(this);

    this.resize();
    window.addEventListener("resize", this.resize, { passive: true });
    requestAnimationFrame(this.loop);
  }

  setMode(modeObj) {
    this.mode = modeObj.modeType;
    this.color = modeObj.color;
    this.stepDelay = modeObj.stepDelay;
    this.cursor = 0;
    this.heat.fill(0);
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(220, rect.width || 280);
    this.h = Math.max(220, rect.height || 220);
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  advance(now) {
    if (now - this.lastStep < this.stepDelay) return;
    this.lastStep = now;

    // Decay heat
    for (let i = 0; i < 64; i++) {
      this.heat[i] = Math.max(0, this.heat[i] * 0.82);
    }

    if (this.mode === "scalar") {
      // Single scalar MAC per step
      this.heat[this.cursor % 64] = 1.0;
      this.cursor = (this.cursor + 1) % 64;
    } else if (this.mode === "tiled") {
      // 4x2 cache-blocked OpenMP micro-tile
      const tileIdx = this.cursor % 8;
      const baseRow = Math.floor(tileIdx / 2) * 2;
      const baseCol = (tileIdx % 2) * 4;
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
          this.heat[(baseRow + r) * 8 + (baseCol + c)] = 1.0;
        }
      }
      this.cursor = (this.cursor + 1) % 8;
    } else {
      // Full 8-wide AVX2/AMX fused register-tile sweep (2 rows = 16 floats per cycle)
      const rowPair = (this.cursor % 4) * 2;
      for (let r = rowPair; r < rowPair + 2; r++) {
        for (let c = 0; c < 8; c++) {
          this.heat[r * 8 + c] = 1.0;
        }
      }
      this.cursor = (this.cursor + 1) % 4;
    }
    this.cycles++;
  }

  loop(now) {
    this.advance(now);
    const { ctx, w, h } = this;
    ctx.clearRect(0, 0, w, h);

    const pad = 14;
    const size = Math.min(w - pad * 2, h - pad * 2);
    const startX = (w - size) / 2;
    const startY = (h - size) / 2;
    const cell = size / 8;

    const clean = this.color.replace("#", "");
    const num = parseInt(clean, 16);
    const cr = (num >> 16) & 255;
    const cg = (num >> 8) & 255;
    const cb = num & 255;

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const idx = r * 8 + c;
        const val = this.heat[idx];
        const x = startX + c * cell + 2;
        const y = startY + r * cell + 2;
        const cw = cell - 4;

        ctx.fillStyle = val > 0.04
          ? `rgba(${cr}, ${cg}, ${cb}, ${0.14 + val * 0.78})`
          : "rgba(148, 163, 184, 0.09)";
        ctx.strokeStyle = val > 0.25
          ? `rgba(${cr}, ${cg}, ${cb}, 0.95)`
          : "rgba(148, 163, 184, 0.2)";
        ctx.lineWidth = val > 0.25 ? 1.4 : 0.8;

        ctx.beginPath();
        ctx.roundRect(x, y, cw, cw, 4);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Draw 4x4 L1 tile boundary crosshairs
    ctx.strokeStyle = "rgba(255, 85, 51, 0.35)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(startX + size / 2, startY);
    ctx.lineTo(startX + size / 2, startY + size);
    ctx.moveTo(startX, startY + size / 2);
    ctx.lineTo(startX + size, startY + size / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    requestAnimationFrame(this.loop);
  }
}
