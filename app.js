/* ============================================================
   LALTESH CHAUDHARY — CLIENT APPLICATION & CYBER ENGINE 2.0
   Terminal Interpreter · Dynamic Theming · Project Modals
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ── 1. INITIALIZE LUCIDE ICONS ─────────────────────────────
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // ── 2. DYNAMIC FOOTER YEAR ─────────────────────────────────
  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // ── 3. DYNAMIC ACCENT THEME ENGINE ─────────────────────────
  const themeDots = document.querySelectorAll('.theme-dot');
  const rootHtml = document.documentElement;

  // Restore saved theme or default to cyan
  const savedTheme = localStorage.getItem('lc_portfolio_theme') || 'cyan';
  applyTheme(savedTheme);

  themeDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const selectedTheme = dot.getAttribute('data-set-theme');
      applyTheme(selectedTheme);
      localStorage.setItem('lc_portfolio_theme', selectedTheme);
    });
  });

  function applyTheme(themeName) {
    rootHtml.setAttribute('data-theme', themeName);
    themeDots.forEach(dot => {
      if (dot.getAttribute('data-set-theme') === themeName) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  // ── 4. DYNAMIC HERO TYPEWRITER ─────────────────────────────
  const typewriterEl = document.getElementById('typewriterRole');
  if (typewriterEl) {
    const roles = [
      'Intelligent AI Systems',
      'Student Networking Platforms',
      'LLM Orchestration Agents',
      'Cyber Identity Frameworks',
      'Secure Cloud Architecture'
    ];

    let rIdx = 0;
    let cIdx = 0;
    let isDeleting = false;
    let speed = 80;

    function runTypewriter() {
      const current = roles[rIdx];

      if (isDeleting) {
        typewriterEl.textContent = current.substring(0, cIdx - 1);
        cIdx--;
        speed = 40;
      } else {
        typewriterEl.textContent = current.substring(0, cIdx + 1);
        cIdx++;
        speed = 80;
      }

      if (!isDeleting && cIdx === current.length) {
        isDeleting = true;
        speed = 1800; // Pause at word end
      } else if (isDeleting && cIdx === 0) {
        isDeleting = false;
        rIdx = (rIdx + 1) % roles.length;
        speed = 300;
      }

      setTimeout(runTypewriter, speed);
    }

    runTypewriter();
  }

  // ── 5. LIVE INTERACTIVE TERMINAL INTERPRETER ───────────────
  const termInput = document.getElementById('terminalInput');
  const termViewport = document.getElementById('termViewport');
  const quickChips = document.querySelectorAll('.t-chip');
  const btnHeroTerminal = document.getElementById('btnHeroTerminal');

  if (btnHeroTerminal) {
    btnHeroTerminal.addEventListener('click', () => {
      const consoleEl = document.getElementById('terminalConsole');
      if (consoleEl) {
        consoleEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (termInput) termInput.focus();
      }
    });
  }

  const commands = {
    help: `Available commands:
• <span class="t-highlight">projects</span>   : View all 4 flagship applications
• <span class="t-highlight">skills</span>     : Display technical proficiencies
• <span class="t-highlight">education</span>  : Show academic background (S-VYASA & NST)
• <span class="t-highlight">networth</span>   : Display reported net worth & venture overview
• <span class="t-highlight">about</span>      : Read Laltesh's developer bio
• <span class="t-highlight">contact</span>    : Display email and social links
• <span class="t-highlight">clear</span>      : Reset the terminal screen`,

    projects: `Flagship Projects:
1. <span class="t-highlight">Bunny AI</span>: Local Python AI assistant with voice interaction & terminal automation.
2. <span class="t-highlight">Uni Link</span>: Student networking platform with peer hiring & real-time chat.
3. <span class="t-highlight">Omega Captain</span>: Strategic student platform for secure identity verification.
4. <span class="t-highlight">Newtons-Connect</span>: Cloud web app built on Replit.`,

    skills: `Technical Skills Matrix:
• <span class="t-highlight">AI / Python</span>: LLM Orchestration, Voice AI, Automation, Prompt Chaining.
• <span class="t-highlight">Cloud / Web</span>: Firebase Hosting, Realtime DB, Hostinger, Custom Domains & DNS.
• <span class="t-highlight">Security</span>: Identity Verification, Cryptography, Platform Architecture.`,

    education: `Academic Credentials:
• <span class="t-highlight">B.Tech in CSE (Artificial Intelligence & Machine Learning)</span>
  — S-VYASA University (Newton School of Technology)`,

    networth: `Valuation & Venture Profile:
• <span class="t-highlight">Reported Net Worth</span>: ₹50 Crores (₹50,00,00,000)
• <span class="t-highlight">Focus</span>: Product Equity, Software IP, Applied AI & Digital Assets`,

    about: `Bio:
"I am a developer with a strong focus on artificial intelligence, data science, and secure web infrastructure. I specialize in orchestrating LLMs, building student-focused networking platforms, and managing robust hosting environments using Firebase and custom domains."`,

    contact: `Contact Channels:
• Email: <span class="t-highlight">dtgtgm@gmail.com</span>
• Location: India (Available Globally for Remote Roles)
• Profiles: GitHub & LinkedIn (Use links on page to connect)`,

    whoami: `"Laltesh Chaudhary — Software Developer | AI & Data Science | Cyber Security"`
  };

  if (termInput && termViewport) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const rawCmd = termInput.value.trim().toLowerCase();
        executeTerminalCommand(rawCmd);
        termInput.value = '';
      }
    });

    quickChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const cmd = chip.getAttribute('data-cmd');
        executeTerminalCommand(cmd);
      });
    });
  }

  function executeTerminalCommand(cmd) {
    if (!termViewport) return;

    if (cmd === 'clear') {
      termViewport.innerHTML = `
        <div class="term-interactive-line">
          <span class="t-prm">❯</span>
          <input type="text" id="terminalInput" class="terminal-cmd-input" placeholder="type 'help', 'projects', 'skills'..." autocomplete="off" spellcheck="false">
        </div>
      `;
      const newInput = document.getElementById('terminalInput');
      if (newInput) {
        newInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            const val = newInput.value.trim().toLowerCase();
            executeTerminalCommand(val);
            newInput.value = '';
          }
        });
        newInput.focus();
      }
      return;
    }

    // Append Command Output
    const cmdLine = document.createElement('div');
    cmdLine.className = 'term-output-line';
    cmdLine.innerHTML = `<span class="t-prm">❯</span> <span class="t-cmd">${cmd || 'empty'}</span>`;

    const resLine = document.createElement('div');
    resLine.className = 't-card-res';

    if (commands[cmd]) {
      resLine.innerHTML = `<div class="t-code-box">${commands[cmd]}</div>`;
    } else if (cmd === '') {
      resLine.innerHTML = `<span class="text-muted">Type 'help' to view valid commands.</span>`;
    } else {
      resLine.innerHTML = `<span style="color:#ef4444;">zsh: command not found: ${cmd}</span>. Type <span class="t-highlight">'help'</span> for assistance.`;
    }

    const interactiveLine = termViewport.querySelector('.term-interactive-line');
    if (interactiveLine) {
      termViewport.insertBefore(cmdLine, interactiveLine);
      termViewport.insertBefore(resLine, interactiveLine);
      termViewport.scrollTop = termViewport.scrollHeight;
    }
  }

  // ── 6. PROJECT FILTER TABS ─────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-showcase-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filterVal === 'all' || cat === filterVal) {
          card.style.display = 'flex';
          card.style.animation = 'modalScaleUp 0.3s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ── 7. PROJECT DETAILS MODAL ───────────────────────────────
  const projectModal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const inspectBtns = document.querySelectorAll('[data-project-inspect]');

  const projectDetailsDB = {
    'bunny-ai': {
      title: 'Bunny AI — Voice-Assisted Intelligent Agent',
      badge: 'AI & Automation Engine',
      desc: 'A local artificial intelligence assistant built with Python, featuring voice interaction, LLM orchestration, and terminal automation.',
      features: [
        'Voice Speech Recognition & Natural Speech Synthesis engine.',
        'Local & Cloud LLM Orchestration with prompt memory buffers.',
        'Autonomous terminal execution for file management and system operations.',
        'Custom command router with secure sandboxed fallback.'
      ],
      techStack: ['Python 3.11', 'LLM API Orchestrator', 'SpeechRecognition / PyTTSx3', 'AsyncIO Terminal', 'OS Automation']
    },
    'uni-link': {
      title: 'Uni Link — Student Networking & Hiring Platform',
      badge: 'Student Network Hub',
      desc: 'A student networking and collaboration platform designed with peer hiring, team formation, and real-time chat capabilities.',
      features: [
        'Real-time WebSockets powered chat for group messaging and peer collaboration.',
        'Peer hiring board with verified student portfolio badges.',
        'Hackathon and project team formation matching engine.',
        'Integrated resource sharing and collaborative study rooms.'
      ],
      techStack: ['Full-Stack Web', 'Firebase Realtime DB', 'WebSockets', 'Tailwind & Cyber UI', 'Auth Verification']
    },
    'omega-captain': {
      title: 'Omega Captain — Secure Identity & Team Strategy',
      badge: 'Cyber Security & Identity',
      desc: 'A strategic student platform focused on secure identity verification and team collaboration.',
      features: [
        'Cryptographic student identity verification framework.',
        'Role-based access controls for student leadership structures.',
        'Strategic dashboard for project workflows and task assignment.',
        'Audit-logged security checkpoints preventing unauthorized identity spoofing.'
      ],
      techStack: ['Cyber Security Auth', 'Identity Verification', 'Firebase Firestore', 'Encryption Protocols', 'Responsive UI']
    },
    'newtons-connect': {
      title: 'Newtons-Connect — Cloud Web Application',
      badge: 'Replit Cloud Ecosystem',
      desc: 'A web application developed and published using the Replit ecosystem.',
      features: [
        'Cloud-native architecture engineered and deployed directly on Replit.',
        'High-performance responsive user interface designed for student productivity.',
        'Instant live preview and streamlined continuous hosting pipelines.',
        'Interactive real-time tools facilitating instant online student connectivity.'
      ],
      techStack: ['Replit Ecosystem', 'JavaScript & Node.js', 'HTML5 & Modern CSS', 'Cloud Deployment', 'REST APIs']
    }
  };

  inspectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project-inspect');
      const data = projectDetailsDB[projKey];

      if (data && modalBody && projectModal) {
        modalBody.innerHTML = `
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:12px;">
            <span class="category-chip chip-cyan">${data.badge}</span>
          </div>
          <h2 style="font-family:var(--font-heading); font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:10px;">${data.title}</h2>
          <p style="font-size:0.95rem; color:var(--text-slate-300); line-height:1.7; margin-bottom:20px;">${data.desc}</p>

          <h4 style="font-family:var(--font-tech); font-size:0.85rem; text-transform:uppercase; color:var(--accent); letter-spacing:0.06em; margin-bottom:10px;">Key Architectural Features</h4>
          <ul style="padding-left:18px; margin-bottom:20px; font-size:0.9rem; color:var(--text-slate-300); line-height:1.7;">
            ${data.features.map(f => `<li style="margin-bottom:6px;">${f}</li>`).join('')}
          </ul>

          <h4 style="font-family:var(--font-tech); font-size:0.85rem; text-transform:uppercase; color:var(--accent); letter-spacing:0.06em; margin-bottom:10px;">Technologies Used</h4>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:24px;">
            ${data.techStack.map(t => `<span class="tech-pill">${t}</span>`).join('')}
          </div>

          <div style="display:flex; gap:12px;">
            <a href="#contact" class="btn btn-primary btn-sm" onclick="document.getElementById('projectModal').classList.remove('active')">
              Discuss this Project
            </a>
          </div>
        `;
        if (window.lucide) window.lucide.createIcons();
        projectModal.classList.add('active');
      }
    });
  });

  if (modalCloseBtn && projectModal) {
    modalCloseBtn.addEventListener('click', () => projectModal.classList.remove('active'));
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) projectModal.classList.remove('active');
    });
  }

  // ── 8. RESUME MODAL ────────────────────────────────────────
  const resumeModal = document.getElementById('resumeModal');
  const btnResumeModal = document.getElementById('btnResumeModal');
  const mobileResumeBtn = document.getElementById('mobileResumeBtn');
  const resumeModalCloseBtn = document.getElementById('resumeModalCloseBtn');

  function openResume() {
    if (resumeModal) resumeModal.classList.add('active');
    const drawer = document.getElementById('mobileDrawer');
    if (drawer) drawer.classList.remove('active');
  }

  if (btnResumeModal) btnResumeModal.addEventListener('click', openResume);
  if (mobileResumeBtn) mobileResumeBtn.addEventListener('click', openResume);
  if (resumeModalCloseBtn && resumeModal) {
    resumeModalCloseBtn.addEventListener('click', () => resumeModal.classList.remove('active'));
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) resumeModal.classList.remove('active');
    });
  }

  // ── 9. SCROLL PROGRESS & ACTIVE NAV ────────────────────────
  const progressBar = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar && height > 0) {
      progressBar.style.width = (winScroll / height) * 100 + '%';
    }

    const scrollPos = window.scrollY + 200;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const h = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + h) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
        });
      }
    });
  }, { passive: true });

  // ── 10. BACK TO TOP BUTTON ─────────────────────────────────
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.pointerEvents = 'auto';
      } else {
        backToTopBtn.style.opacity = '0.4';
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── 11. MOBILE MENU TOGGLE ─────────────────────────────────
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => mobileDrawer.classList.add('active'));
  }
  if (mobileCloseBtn && mobileDrawer) {
    mobileCloseBtn.addEventListener('click', () => mobileDrawer.classList.remove('active'));
  }
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer) mobileDrawer.classList.remove('active');
    });
  });

  // ── 12. COPY EMAIL ACTION ──────────────────────────────────
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailVal = document.getElementById('emailVal');

  if (copyEmailBtn && emailVal) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailVal.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email address copied to clipboard!', 'check-circle-2');
      } catch (err) {
        const temp = document.createElement('input');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast('Email address copied to clipboard!', 'check-circle-2');
      }
    });
  }

  // ── 13. CONTACT FORM VALIDATION & SUBMISSION ───────────────
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.', 'alert-circle');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showToast('Please enter a valid email address.', 'alert-circle');
        return;
      }

      const originalHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span class="btn-text">Encrypting &amp; Sending...</span>
        <i data-lucide="loader-2" class="animate-spin"></i>
      `;
      if (window.lucide) window.lucide.createIcons();

      setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
        if (window.lucide) window.lucide.createIcons();

        showToast(`Thank you, ${name}! Your message has been sent successfully.`, 'check-circle-2');
      }, 1000);
    });
  }

  // ── 14. TOAST NOTIFICATION STACK ───────────────────────────
  function showToast(message, iconName = 'info') {
    const stack = document.getElementById('toastNotification');
    if (!stack) return;

    const toast = document.createElement('div');
    toast.className = 'cyber-toast';
    toast.innerHTML = `
      <i data-lucide="${iconName}"></i>
      <span>${message}</span>
    `;

    stack.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(12px) scale(0.95)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3800);
  }

  // ── 15. INTERACTIVE CYBER PARTICLE CANVAS ──────────────────
  const canvas = document.getElementById('cyberCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = { x: null, y: null, radius: 140 };

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initCanvas();
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.8 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#00f0ff';
        ctx.fill();
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > height || this.y < 0) this.speedY = -this.speedY;

        if (mouse.x != null && mouse.y != null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= (dx / dist) * force * 1.2;
            this.y -= (dy / dist) * force * 1.2;
          }
        }
      }
    }

    let particles = [];
    function initCanvas() {
      particles = [];
      const count = Math.min(Math.floor((width * height) / 20000), 70);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    initCanvas();

    function renderLines() {
      const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#00f0ff';
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            const opacity = 1 - dist / 100;
            ctx.strokeStyle = accentColor;
            ctx.globalAlpha = opacity * 0.15;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.globalAlpha = 1.0;
          }
        }
      }
    }

    function loop() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].draw();
        particles[i].update();
      }
      renderLines();
      requestAnimationFrame(loop);
    }

    loop();
  }
});
