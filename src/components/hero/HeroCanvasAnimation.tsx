'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';

// ===== TYPES =====
interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  isGlass: boolean;
  rotation: number;
  rotationSpeed: number;
  life: number;
  maxLife: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  life: number;
  maxLife: number;
}

// ===== EASING FUNCTIONS =====
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// ===== CUP DRAWING =====
function drawGlassCup(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  tilt: number,
  lidLift: number,
  deform: number,
  dissolve: number,
  scrollProgress: number,
  time: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  const cupW = w * (1 - dissolve * 0.3);
  const cupH = h * (1 - dissolve * 0.2);

  // Cup body — glass effect
  const bodyAlpha = Math.max(0, 0.15 - dissolve * 0.15);
  const deformWave = Math.sin(time * 2) * deform * 8;

  // Main glass body
  ctx.beginPath();
  const topW = cupW * 0.45;
  const botW = cupW * 0.35;
  const bodyH = cupH * 0.6;

  ctx.moveTo(-topW + deformWave, -bodyH / 2);
  ctx.bezierCurveTo(
    -topW - 5 + deformWave * 0.5, bodyH * 0.1,
    -botW - 3, bodyH / 2,
    -botW, bodyH / 2
  );
  ctx.lineTo(botW, bodyH / 2);
  ctx.bezierCurveTo(
    botW + 3, bodyH * 0.1,
    topW + 5 - deformWave * 0.5, -bodyH / 2,
    topW - deformWave, -bodyH / 2
  );
  ctx.closePath();

  // Glass fill with refraction gradient
  const glassGrad = ctx.createLinearGradient(-topW, -bodyH / 2, topW, bodyH / 2);
  glassGrad.addColorStop(0, `rgba(255, 255, 255, ${bodyAlpha * 1.5})`);
  glassGrad.addColorStop(0.3, `rgba(200, 230, 255, ${bodyAlpha * 0.8})`);
  glassGrad.addColorStop(0.5, `rgba(255, 255, 255, ${bodyAlpha * 0.3})`);
  glassGrad.addColorStop(0.7, `rgba(180, 220, 255, ${bodyAlpha * 0.8})`);
  glassGrad.addColorStop(1, `rgba(255, 255, 255, ${bodyAlpha * 1.2})`);
  ctx.fillStyle = glassGrad;
  ctx.fill();

  // Glass edge highlight
  ctx.strokeStyle = `rgba(255, 255, 255, ${bodyAlpha * 2})`;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Inner refraction line
  ctx.beginPath();
  ctx.moveTo(-topW * 0.6 + deformWave * 0.3, -bodyH / 2 + 8);
  ctx.bezierCurveTo(
    -topW * 0.5, 0,
    -botW * 0.4, bodyH / 2 - 10,
    -botW * 0.5, bodyH / 2 - 5
  );
  ctx.strokeStyle = `rgba(255, 255, 255, ${bodyAlpha * 0.8})`;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Coffee liquid inside
  if (dissolve < 0.7) {
    const coffeeLevel = bodyH * 0.35 * (1 - dissolve * 0.5);
    const coffeeY = bodyH / 2 - coffeeLevel;
    const coffeeW = lerp(botW, topW, (bodyH / 2 - coffeeY) / bodyH) * 0.85;

    ctx.beginPath();
    ctx.ellipse(0, coffeeY, coffeeW, 6 + Math.sin(time * 3) * 2, 0, 0, Math.PI * 2);
    const coffeeGrad = ctx.createRadialGradient(0, coffeeY, 0, 0, coffeeY, coffeeW);
    coffeeGrad.addColorStop(0, `rgba(139, 90, 43, ${0.6 - dissolve * 0.4})`);
    coffeeGrad.addColorStop(0.6, `rgba(101, 67, 33, ${0.5 - dissolve * 0.3})`);
    coffeeGrad.addColorStop(1, `rgba(80, 50, 20, ${0.3 - dissolve * 0.2})`);
    ctx.fillStyle = coffeeGrad;
    ctx.fill();

    // Coffee body below surface
    ctx.beginPath();
    ctx.moveTo(-coffeeW, coffeeY);
    const coffeeBotW = botW * 0.85;
    ctx.bezierCurveTo(-coffeeW, bodyH / 2 - 5, -coffeeBotW, bodyH / 2, -coffeeBotW, bodyH / 2);
    ctx.lineTo(coffeeBotW, bodyH / 2);
    ctx.bezierCurveTo(coffeeBotW, bodyH / 2, coffeeW, bodyH / 2 - 5, coffeeW, coffeeY);
    ctx.closePath();
    const coffeeFillGrad = ctx.createLinearGradient(0, coffeeY, 0, bodyH / 2);
    coffeeFillGrad.addColorStop(0, `rgba(110, 70, 30, ${0.4 - dissolve * 0.3})`);
    coffeeFillGrad.addColorStop(1, `rgba(70, 40, 15, ${0.5 - dissolve * 0.3})`);
    ctx.fillStyle = coffeeFillGrad;
    ctx.fill();
  }

  // Lid
  if (lidLift < 0.95) {
    ctx.save();
    ctx.translate(0, -bodyH / 2 - lidLift * 40);
    ctx.rotate(-lidLift * 0.15);

    // Lid body
    const lidAlpha = Math.max(0, 0.2 - dissolve * 0.2);
    ctx.beginPath();
    ctx.ellipse(0, 0, topW * 1.05, 8, 0, 0, Math.PI * 2);
    const lidGrad = ctx.createLinearGradient(-topW, 0, topW, 0);
    lidGrad.addColorStop(0, `rgba(255, 255, 255, ${lidAlpha * 0.5})`);
    lidGrad.addColorStop(0.5, `rgba(255, 255, 255, ${lidAlpha})`);
    lidGrad.addColorStop(1, `rgba(255, 255, 255, ${lidAlpha * 0.5})`);
    ctx.fillStyle = lidGrad;
    ctx.fill();
    ctx.strokeStyle = `rgba(255, 255, 255, ${lidAlpha * 1.5})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Lid dome
    ctx.beginPath();
    ctx.moveTo(-topW * 0.3, -2);
    ctx.bezierCurveTo(-topW * 0.3, -18, topW * 0.3, -18, topW * 0.3, -2);
    ctx.strokeStyle = `rgba(255, 255, 255, ${lidAlpha})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.restore();
  }

  // Specular highlights
  const specAlpha = Math.max(0, 0.3 - dissolve * 0.3);

  // Main specular
  ctx.beginPath();
  const specGrad = ctx.createLinearGradient(
    -topW * 0.3, -bodyH / 2,
    -topW * 0.1, bodyH / 4
  );
  specGrad.addColorStop(0, `rgba(255, 255, 255, ${specAlpha * 0.8})`);
  specGrad.addColorStop(0.5, `rgba(255, 255, 255, ${specAlpha * 0.2})`);
  specGrad.addColorStop(1, `rgba(255, 255, 255, 0)`);
  ctx.moveTo(-topW * 0.35 + deformWave * 0.2, -bodyH / 2 + 10);
  ctx.bezierCurveTo(
    -topW * 0.2, -bodyH / 4,
    -topW * 0.15, bodyH / 4,
    -botW * 0.25, bodyH / 2 - 10
  );
  ctx.bezierCurveTo(
    -botW * 0.35, bodyH / 4,
    -topW * 0.3, -bodyH / 4,
    -topW * 0.45 + deformWave * 0.2, -bodyH / 2 + 10
  );
  ctx.fillStyle = specGrad;
  ctx.fill();

  // HDR bloom effect
  if (scrollProgress > 0.1) {
    const bloomAlpha = Math.min(0.15, scrollProgress * 0.1) * (1 - dissolve);
    ctx.shadowBlur = 40;
    ctx.shadowColor = `rgba(79, 156, 143, ${bloomAlpha})`;
    ctx.beginPath();
    ctx.arc(0, 0, cupW * 0.1, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(79, 156, 143, ${bloomAlpha * 0.5})`;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  ctx.restore();
}

// ===== SPLASH DRAWING =====
function drawSplash(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  progress: number,
  time: number,
  droplets: Droplet[]
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Main splash arc
  const splashHeight = progress * 120;
  const splashWidth = progress * 80;

  // Coffee splash stream
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.bezierCurveTo(
    -splashWidth * 0.5, -splashHeight * 0.3,
    -splashWidth * 0.8, -splashHeight * 0.8,
    -splashWidth * 0.3 + Math.sin(time * 4) * 10, -splashHeight
  );
  ctx.bezierCurveTo(
    splashWidth * 0.2, -splashHeight * 1.1,
    splashWidth * 0.8, -splashHeight * 0.6,
    splashWidth * 0.4, -splashHeight * 0.4
  );
  ctx.bezierCurveTo(
    splashWidth * 0.6, -splashHeight * 0.2,
    10, -5,
    10, 0
  );
  ctx.closePath();

  const splashGrad = ctx.createLinearGradient(0, 0, 0, -splashHeight);
  splashGrad.addColorStop(0, `rgba(139, 90, 43, ${0.5 * progress})`);
  splashGrad.addColorStop(0.4, `rgba(180, 120, 60, ${0.4 * progress})`);
  splashGrad.addColorStop(0.7, `rgba(200, 150, 80, ${0.3 * progress})`);
  splashGrad.addColorStop(1, `rgba(212, 165, 116, ${0.15 * progress})`);
  ctx.fillStyle = splashGrad;
  ctx.fill();

  // Draw droplets
  droplets.forEach(d => {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.rotate(d.rotation);

    const lifeRatio = d.life / d.maxLife;

    if (d.isGlass) {
      // Glass fragment droplet
      ctx.beginPath();
      const size = d.radius;
      ctx.moveTo(-size, -size * 0.5);
      ctx.lineTo(size * 0.3, -size);
      ctx.lineTo(size, size * 0.3);
      ctx.lineTo(-size * 0.2, size);
      ctx.closePath();

      const fragGrad = ctx.createLinearGradient(-size, -size, size, size);
      fragGrad.addColorStop(0, `rgba(200, 230, 255, ${0.4 * lifeRatio * d.opacity})`);
      fragGrad.addColorStop(0.5, `rgba(255, 255, 255, ${0.2 * lifeRatio * d.opacity})`);
      fragGrad.addColorStop(1, `rgba(180, 220, 255, ${0.3 * lifeRatio * d.opacity})`);
      ctx.fillStyle = fragGrad;
      ctx.fill();
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.5 * lifeRatio * d.opacity})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    } else {
      // Coffee droplet
      ctx.beginPath();
      ctx.arc(0, 0, d.radius, 0, Math.PI * 2);
      const dropGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, d.radius);
      dropGrad.addColorStop(0, `rgba(180, 120, 60, ${0.6 * lifeRatio * d.opacity})`);
      dropGrad.addColorStop(0.7, `rgba(139, 90, 43, ${0.4 * lifeRatio * d.opacity})`);
      dropGrad.addColorStop(1, `rgba(100, 60, 25, ${0.2 * lifeRatio * d.opacity})`);
      ctx.fillStyle = dropGrad;
      ctx.fill();

      // Specular on droplet
      ctx.beginPath();
      ctx.arc(-d.radius * 0.3, -d.radius * 0.3, d.radius * 0.25, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${0.4 * lifeRatio * d.opacity})`;
      ctx.fill();
    }

    ctx.restore();
  });

  ctx.restore();
}

