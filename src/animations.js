import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  const isMobile = window.innerWidth < 768;

  // 1. Initialize Lenis Smooth Scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom Apple-like curve
    smoothWheel: true,
    wheelMultiplier: 1.0,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // 2. Custom Cursor (only on non-touch devices)
  if (!isMobile && !('ontouchstart' in window)) {
    initCustomCursor();
  }

  // 3. Magnetic Buttons
  if (!isMobile) {
    initMagneticButtons();
  }

  // 4. Spotlight Card Mouse Effects
  initSpotlightEffect();

  // 5. Typewriter Animation Loop
  initTypewriter();

  // 6. GSAP Reveal & ScrollTrigger Timelines
  initScrollReveals();
}

/**
 * Custom Fluid Pointer Cursor
 */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;

  const cursorInner = cursor.querySelector('.cursor-dot');
  const cursorOuter = cursor.querySelector('.cursor-outline');

  // GSAP quickSetter for high performance 60fps updates
  const setCursorOuterX = gsap.quickSetter(cursorOuter, "x", "px");
  const setCursorOuterY = gsap.quickSetter(cursorOuter, "y", "px");
  const setCursorInnerX = gsap.quickSetter(cursorInner, "x", "px");
  const setCursorInnerY = gsap.quickSetter(cursorInner, "y", "px");

  window.addEventListener('mousemove', (e) => {
    // Offset standard center coordinates
    setCursorInnerX(e.clientX);
    setCursorInnerY(e.clientY);
    
    // Outer outline follows with a subtle delay
    gsap.to(cursorOuter, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.15,
      ease: "power2.out"
    });
  });

  // Expand and add custom content on hovering interactable items
  const clickables = document.querySelectorAll('a, button, [role="button"], .hover-interact, .github-repo-card, .project-card, .skill-card');
  clickables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorOuter.classList.add('cursor-active');
      cursorInner.classList.add('cursor-active');
      
      if (el.classList.contains('project-card') || el.classList.contains('github-repo-card')) {
        cursorOuter.classList.add('cursor-view');
        cursorOuter.setAttribute('data-label', 'VIEW');
      }
    });
    
    el.addEventListener('mouseleave', () => {
      cursorOuter.classList.remove('cursor-active', 'cursor-view');
      cursorInner.classList.remove('cursor-active');
      cursorOuter.removeAttribute('data-label');
    });
  });

  // Custom hover state on body clicking
  document.addEventListener('mousedown', () => {
    cursorOuter.style.transform = 'translate(-50%, -50%) scale(0.7)';
  });
  document.addEventListener('mouseup', () => {
    cursorOuter.style.transform = 'translate(-50%, -50%) scale(1)';
  });
}

/**
 * Magnetic Attraction Physics Buttons
 */
function initMagneticButtons() {
  const magnetics = document.querySelectorAll('.magnetic-btn');
  
  magnetics.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const bound = btn.getBoundingClientRect();
      // Calculate mouse displacement relative to button center
      const x = (e.clientX - bound.left - bound.width / 2) * 0.35;
      const y = (e.clientY - bound.top - bound.height / 2) * 0.35;
      
      gsap.to(btn, {
        x: x,
        y: y,
        duration: 0.3,
        ease: "power2.out"
      });
      
      const text = btn.querySelector('.btn-text');
      if (text) {
        gsap.to(text, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    });
    
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)"
      });
      
      const text = btn.querySelector('.btn-text');
      if (text) {
        gsap.to(text, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.3)"
        });
      }
    });
  });
}

/**
 * Mouse spotlight reflection coordinates calculation
 */
