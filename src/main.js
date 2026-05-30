import './style.css';
import { ParticleEngine } from './particles.js';
import { initAnimations } from './animations.js';
import { initGitHubStats } from './github.js';

// Import local premium visual illustrations compiled by Vite
import profileImg from './assets/profile.png';
import project1Img from './assets/project1.png';
import project2Img from './assets/project2.png';
import project3Img from './assets/project3.png';
import project4Img from './assets/project4.png';

// Project Database for dynamic detailed modal injection
const PROJECTS_DB = [
  {
    title: "Student Result Management System",
    tags: ["Java", "JSP / Servlets", "MySQL", "Tomcat", "Eclipse"],
    problem: "Educational academies struggle with record fragmentation, manual calculations, and delayed grade ledger generations. Clerical calculations are prone to errors and lack secure administrative access control.",
    solution: "Developed a web-based application using Java, JSP, Servlets, MySQL, Eclipse, and Tomcat. It features secure record operations, dynamic computation engines, and a public lookup system.",
    features: [
      "Student Record Management",
      "CRUD Operations",
      "Result Generation",
      "Percentage Calculation",
      "CGPA Calculation",
      "Pass/Fail Analysis"
    ]
  },
  {
    title: "Job Listing Application",
    tags: ["Java", "Spring Boot", "MySQL", "VS Code", "Jira"],
    problem: "Recruiters require a unified platform to manage high-volume corporate recruitment queues, post new listings, filter applicant requirements, and update hiring statuses instantly.",
    solution: "Developed a job portal application for managing job listings and postings. Features indexed search operations and complete administrative workflows for managing listings.",
    features: [
      "Add Jobs",
      "Edit Jobs",
      "Delete Jobs",
      "Search Jobs",
      "View Job Listings"
    ]
  },
  {
    title: "Smart Grocery List",
    tags: ["JavaScript", "React", "Tailwind CSS", "HTML5", "CSS3"],
    problem: "Disorganized shopping lists cause forgotten items, budget leaks, and wasted time. Users require a lightweight, reactive tool to compile and categorize groceries efficiently.",
    solution: "Developed an application that helps users organize and manage grocery shopping efficiently using client-side caching and dynamic tracking grids.",
    features: [
      "Grocery Tracking",
      "List Management",
      "Smart Organization"
    ]
  },
  {
    title: "Expense Tracker",
    tags: ["JavaScript", "HTML5 / CSS3", "Local Storage", "ChartJS"],
    problem: "Monitoring daily spending is exhausting. Users struggle to identify leaks, categorize transactions, and visualize monthly budgets without complex spreadsheets.",
    solution: "Built an application for tracking daily expenses and managing personal finances with real-time analytics graphs.",
    features: [
      "Expense Recording",
      "Expense Categorization",
      "Financial Reports",
      "Budget Tracking"
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // 1. Kickstart High-performance Canvas Particles
  new ParticleEngine('particles-canvas');

  // Set image sources dynamically from Vite-bundled imports
  const avatar = document.getElementById('avatar-image');
  if (avatar) avatar.src = profileImg;

  const proj1 = document.getElementById('project-img-1');
  if (proj1) proj1.src = project1Img;

  const proj2 = document.getElementById('project-img-2');
  if (proj2) proj2.src = project2Img;

  const proj3 = document.getElementById('project-img-3');
  if (proj3) proj3.src = project3Img;

  const proj4 = document.getElementById('project-img-4');
  if (proj4) proj4.src = project4Img;

  // 2. Initialize GSAP Timeline transitions & Lenis scrolling
  initAnimations();

  // 3. Dynamic GitHub API fetching
  initGitHubStats();

  // 4. Binds dynamic interactive project modals
  initProjectModals();

  // 5. Connect Active Navigation highlights & Scroll progress
  initNavSettings();

  // 6. Set up Floating contact form validation
  initContactForm();

  // 7. Mock Resume download cards
  initResumeDownload();

  // 8. Boot Lucide Icons globally to guarantee rendering
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/**
 * Interactive Modal controllers for detailed case studies
 */
function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-trigger');
  const projectCards = document.querySelectorAll('.project-card');

  const mImg = document.getElementById('modal-project-img');
  const mTitle = document.getElementById('modal-project-title');
  const mTags = document.getElementById('modal-project-tags');
  const mProblem = document.getElementById('modal-project-problem');
  const mSolution = document.getElementById('modal-project-solution');
  const mFeatures = document.getElementById('modal-project-features');

  if (!modal || !closeBtn) return;

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const idx = parseInt(card.getAttribute('data-project'));
      if (isNaN(idx) || !PROJECTS_DB[idx]) return;

      const data = PROJECTS_DB[idx];
      const sourceImg = card.querySelector('.project-img');

      // Populate modal data fields
      if (sourceImg) mImg.src = sourceImg.src;
      mTitle.textContent = data.title;
      
      // Inject tags
      mTags.innerHTML = '';
      data.tags.forEach(t => {
        const tag = document.createElement('span');
        tag.className = 'project-tag';
        tag.textContent = t;
        mTags.appendChild(tag);
      });

      mProblem.textContent = data.problem;
      mSolution.textContent = data.solution;

      // Inject list items
      mFeatures.innerHTML = '';
      data.features.forEach(f => {
        const li = document.createElement('li');
        li.textContent = f;
        mFeatures.appendChild(li);
      });

      // Show modal backdrop smoothly
      modal.classList.add('open');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    });
  });

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = ''; // Unlock scroll
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/**
 * Manage dynamic Navigation bar settings, highlights, and mobile menu toggles
 */
