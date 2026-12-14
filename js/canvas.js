// Architectural blueprint & subtle Islamic-geometric lattice kinetic canvas

export function initBlueprintCanvas(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;
  let pointer = { x: -9999, y: -9999, active: false };
  let nodes = [];

  const NODE_COUNT = 42;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (nodes.length === 0) {
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.6 + 0.9,
          accent: i % 5 === 0 ? 'gold' : i % 7 === 0 ? 'emerald' : 'slate'
        });
      }
    }
  }

  function onMove(e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }

  function onLeave() {
    pointer.active = false;
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.dataset.theme === 'light';
    const gridColor = isLight ? 'rgba(18, 21, 29, 0.045)' : 'rgba(255, 255, 255, 0.032)';
    const goldColor = isLight ? 'rgba(182, 125, 20, 0.42)' : 'rgba(229, 169, 60, 0.48)';
    const emeraldColor = isLight ? 'rgba(5, 150, 105, 0.36)' : 'rgba(16, 185, 129, 0.44)';
    const slateColor = isLight ? 'rgba(18, 21, 29, 0.22)' : 'rgba(148, 163, 184, 0.28)';

    // Subtle architectural grid
    const step = 72;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Cursor geometric compass glow
    if (pointer.active) {
      const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
      grad.addColorStop(0, isLight ? 'rgba(182, 125, 20, 0.09)' : 'rgba(229, 169, 60, 0.085)');
      grad.addColorStop(0.5, isLight ? 'rgba(56, 189, 248, 0.04)' : 'rgba(56, 189, 248, 0.035)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    // Move & connect constellation nodes
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      if (pointer.active) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 170 && dist > 1) {
          n.x += (dx / dist) * 0.22;
          n.y += (dy / dist) * 0.22;
        }
      }

      // Edges
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * (isLight ? 0.14 : 0.18);
          ctx.strokeStyle = n.accent === 'gold' || m.accent === 'gold'
            ? `rgba(229, 169, 60, ${alpha})`
            : `rgba(148, 163, 184, ${alpha * 0.8})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      // Node dot
      ctx.fillStyle = n.accent === 'gold' ? goldColor : n.accent === 'emerald' ? emeraldColor : slateColor;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerleave', onLeave, { passive: true });

  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      rafId = requestAnimationFrame(draw);
    }
  };
  document.addEventListener('visibilitychange', onVisibility);

  rafId = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerleave', onLeave);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