function initSpotlightEffect() {
  const cards = document.querySelectorAll('.spotlight-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/**
 * Advanced Typewriter animation loop
 */
function initTypewriter() {
  const target = document.getElementById('typed-text');
  if (!target) return;

  const roles = [
    "Java Full Stack Developer",
    "Software Engineer",
    "Automotive Software Engineer",
    "Android Automotive Developer",
    "Backend Developer",
    "Problem Solver",
    "Tech Enthusiast"
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIdx];
    
    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50; // Quicker deletions
    } else {
      target.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 120; // Natural keystroke speed
    }

    if (!isDeleting && charIdx === currentRole.length) {
      // Pause at full word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      // Brief pause before next word
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  // Kickstart typewriter
  setTimeout(type, 1000);
}

/**
 * Scroll triggered reveals
 */
function initScrollReveals() {
  // --- A. INTRO LOADING AND HERO TRANSITIONS ---
  const introTL = gsap.timeline();
  
  introTL.to('.loader-percentage', {
    textContent: 100,
    duration: 1.5,
    ease: "power1.inOut",
    snap: { textContent: 1 },
    onUpdate: function() {
      const p = document.querySelector('.loader-percentage');
      if (p) p.textContent += "%";
    }
  })
  .to('.preloader', {
    yPercent: -100,
    duration: 0.8,
    ease: "power4.inOut"
  })
  .from('.navbar', {
    y: -50,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out"
  }, "-=0.2")
  .from('.hero-badge', {
    y: 20,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out"
  }, "-=0.3")
  .from('.hero-headline span', {
    y: 60,
    opacity: 0,
    stagger: 0.1,
    duration: 0.6,
    ease: "power3.out"
  }, "-=0.3")
  .from('.hero-sub', {
    y: 20,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out"
  }, "-=0.2")
  .from('.hero-actions .btn, .hero-socials a', {
    y: 20,
    opacity: 0,
    stagger: 0.08,
    duration: 0.5,
    ease: "power2.out"
  }, "-=0.3")
  .from('.hero-avatar-wrapper, .floating-tech-tag', {
    scale: 0.8,
    opacity: 0,
    stagger: 0.05,
    duration: 0.8,
    ease: "back.out(1.7)"
  }, "-=0.4");

  // Floating technology tags subtle animation drift
  const tags = document.querySelectorAll('.floating-tech-tag');
  tags.forEach((tag, idx) => {
    const directionX = idx % 2 === 0 ? 15 : -15;
    const directionY = idx % 3 === 0 ? -20 : 20;
    
    gsap.to(tag, {
      x: `+=${directionX}`,
      y: `+=${directionY}`,
      duration: 3 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  });

  // --- B. SCROLL REVEALS FOR CARDS & TIMELINE ---
  
  // Section Headers Reveal
  const headers = document.querySelectorAll('.section-header');
  headers.forEach(header => {
    gsap.from(header, {
      scrollTrigger: {
        trigger: header,
        start: "top 85%",
        toggleActions: "play none none none"
      },
      y: 40,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out"
    });
  });

  // Glowing timeline connector line illumination
  const timelineMilestones = document.querySelectorAll('.timeline-item');
  timelineMilestones.forEach((item, idx) => {
    const card = item.querySelector('.timeline-card');
    const dot = item.querySelector('.timeline-dot');
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    tl.from(dot, {
      scale: 0,
      opacity: 0,
      duration: 0.4,
      ease: "back.out(2)"
    })
    .from(card, {
      x: idx % 2 === 0 ? -50 : 50,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out"
    }, "-=0.2");
  });

  // Glowing Skill Matrices Percentage animation
  const skillCards = document.querySelectorAll('.skill-card');
  skillCards.forEach(card => {
    const bars = card.querySelectorAll('.skill-progress-bar');
    
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 88%",
        toggleActions: "play none none none"
      },
      y: 35,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      onStart: () => {
        // Trigger width percentage fill inside the bars
        bars.forEach(bar => {
          const targetW = bar.getAttribute('data-percent');
          gsap.to(bar, {
            width: targetW,
            duration: 1.2,
            ease: "power3.out"
          });
        });
      }
    });
  });

  // Automotive Special Section spotlight showcase cards stagger
  gsap.from('.auto-metric-card', {
    scrollTrigger: {
      trigger: '#automotive-section',
      start: "top 75%",
      toggleActions: "play none none none"
    },
    y: 50,
    opacity: 0,
    stagger: 0.1,
    duration: 0.7,
    ease: "power2.out"
  });

  // Projects Grid Stagger
  gsap.from('.project-card', {
    scrollTrigger: {
      trigger: '#projects-grid',
      start: "top 80%",
      toggleActions: "play none none none"
    },
    y: 60,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: "power3.out"
  });

  // Achievements Showcase
  gsap.from('.achievement-item', {
    scrollTrigger: {
      trigger: '#achievements-container',
      start: "top 85%",
      toggleActions: "play none none none"
    },
    x: -30,
    opacity: 0,
    stagger: 0.1,
    duration: 0.6,
    ease: "power2.out"
  });
}