function initNavSettings() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const progressBar = document.getElementById('page-progress');
  const header = document.getElementById('site-header');

  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const mobileMenu = document.getElementById('mobile-nav');

  // Toggle Mobile Menu Drawer
  if (mobileToggle && mobileMenu) {
    const icon = mobileToggle.querySelector('i');
    
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('open');
      
      if (icon) {
        if (mobileMenu.classList.contains('open')) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'menu');
        }
        if (window.lucide) window.lucide.createIcons();
      }
    });

    // Close Mobile menu when clicking any sublink
    mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          if (window.lucide) window.lucide.createIcons();
        }
      });
    });
  }

  // Active section tracking & progress bar updater
  window.addEventListener('scroll', () => {
    // 1. Scroll depth calculation
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0 && progressBar) {
      const pct = (scrollTop / docHeight) * 100;
      progressBar.style.width = `${pct}%`;
    }

    // 2. Translucent header background shadow on scroll
    if (header) {
      if (scrollTop > 50) {
        header.style.background = "rgba(3, 7, 18, 0.75)";
        header.style.boxShadow = "0 20px 40px -15px rgba(0, 0, 0, 0.7)";
      } else {
        header.style.background = "rgba(10, 15, 30, 0.45)";
        header.style.boxShadow = "0 20px 40px -10px rgba(0, 0, 0, 0.4)";
      }
    }

    // 3. Highlight current active menu index
    let currentId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 150;
      const height = sec.offsetHeight;
      if (scrollTop >= top && scrollTop < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/**
 * Handle Contact Form float label validations and submission response
 */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const successContainer = document.getElementById('form-success-message');
  
  if (!form || !successContainer) return;

  const fName = document.getElementById('form-name');
  const fEmail = document.getElementById('form-email');
  const fMsg = document.getElementById('form-message');

  const eName = document.getElementById('error-name');
  const eEmail = document.getElementById('error-email');
  const eMsg = document.getElementById('error-message');

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Reset error visuals
    fName.classList.remove('input-error');
    fEmail.classList.remove('input-error');
    fMsg.classList.remove('input-error');
    eName.style.display = 'none';
    eEmail.style.display = 'none';
    eMsg.style.display = 'none';

    // 1. Name validate
    if (!fName.value.trim()) {
      fName.classList.add('input-error');
      eName.style.display = 'block';
      isValid = false;
    }

    // 2. Email validate
    if (!validateEmail(fEmail.value.trim())) {
      fEmail.classList.add('input-error');
      eEmail.style.display = 'block';
      isValid = false;
    }

    // 3. Message validate
    if (fMsg.value.trim().length < 10) {
      fMsg.classList.add('input-error');
      eMsg.style.display = 'block';
      isValid = false;
    }

    if (!isValid) return;

    // Asynchronously dispatch the form details via FormSubmit AJAX endpoint!
    const formData = new FormData(form);
    fetch("https://formsubmit.co/ajax/settipallisurya1111@gmail.com", {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(res => res.json())
    .then(data => console.log("Contact signal forwarded successfully:", data))
    .catch(err => console.warn("Contact transmission warning:", err));

    // Simulated AJAX submit: Fade form, show premium success validation checkmark!
    form.style.transition = 'all 0.4s ease';
    form.style.opacity = '0';
    
    setTimeout(() => {
      form.style.display = 'none';
      successContainer.style.display = 'flex';
      
      // Delay classes to trigger CSS slide-scale transitions
      setTimeout(() => {
        successContainer.classList.add('show');
      }, 50);
    }, 400);
  });
}

/**
 * Handle dynamic PDF Resume Download cards construction
 */
function initResumeDownload() {
  const resumeBtn = document.getElementById('resume-download-btn');
  if (!resumeBtn) return;

  resumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // We will generate a beautifully styled HTML/CSS printable profile card for recruiters
    const resumeHTML = `
      <html>
      <head>
        <title>Resume - Settipalli Venkata Surya</title>
        <style>
          body { font-family: 'Helvetica', Arial, sans-serif; padding: 40px; color: #333; background: #fafafa; }
          .container { max-width: 800px; margin: 0 auto; background: white; border-radius: 12px; box-shadow: 0 5px 15px rgba(0,0,0,0.08); padding: 40px; border-top: 6px solid #8b5cf6; }
          h1 { margin: 0; font-size: 2.2rem; color: #1e1b4b; }
          h2 { margin: 5px 0 20px; font-size: 1.1rem; color: #8b5cf6; font-weight: 500; }
          .info-block { display: flex; flex-wrap: wrap; gap: 20px; padding: 15px 0; border-top: 1px solid #eee; border-bottom: 1px solid #eee; margin-bottom: 30px; font-size: 0.9rem; color: #666; }
          h3 { color: #1e1b4b; border-bottom: 2px solid #f3e8ff; padding-bottom: 5px; margin-top: 30px; }
          .item { margin-bottom: 20px; }
          .item-header { display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 5px; color: #2e1065; }
          .item-company { color: #8b5cf6; font-size: 0.95rem; }
          ul { padding-left: 20px; color: #475569; font-size: 0.95rem; line-height: 1.6; }
          .skills { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; padding: 0; }
          .skills li { background: #f3e8ff; color: #6b21a8; padding: 6px 12px; border-radius: 6px; font-weight: bold; font-size: 0.85rem; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Settipalli Venkata Surya</h1>
          <h2>Java Full Stack Developer | Software Engineer | MCA Graduate</h2>
          <div class="info-block">
            <span><strong>Email:</strong> settipallisurya1111@gmail.com</span>
            <span><strong>Phone:</strong> 9063250153</span>
            <span><strong>Location:</strong> Vijayawada, AP, India</span>
            <span><strong>GitHub:</strong> github.com/Surya200901</span>
          </div>
          
          <h3>Career Objective</h3>
          <p style="color: #475569; font-size: 0.95rem; line-height: 1.6;">
            To build impactful software solutions, contribute to innovative engineering projects, and grow into a highly skilled Software Architect and Technology Leader.
          </p>

          <h3>Professional Experience</h3>
          <div class="item">
            <div class="item-header">
              <span>Software Engineer</span>
              <span>May 2026 - Present</span>
            </div>
            <div class="item-company" style="margin-bottom: 8px;">Quest Global</div>
            <ul>
              <li>Enterprise software development, feature implementation, and robust module support.</li>
              <li>Customized Android Open Source Project (AOSP) and HAL (AIDL/HIDL) services.</li>
              <li>Integrated CAN communication telemetry decoding and MediaTek MT8788 system bring-up.</li>
              <li>Optimized system policy adjustments (SELinux) and Android framework behaviors.</li>
            </ul>
          </div>

          <div class="item">
            <div class="item-header">
              <span>Junior Software Engineer</span>
              <span>Nov 2025 - Apr 2026</span>
            </div>
            <div class="item-company" style="margin-bottom: 8px;">People Tech Group</div>
            <ul>
              <li>Developed and maintained software applications, features, and database components.</li>
              <li>Fixed system bugs, optimized SQL/MySQL queries, and enhanced database integrations.</li>
              <li>Collaborated in agile environments to deploy and verify release pipelines.</li>
            </ul>
          </div>

          <div class="item">
            <div class="item-header">
              <span>Trainee</span>
              <span>Mar 2025 - Oct 2025</span>
            </div>
            <div class="item-company" style="margin-bottom: 8px;">People Tech Group</div>
            <ul>
              <li>Learned SDLC lifecycle guidelines and assisted in debugging and unit-testing.</li>
              <li>Gained practical hands-on experience in Java, Servlets, and JSP templates.</li>
            </ul>
          </div>

          <h3>Education</h3>
          <div class="item">
            <div class="item-header">
              <span>Master of Computer Applications (MCA)</span>
              <span>K.B.N College, Vijayawada</span>
            </div>
            <p style="margin: 4px 0 0; color: #475569;">CGPA: 9.08</p>
          </div>

          <h3>Key Skills</h3>
          <ul class="skills">
            <li>Java</li>
            <li>Spring Boot</li>
            <li>C++</li>
            <li>Android Automotive</li>
            <li>AOSP Customization</li>
            <li>Android HAL (AIDL/HIDL)</li>
            <li>CAN Communication</li>
            <li>MySQL</li>
            <li>Git / GitHub</li>
          </ul>
        </div>
        <script>window.print();</script>
      </body>
      </html>
    `;

    const blob = new Blob([resumeHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    // Open printable resume in a new tab
    window.open(url, '_blank');
  });
}