// ===== DUST PARTICLES =====
function drawDustParticles(
  ctx: CanvasRenderingContext2D,
  particles: Particle[],
  time: number
) {
  particles.forEach(p => {
    const lifeRatio = p.life / p.maxLife;
    const alpha = p.opacity * lifeRatio * (0.5 + Math.sin(time * 2 + p.x * 0.01) * 0.3);

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

    // HDR bloom glow
    ctx.shadowBlur = 15;
    ctx.shadowColor = `rgba(255, 255, 255, ${alpha * 0.5})`;
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.fill();
    ctx.shadowBlur = 0;
  });
}

// ===== BACKGROUND RIBBONS =====
function drawBackgroundRibbons(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  scrollProgress: number,
  time: number
) {
  const ribbons = [
    { y: h * 0.2, color: [79, 156, 143], amplitude: 60, frequency: 0.003, speed: 0.5, alpha: 0.04 },
    { y: h * 0.5, color: [212, 165, 116], amplitude: 80, frequency: 0.002, speed: 0.3, alpha: 0.03 },
    { y: h * 0.7, color: [103, 232, 249], amplitude: 50, frequency: 0.004, speed: 0.7, alpha: 0.025 },
    { y: h * 0.35, color: [150, 100, 200], amplitude: 70, frequency: 0.0025, speed: 0.4, alpha: 0.02 },
  ];

  ribbons.forEach(ribbon => {
    ctx.beginPath();
    const scrollOffset = scrollProgress * 100;

    for (let x = -50; x <= w + 50; x += 2) {
      const y = ribbon.y
        + Math.sin((x + scrollOffset) * ribbon.frequency + time * ribbon.speed) * ribbon.amplitude
        + Math.sin((x + scrollOffset) * ribbon.frequency * 2.3 + time * ribbon.speed * 1.5) * ribbon.amplitude * 0.3;

      if (x === -50) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    // Create thick ribbon
    for (let x = w + 50; x >= -50; x -= 2) {
      const y = ribbon.y + 120
        + Math.sin((x + scrollOffset) * ribbon.frequency + time * ribbon.speed + 1) * ribbon.amplitude * 0.8
        + Math.sin((x + scrollOffset) * ribbon.frequency * 2.3 + time * ribbon.speed * 1.5 + 1) * ribbon.amplitude * 0.2;

      ctx.lineTo(x, y);
    }

    ctx.closePath();

    const grad = ctx.createLinearGradient(0, ribbon.y - ribbon.amplitude, 0, ribbon.y + 120 + ribbon.amplitude);
    const [r, g, b] = ribbon.color;
    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
    grad.addColorStop(0.3, `rgba(${r}, ${g}, ${b}, ${ribbon.alpha})`);
    grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${ribbon.alpha * 1.5})`);
    grad.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, ${ribbon.alpha})`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    ctx.fillStyle = grad;
    ctx.fill();
  });
}

