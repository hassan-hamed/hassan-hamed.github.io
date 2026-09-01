/* ==========================================================================
   HASSAN HAMED - PORTFOLIO INTERACTIVE JAVASCRIPT
   Features: Typing effect, Scroll Progress, Mobile Menu, Active Nav,
   Skill/Project Filtering, Resume Modal, Toast Validation, Scroll Reveal
   ========================================================================== */

   document.addEventListener('DOMContentLoaded', () => {

    /* ------------------------------------------------------------------------
       0. DARK & LIGHT THEME TOGGLE
       ------------------------------------------------------------------------ */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  
    function getSavedTheme() {
      const savedTheme = localStorage.getItem('portfolio-theme');
      if (savedTheme) {
        return savedTheme;
      }
      return 'dark'; // Default portfolio style is Dark Mode
    }
  
    function applyTheme(theme) {
      if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        if (themeToggleBtn) {
          themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun" style="color: #f59e0b;"></i>';
          themeToggleBtn.setAttribute('title', 'Switch to Dark Mode');
          themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Mode');
        }
      } else {
        document.documentElement.removeAttribute('data-theme');
        if (themeToggleBtn) {
          themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
          themeToggleBtn.setAttribute('title', 'Switch to Light Mode');
          themeToggleBtn.setAttribute('aria-label', 'Switch to Light Mode');
        }
      }
    }
  
    // Initialize theme on load
    let currentTheme = getSavedTheme();
    applyTheme(currentTheme);
  
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        currentTheme = (currentTheme === 'light') ? 'dark' : 'light';
        applyTheme(currentTheme);
        localStorage.setItem('portfolio-theme', currentTheme);
      });
    }
  
    // Listen for system theme preference changes if user hasn't set explicit preference
    prefersDarkScheme.addEventListener('change', (e) => {
      if (!localStorage.getItem('portfolio-theme')) {
        currentTheme = e.matches ? 'dark' : 'light';
        applyTheme(currentTheme);
      }
    });
  
    /* ------------------------------------------------------------------------
       1. TYPING ANIMATION FOR HERO TITLE
       ------------------------------------------------------------------------ */
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
      const titles = [
        "Physics & Computer Science Graduate",
        "Aspiring Data Scientist",
        "Python Developer",
        "Scientific Problem Solver"
      ];
      let titleIndex = 0;
      let charIndex = 0;
      let isDeleting = false;
      let typingSpeed = 100;
  
      function typeEffect() {
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
          typingElement.textContent = currentTitle.substring(0, charIndex - 1);
          charIndex--;
          typingSpeed = 50;
        } else {
          typingElement.textContent = currentTitle.substring(0, charIndex + 1);
          charIndex++;
          typingSpeed = 90;
        }
  
        if (!isDeleting && charIndex === currentTitle.length) {
          isDeleting = true;
          typingSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
          isDeleting = false;
          titleIndex = (titleIndex + 1) % titles.length;
          typingSpeed = 500; // Pause before new word
        }
  
        setTimeout(typeEffect, typingSpeed);
      }
  
      typeEffect();
    }
  
    /* ------------------------------------------------------------------------
       2. SCROLL PROGRESS BAR & STICKY HEADER & BACK-TO-TOP
       ------------------------------------------------------------------------ */
    const scrollProgress = document.getElementById('scroll-progress');
    const header = document.querySelector('.header');
    const backToTopBtn = document.getElementById('back-to-top');
  
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
  
      // Update progress bar
      if (scrollProgress) {
        scrollProgress.style.width = `${scrollPercent}%`;
      }
  
      // Sticky header
      if (header) {
        if (scrollTop > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
  
      // Back to top visibility
      if (backToTopBtn) {
        if (scrollTop > 400) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      }
    });
  
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  
    /* ------------------------------------------------------------------------
       3. MOBILE NAVIGATION MENU
       ------------------------------------------------------------------------ */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
  
    if (mobileToggle && navMenu) {
      mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          if (navMenu.classList.contains('open')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
          } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
          }
        }
      });
  
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('open');
          const icon = mobileToggle.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
          }
        });
      });
    }
  
    /* ------------------------------------------------------------------------
       4. ACTIVE NAVIGATION LINK HIGHLIGHTING
       ------------------------------------------------------------------------ */
    const sections = document.querySelectorAll('section[id]');
  
    function highlightNavOnScroll() {
      const scrollY = window.pageYOffset;
  
      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');
  
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }
  
    window.addEventListener('scroll', highlightNavOnScroll);
  
    /* ------------------------------------------------------------------------
       5. SKILLS FILTERING & ANIMATED PROGRESS BARS
       ------------------------------------------------------------------------ */
    const skillCategoryBtns = document.querySelectorAll('.skill-tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');
  
    skillCategoryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        skillCategoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
  
        const filterValue = btn.getAttribute('data-filter');
  
        skillCards.forEach(card => {
          if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
            card.style.display = 'flex';
            setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px)';
            setTimeout(() => { card.style.display = 'none'; }, 300);
          }
        });
      });
    });
  
    // Animate skill bars when visible
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fills = entry.target.querySelectorAll('.skill-bar-fill');
          fills.forEach(fill => {
            const width = fill.getAttribute('data-level') || '85%';
            fill.style.width = width;
          });
        }
      });
    }, { threshold: 0.2 });
  
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      skillObserver.observe(skillsSection);
    }
  
    /* ------------------------------------------------------------------------
       6. PROJECT FILTERING & DETAIL MODALS
       ------------------------------------------------------------------------ */
    const projectCategoryBtns = document.querySelectorAll('.project-tab-btn');
    const projectCards = document.querySelectorAll('.project-card');
  
    projectCategoryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        projectCategoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
  
        const filterValue = btn.getAttribute('data-filter');
  
        projectCards.forEach(card => {
          if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
            card.style.display = 'flex';
            setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px)';
            setTimeout(() => { card.style.display = 'none'; }, 300);
          }
        });
      });
    });
  
    // Project Modals
    const projectModalBackdrop = document.getElementById('project-modal-backdrop');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalTitle = document.getElementById('modal-project-title');
    const modalDesc = document.getElementById('modal-project-desc');
    const modalImage = document.getElementById('modal-project-image');
    const modalTech = document.getElementById('modal-project-tech');
  
    const projectData = {
      'qr-app': {
        title: 'QR Code Application with Voice Integration',
        image: 'assets/qr_code_app.jpg',
        tech: ['Python', 'Tkinter GUI', 'Speech Recognition', 'pyttsx3 Audio', 'QR Algorithm'],
        desc: 'An automated desktop software developed using Python and Tkinter. The application streamlines QR code generation by allowing users to input text or commands via voice speech recognition. Integrated pyttsx3 audio processing for auditory confirmation and a intuitive graphical interface.'
      },
      'hotel-db': {
        title: 'Hotel Management Database System',
        image: 'assets/hotel_database.jpg',
        tech: ['Database Design', 'ER Diagram', 'Relational Schema', 'SQL Queries'],
        desc: 'Comprehensive relational database schema engineered for hotel administration. Features modular entity-relationship modeling (ER diagrams), optimized table normalizations, constraint definitions, and SQL queries for efficient room booking and customer data management.'
      },
      'password-gen': {
        title: 'Cryptographic Strong Password Generator',
        image: 'assets/password_generator.jpg',
        tech: ['Python', 'Cryptographic Logic', 'Algorithmic Logic', 'GUI / CLI'],
        desc: 'A security-focused Python application engineered to produce strong, random cryptographic passwords. Includes entropy strength evaluation, custom character rules (symbols, case, numbers), and text conversion features using custom algorithmic logic.'
      },
      'website-design': {
        title: 'Modern Front-End Portfolio Website',
        image: 'assets/website_design.jpg',
        tech: ['HTML5', 'CSS3 Vanilla', 'JavaScript ES6+', 'Responsive Design'],
        desc: 'A responsive, high-performance static web portfolio designed to showcase Data Science and programming projects. Built adhering to modern glassmorphism aesthetic standards, dark theme defaults, and clean semantic architecture.'
      }
    };
  
    document.querySelectorAll('.open-project-modal').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = btn.getAttribute('data-project');
        const data = projectData[projectId];
  
        if (data && projectModalBackdrop) {
          modalTitle.textContent = data.title;
          modalImage.src = data.image;
          modalDesc.textContent = data.desc;
          
          modalTech.innerHTML = '';
          data.tech.forEach(t => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = t;
            modalTech.appendChild(span);
          });
  
          projectModalBackdrop.classList.add('open');
        }
      });
    });
  
    if (modalCloseBtn && projectModalBackdrop) {
      modalCloseBtn.addEventListener('click', () => {
        projectModalBackdrop.classList.remove('open');
      });
  
      projectModalBackdrop.addEventListener('click', (e) => {
        if (e.target === projectModalBackdrop) {
          projectModalBackdrop.classList.remove('open');
        }
      });
    }
  
    /* ------------------------------------------------------------------------
       7. CV DOWNLOAD MODAL & PREVIEW
       ------------------------------------------------------------------------ */
    const cvModalBackdrop = document.getElementById('cv-modal-backdrop');
    const cvCloseBtn = document.getElementById('cv-close-btn');
    const downloadCvBtn = document.getElementById('download-cv-btn');
    const triggerCvModalBtns = document.querySelectorAll('.trigger-cv-modal');
  
    triggerCvModalBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (cvModalBackdrop) {
          cvModalBackdrop.classList.add('open');
        }
      });
    });
  
    if (cvCloseBtn && cvModalBackdrop) {
      cvCloseBtn.addEventListener('click', () => {
        cvModalBackdrop.classList.remove('open');
      });
      cvModalBackdrop.addEventListener('click', (e) => {
        if (e.target === cvModalBackdrop) {
          cvModalBackdrop.classList.remove('open');
        }
      });
    }
  
    if (downloadCvBtn) {
      downloadCvBtn.addEventListener('click', () => {
        // Generate print/download prompt for CV modal content
        const cvContent = document.getElementById('cv-printable-area');
        if (cvContent) {
          const printWindow = window.open('', '_blank');
          printWindow.document.write(`
            <html>
              <head>
                <title>Hassan Hamed - Resume</title>
                <style>
                  body { font-family: sans-serif; padding: 40px; color: #111; line-height: 1.6; }
                  h1 { margin-bottom: 5px; color: #1e3a8a; }
                  h2 { color: #2563eb; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; margin-top: 20px; }
                  .meta { color: #4b5563; font-size: 0.95rem; margin-bottom: 20px; }
                  ul { padding-left: 20px; }
                </style>
              </head>
              <body>
                ${cvContent.innerHTML}
              </body>
            </html>
          `);
          printWindow.document.close();
          printWindow.print();
        }
      });
    }
  
    /* ------------------------------------------------------------------------
       8. CONTACT FORM VALIDATION & TOAST NOTIFICATION
       ------------------------------------------------------------------------ */
    const contactForm = document.getElementById('contact-form');
    const toastNotification = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
  
    function showToast(message, isSuccess = true) {
      if (toastNotification && toastMsg) {
        toastMsg.textContent = message;
        toastNotification.style.borderColor = isSuccess ? 'var(--accent-emerald)' : '#ef4444';
        toastNotification.classList.add('show');
        
        setTimeout(() => {
          toastNotification.classList.remove('show');
        }, 4000);
      }
    }
  
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
  
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('contact-message').value.trim();
  
        if (!name || !email || !subject || !message) {
          showToast('Please fill out all form fields.', false);
          return;
        }
  
        // Simple email pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          showToast('Please enter a valid email address.', false);
          return;
        }
  
        // Simulate successful submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
        submitBtn.disabled = true;
  
        setTimeout(() => {
          submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Sent Successfully!';
          submitBtn.style.background = 'var(--accent-emerald)';
          showToast(`Thank you, ${name}! Your message has been sent successfully.`);
          contactForm.reset();
  
          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
          }, 3000);
        }, 1200);
      });
    }
  
    /* ------------------------------------------------------------------------
       9. SCROLL REVEAL OBSERVER (FADE-IN ANIMATIONS)
       ------------------------------------------------------------------------ */
    const revealElements = document.querySelectorAll('.fade-in-element');
  
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
  
    revealElements.forEach(el => revealObserver.observe(el));
  });
  