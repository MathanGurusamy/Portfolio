// Wait for DOM Content to Load
document.addEventListener('DOMContentLoaded', () => {
  
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================================================
  // THEME SWITCHER LOGIC
  // ==========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'light';

  // Apply saved theme on load
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      let theme = 'light';
      if (document.documentElement.getAttribute('data-theme') === 'light') {
        theme = 'dark';
      }
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    });
  }

  // ==========================================================================
  // STICKY HEADER & NAVBAR SCROLL EFFECT
  // ==========================================================================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ==========================================================================
  // MOBILE NAVIGATION DRAWER
  // ==========================================================================
  const navToggle = document.getElementById('nav-toggle');
  const navLinksContainer = document.getElementById('nav-links');
  
  // Note: classes are handled directly via Lucide tags inside the html markup,
  // we just toggle the open class on links and active state
  function toggleMobileMenu() {
    if (navLinksContainer) navLinksContainer.classList.toggle('open');
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  // Close Mobile Drawer when links are clicked
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (navLinksContainer && navLinksContainer.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // ==========================================================================
  // ACTIVE NAVIGATION LINK SYNC ON SCROLL
  // ==========================================================================
  const sections = document.querySelectorAll('section');
  const navLinksList = document.querySelectorAll('.nav-item');

  const scrollObserverOptions = {
    root: null,
    rootMargin: '-30% 0px -40% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksList.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, scrollObserverOptions);

  sections.forEach(section => {
    navObserver.observe(section);
  });

  // ==========================================================================
  // FADE-IN ON SCROLL ANIMATION
  // ==========================================================================
  const scrollTriggers = document.querySelectorAll('.scroll-trigger');

  const triggerObserverOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const triggerObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, triggerObserverOptions);

  scrollTriggers.forEach(trigger => {
    triggerObserver.observe(trigger);
  });

  // ==========================================================================
  // SKILLS PROGRESS BAR ANIMATION IN-VIEW
  // ==========================================================================
  const skillFills = document.querySelectorAll('.skill-progress-bar-fill');
  
  // Store the targets, then set widths to 0 immediately to animate in later
  const targets = [];
  skillFills.forEach((fill, index) => {
    targets[index] = fill.style.width;
    fill.style.width = '0%';
  });

  const skillsSection = document.getElementById('skills');
  const skillsObserverOptions = {
    root: null,
    threshold: 0.1
  };

  function animateProgressBars() {
    skillFills.forEach((fill, index) => {
      fill.style.width = targets[index];
    });
  }

  const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateProgressBars();
        observer.unobserve(entry.target); // Animate once on initial scroll
      }
    });
  }, skillsObserverOptions);

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }

  // ==========================================================================
  // INTERACTIVE SKILLS TABS
  // ==========================================================================
  const skillTabButtons = document.querySelectorAll('.skill-tab-btn');
  const skillTabContents = document.querySelectorAll('.skills-tab-content');

  skillTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Update active button styling
      skillTabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show matching tab content
      skillTabContents.forEach(content => {
        if (content.id === targetTab) {
          content.classList.add('active');
          // Re-trigger bar animations inside this newly loaded tab
          const innerFills = content.querySelectorAll('.skill-progress-bar-fill');
          innerFills.forEach(fill => {
            const widthTarget = fill.parentElement.previousElementSibling.querySelector('.skill-proficiency').textContent;
            let percent = '70%';
            if (widthTarget.toLowerCase() === 'advanced') percent = '85%';
            if (widthTarget.toLowerCase() === 'intermediate') percent = '75%';
            
            // Re-animate
            fill.style.width = '0%';
            setTimeout(() => {
              fill.style.width = percent;
            }, 50);
          });
        } else {
          content.classList.remove('active');
        }
      });
    });
  });



  // ==========================================================================
  // PROJECT SEARCH & TAG FILTERING LOGIC
  // ==========================================================================
  const searchInput = document.getElementById('project-search');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  let activeFilter = 'all';
  let searchQuery = '';

  function filterProjects() {
    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const tech = card.getAttribute('data-tech').toLowerCase();
      const title = card.querySelector('.project-title').textContent.toLowerCase();
      
      const matchesCategory = (activeFilter === 'all' || category === activeFilter);
      const matchesSearch = (!searchQuery || title.includes(searchQuery) || tech.includes(searchQuery));

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterProjects();
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      filterProjects();
    });
  });

  // ==========================================================================
  // PROJECT DETAIL MODALS LOGIC
  // ==========================================================================
  const modalTriggers = document.querySelectorAll('.modal-details-btn');
  const modalCloseBtns = document.querySelectorAll('.modal-close-btn');
  const modalOverlays = document.querySelectorAll('.modal-overlay');

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modalId = trigger.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Lock background scroll
      }
    });
  });

  function closeAllModals() {
    modalOverlays.forEach(modal => {
      modal.classList.remove('open');
    });
    document.body.style.overflow = 'auto'; // Restore scroll
  }

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeAllModals();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

});
