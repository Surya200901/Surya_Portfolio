/**
 * Canvas Particle Engine
 * A highly interactive, performance-optimized network particle system.
 */
export class ParticleEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      console.warn(`Canvas with ID "${canvasId}" not found.`);
      return;
    }
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.burstParticles = [];
    
    // Settings
    this.maxParticles = 80;
    this.connectionDistance = 120;
    this.mouseRadius = 150;
    this.repelForce = 0.8;
    this.friction = 0.95;
    
    this.mouse = {
      x: null,
      y: null,
      targetX: null,
      targetY: null,
      active: false
    };

    this.init();
  }

  init() {
    this.resize();
    this.createParticles();
    this.bindEvents();
    this.animate();
  }

  resize() {
    // Account for High DPI (Retina) screens
    this.pixelRatio = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    
    this.canvas.width = this.width * this.pixelRatio;
    this.canvas.height = this.height * this.pixelRatio;
    this.ctx.scale(this.pixelRatio, this.pixelRatio);
    
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    // Dynamic particle counts based on screen size
    if (this.width < 768) {
      this.maxParticles = 35;
      this.connectionDistance = 90;
    } else {
      this.maxParticles = 85;
      this.connectionDistance = 130;
    }
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push(this.createNewParticle());
    }
  }

  createNewParticle() {
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      baseRadius: Math.random() * 1.5 + 1.2,
      radius: Math.random() * 1.5 + 1.2,
      color: `hsla(${240 + Math.random() * 40}, 80%, 70%, ${0.15 + Math.random() * 0.25})`,
      glowColor: `rgba(139, 92, 246, ${0.4 + Math.random() * 0.4})`, // Violet glow
      alpha: 0.15 + Math.random() * 0.35,
      originalVx: (Math.random() - 0.5) * 0.4,
      originalVy: (Math.random() - 0.5) * 0.4
    };
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.createParticles();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.targetX = e.clientX;
      this.mouse.targetY = e.clientY;
      this.mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.active = false;
      this.mouse.targetX = null;
      this.mouse.targetY = null;
    });

    window.addEventListener('click', (e) => {
      this.createBurst(e.clientX, e.clientY);
    });
  }

  createBurst(x, y) {
    const burstCount = 15;
    for (let i = 0; i < burstCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3 + 1.5;
      this.burstParticles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 2 + 1,
        color: `hsla(${260 + Math.random() * 40}, 90%, 65%, 1)`, // Premium violet / purple hue
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    // Smooth mouse coordinates tracking (easing)
    if (this.mouse.active && this.mouse.targetX !== null) {
      if (this.mouse.x === null) {
        this.mouse.x = this.mouse.targetX;
        this.mouse.y = this.mouse.targetY;
      } else {
        this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.15;
        this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.15;
      }
    } else {
      this.mouse.x = null;
      this.mouse.y = null;
    }

    // Update and draw normal particles
    this.particles.forEach((p, idx) => {
      // 1. Mouse interaction (Repulsion physics)
      if (this.mouse.x !== null) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.mouseRadius) {
          const force = (this.mouseRadius - distance) / this.mouseRadius;
          const angle = Math.atan2(dy, dx);
          
          // Apply repulsion force
          const pushX = Math.cos(angle) * force * this.repelForce;
          const pushY = Math.sin(angle) * force * this.repelForce;
          
          p.vx += pushX;
          p.vy += pushY;
          
          // Temporarily swell the nodes near mouse
          p.radius = p.baseRadius + force * 1.5;
        } else {
          p.radius += (p.baseRadius - p.radius) * 0.1;
        }
      } else {
        p.radius += (p.baseRadius - p.radius) * 0.1;
      }

      // Apply friction/drag to slow down from repulsion
      p.vx *= this.friction;
      p.vy *= this.friction;

      // Add gentle baseline drift
      p.vx += p.originalVx * 0.05;
      p.vy += p.originalVy * 0.05;

      // Move particle
      p.x += p.vx;
      p.y += p.vy;

      // Screen boundary check (wrap around with damping reset)
      if (p.x < 0) { p.x = this.width; p.vx = p.originalVx; }
      else if (p.x > this.width) { p.x = 0; p.vx = p.originalVx; }
      
      if (p.y < 0) { p.y = this.height; p.vy = p.originalVy; }
      else if (p.y > this.height) { p.y = 0; p.vy = p.originalVy; }

      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      
      // Draw dynamic mouse glow glow on hover
      if (this.mouse.x !== null) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          this.ctx.shadowColor = p.glowColor;
          this.ctx.shadowBlur = 8;
        }
      }
      
      this.ctx.fill();
      this.ctx.shadowBlur = 0; // Reset shadow

      // 2. Draw connections (lines) between particles
      for (let j = idx + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.connectionDistance) {
          // Opacity decreases as distance increases
          let alpha = (1 - (distance / this.connectionDistance)) * 0.12;
          
          // Boost connection opacity near mouse for focus
          if (this.mouse.x !== null) {
            const mDx1 = p.x - this.mouse.x;
            const mDy1 = p.y - this.mouse.y;
            const mDist1 = Math.sqrt(mDx1 * mDx1 + mDy1 * mDy1);

            const mDx2 = p2.x - this.mouse.x;
            const mDy2 = p2.y - this.mouse.y;
            const mDist2 = Math.sqrt(mDx2 * mDx2 + mDy2 * mDy2);

            if (mDist1 < this.mouseRadius && mDist2 < this.mouseRadius) {
              const boost = (1 - (mDist1 + mDist2) / (this.mouseRadius * 2)) * 0.25;
              alpha += boost;
            }
          }

          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`; // Sleek custom violet line
          this.ctx.lineWidth = alpha * 3.5;
          this.ctx.stroke();
        }
      }
    });

    // Update and draw burst particles
    for (let i = this.burstParticles.length - 1; i >= 0; i--) {
      const bp = this.burstParticles[i];
      bp.x += bp.vx;
      bp.y += bp.vy;
      bp.alpha -= bp.decay;

      if (bp.alpha <= 0) {
        this.burstParticles.splice(i, 1);
        continue;
      }

      this.ctx.beginPath();
      this.ctx.arc(bp.x, bp.y, bp.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = bp.color.replace('1)', `${bp.alpha})`);
      this.ctx.fill();
    }

    requestAnimationFrame(() => this.animate());
  }
}