// ===== MAIN COMPONENT =====
export default function HeroCanvasAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dropletsRef = useRef<Droplet[]>([]);
  const dustParticlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);
  const timeRef = useRef(0);
  const lastTimeRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 30,
    restDelta: 0.001,
  });

  // Initialize dust particles
  const initDustParticles = useCallback((w: number, h: number) => {
    const particles: Particle[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.2 - 0.1,
        radius: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        life: Math.random() * 1000,
        maxLife: 1000 + Math.random() * 2000,
      });
    }
    dustParticlesRef.current = particles;
  }, []);

  // Spawn splash droplets
  const spawnDroplets = useCallback((cx: number, cy: number, progress: number) => {
    if (progress < 0.5 || Math.random() > 0.15) return;

    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 3;
    const isGlass = Math.random() > 0.6;

    dropletsRef.current.push({
      x: cx + (Math.random() - 0.5) * 30,
      y: cy - progress * 80 - Math.random() * 40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      radius: isGlass ? 3 + Math.random() * 5 : 2 + Math.random() * 4,
      opacity: 0.8 + Math.random() * 0.2,
      isGlass,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.1,
      life: 60 + Math.random() * 60,
      maxLife: 60 + Math.random() * 60,
    });

    // Cap droplets
    if (dropletsRef.current.length > 80) {
      dropletsRef.current = dropletsRef.current.slice(-60);
    }
  }, []);

  // Update particles
  const updateParticles = useCallback((w: number, h: number) => {
    // Update dust
    dustParticlesRef.current.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.life--;

      if (p.life <= 0 || p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20) {
        p.x = Math.random() * w;
        p.y = h + 10;
        p.life = p.maxLife;
      }
    });

    // Update droplets
    dropletsRef.current = dropletsRef.current.filter(d => {
      d.x += d.vx;
      d.y += d.vy;
      d.vy += 0.05; // gravity
      d.rotation += d.rotationSpeed;
      d.life--;
      return d.life > 0;
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      initDustParticles(rect.width, rect.height);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const render = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const delta = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;
      timeRef.current += delta;

      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const time = timeRef.current;
      const progress = smoothProgress.get();

      ctx.clearRect(0, 0, w, h);

      // Draw background ribbons
      drawBackgroundRibbons(ctx, w, h, progress, time);

      // Cup dimensions & position
      const cupW = Math.min(200, w * 0.25);
      const cupH = cupW * 1.4;
      const cx = w / 2;
      const cy = h / 2 + 20;

      // Scroll phase calculations
      const phase1 = easeInOutCubic(Math.min(1, progress * 3)); // 0-33%: tilt
      const phase2 = easeInOutCubic(Math.max(0, Math.min(1, (progress - 0.25) * 4))); // 25-50%: lid + deform
      const phase3 = easeInOutCubic(Math.max(0, Math.min(1, (progress - 0.5) * 3.33))); // 50-80%: splash
      const phase4 = easeInOutCubic(Math.max(0, Math.min(1, (progress - 0.7) * 3.33))); // 70-100%: dissolve

      const tilt = phase1 * 0.15;
      const lidLift = phase2;
      const deform = phase2 * 0.5 + phase3 * 0.5;
      const dissolve = phase4;
      const splashProgress = phase3;

      // Draw cup
      drawGlassCup(ctx, cx, cy, cupW, cupH, tilt, lidLift, deform, dissolve, progress, time);

      // Draw splash
      if (splashProgress > 0) {
        const splashX = cx + tilt * 80;
        const splashY = cy - cupH * 0.2;
        drawSplash(ctx, splashX, splashY, splashProgress, time, dropletsRef.current);
        spawnDroplets(splashX, splashY, splashProgress);
      }

      // Draw dust particles
      drawDustParticles(ctx, dustParticlesRef.current, time);

      // Update all particles
      updateParticles(w, h);

      animationRef.current = requestAnimationFrame(render);
    };

    animationRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationRef.current);
    };
  }, [smoothProgress, initDustParticles, spawnDroplets, updateParticles]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ mixBlendMode: 'screen' }}
      />
    </div>
  );
}
