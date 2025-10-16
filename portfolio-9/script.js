// ==================================================
// JAW-DROPPING PORTFOLIO - MAIN JAVASCRIPT
// ==================================================

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize text splitting for animations
    Splitting();
    
    // Initialize scroll reveal animations
    initScrollReveal();
    
    // Initialize page elements
    initThemeToggle();
    initMobileNav();
    initScrollHandler();
    initProjectsFilter();
    initFormAnimations();
    initMouseEffects();
    initPageTransitions();
    
    // Remove the loading state when everything is ready
    window.addEventListener('load', function() {
      document.body.classList.remove('loading');
      
      // Animate in the hero section elements
      animateHeroElements();
    });
  });
  
  // Initialize theme toggle
  function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    // Check for saved theme preference or respect OS theme setting
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const storedTheme = localStorage.getItem('theme');
    
    if (storedTheme === 'dark' || (!storedTheme && prefersDarkScheme.matches)) {
      document.body.classList.add('dark-mode');
      themeToggle.checked = true;
    }
    
    // Add event listener to toggle
    themeToggle.addEventListener('change', function() {
      if (this.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
      } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
      }
      
      // Slight delay before triggering transition to make theme change noticeable
      const pageTransition = document.querySelector('.page-transition');
      pageTransition.classList.add('active');
      
      setTimeout(() => {
        pageTransition.classList.remove('active');
      }, 1200);
    });
  }
  
  // Initialize mobile navigation
  function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const body = document.body;
    
    navToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      mobileNav.classList.toggle('active');
      body.classList.toggle('no-scroll');
    });
    
    // Close mobile nav when clicking a link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', function() {
        navToggle.classList.remove('active');
        mobileNav.classList.remove('active');
        body.classList.remove('no-scroll');
      });
    });
  }
  
  // Handle scroll events
  function initScrollHandler() {
    const header = document.querySelector('.main-header');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    let lastScrollTop = 0;
    let scrolling = false;
    
    window.addEventListener('scroll', function() {
      lastScrollTop = window.scrollY;
      
      if (!scrolling) {
        window.requestAnimationFrame(function() {
          handleScroll(lastScrollTop);
          scrolling = false;
        });
        scrolling = true;
      }
    });
    
    function handleScroll(scrollPos) {
      // Add scrolled class to header
      if (scrollPos > 50) {
        header.classList.add('scrolled');
        if (scrollIndicator) {
          scrollIndicator.style.opacity = '0';
        }
      } else {
        header.classList.remove('scrolled');
        if (scrollIndicator) {
          scrollIndicator.style.opacity = '1';
        }
      }
      
      // Hide/show header based on scroll direction
      if (scrollPos > 500 && scrollPos > lastScrollTop) {
        header.classList.add('hidden');
      } else {
        header.classList.remove('hidden');
      }
      
      // Active nav link based on scroll position
      updateActiveNavLink();
    }
    
    function updateActiveNavLink() {
      // Get all sections and nav links
      const sections = document.querySelectorAll('section[id]');
      const navLinks = document.querySelectorAll('.nav-link');
      const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
      
      const scrollPosition = window.scrollY + 200; // Offset to trigger section earlier
      
      // Find the current section
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          // Remove active class from all links
          navLinks.forEach((link) => link.classList.remove('active'));
          mobileNavLinks.forEach((link) => link.classList.remove('active'));
          
          // Add active class to current section links
          document.querySelector(`.nav-link[href="#${sectionId}"]`)?.classList.add('active');
          document.querySelector(`.mobile-nav-link[href="#${sectionId}"]`)?.classList.add('active');
        }
      });
    }
    
    // Initial check on page load
    setTimeout(updateActiveNavLink, 100);
  }
  
  // Initialize projects filter
  function initProjectsFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    if (filterBtns.length === 0 || projectCards.length === 0) return;
    
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        // Remove active class from all buttons
        filterBtns.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Get filter value
        const filterValue = this.getAttribute('data-filter');
        
        // Filter projects
        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 500);
          }
        });
      });
    });
  }
  
  // Initialize form animations
  function initFormAnimations() {
    const formInputs = document.querySelectorAll('.form-input');
    
    formInputs.forEach(input => {
      // Add filled class when input has value
      if (input.value) {
        input.parentElement.classList.add('filled');
      }
      
      // Handle input focus and blur
      input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
      });
      
      input.addEventListener('blur', () => {
        input.parentElement.classList.remove('focused');
        
        if (input.value) {
          input.parentElement.classList.add('filled');
        } else {
          input.parentElement.classList.remove('filled');
        }
      });
      
      // Handle input changes
      input.addEventListener('input', () => {
        if (input.value) {
          input.parentElement.classList.add('filled');
        } else {
          input.parentElement.classList.remove('filled');
        }
      });
    });
    
    // Form submission handler
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show success message (in a real application, you would handle form submission here)
        const formBtn = this.querySelector('.btn-submit');
        const originalText = formBtn.innerHTML;
        
        formBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        formBtn.classList.add('success');
        
        setTimeout(() => {
          formBtn.innerHTML = originalText;
          formBtn.classList.remove('success');
          this.reset();
          
          // Remove filled class from all inputs
          this.querySelectorAll('.input-wrapper').forEach(wrapper => {
            wrapper.classList.remove('filled');
          });
        }, 3000);
      });
    }
  }
  
  // Initialize mouse effects
  function initMouseEffects() {
    const mouseFollower = document.querySelector('.mouse-follower-gradient');
    
    if (!mouseFollower) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Show the follower
      mouseFollower.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
      mouseFollower.style.opacity = '0';
    });
    
    // Smooth movement
    function updateFollower() {
      const dx = mouseX - followerX;
      const dy = mouseY - followerY;
      
      followerX += dx * 0.1;
      followerY += dy * 0.1;
      
      mouseFollower.style.transform = `translate(${followerX}px, ${followerY}px)`;
      
      requestAnimationFrame(updateFollower);
    }
    
    updateFollower();
    
    // Hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .tech-badge, .skill-item');
    
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        mouseFollower.style.opacity = '0.3';
        mouseFollower.style.width = '300px';
        mouseFollower.style.height = '300px';
      });
      
      element.addEventListener('mouseleave', () => {
        mouseFollower.style.opacity = '0.15';
        mouseFollower.style.width = '500px';
        mouseFollower.style.height = '500px';
      });
    });
  }
  
  // Initialize ScrollReveal for scroll animations
  function initScrollReveal() {
    const sr = ScrollReveal({
      origin: 'bottom',
      distance: '50px',
      duration: 1000,
      delay: 200,
      easing: 'cubic-bezier(0.33, 1, 0.68, 1)',
      reset: false
    });
    
    // Reveal section headers
    sr.reveal('.section-header', {
      origin: 'top',
      distance: '30px'
    });
    
    // Reveal projects
    sr.reveal('.project-card', {
      interval: 150
    });
    
    // Reveal expertise categories
    sr.reveal('.expertise-category', {
      interval: 150
    });
    
    // Reveal about section elements
    sr.reveal('.about-image-container', {
      origin: 'left',
      distance: '100px'
    });
    
    sr.reveal('.about-content', {
      origin: 'right',
      distance: '100px'
    });
    
    // Reveal contact section elements
    sr.reveal('.contact-info', {
      origin: 'left',
      distance: '100px'
    });
    
    sr.reveal('.contact-form-container', {
      origin: 'right',
      distance: '100px'
    });
    
    // Reveal tech stack
    sr.reveal('.stack-item', {
      interval: 100,
      distance: '20px'
    });
    
    // Reveal skill bars with animation
    sr.reveal('.skill-item', {
      interval: 100,
      beforeReveal: function(element) {
        setTimeout(() => {
          const progressBar = element.querySelector('.skill-progress');
          const targetWidth = progressBar.style.width;
          
          progressBar.style.width = '0%';
          
          setTimeout(() => {
            progressBar.style.transition = 'width 1s ease';
            progressBar.style.width = targetWidth;
          }, 100);
        }, 300);
      }
    });
  }
  
  // Animate hero section elements
  function animateHeroElements() {
    // Animate hero title and subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroCta = document.querySelector('.hero-cta');
    const heroImage = document.querySelector('.hero-image');
    
    const elements = [heroSubtitle, heroTitle, heroDescription, heroCta, heroImage];
    
    elements.forEach((element, index) => {
      if (element) {
        setTimeout(() => {
          element.classList.add('animated');
        }, 200 * index);
      }
    });
  }
  
  // Handle page transitions
  function initPageTransitions() {
    // Animate-in on first load
    document.querySelector('.page-transition').classList.add('active');
    
    // Handle navigation links click for page transitions
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        
        // Don't transition for the current page
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          // Scroll to the target with smooth behavior
          const headerHeight = document.querySelector('.main-header').offsetHeight;
          const targetPosition = targetElement.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }
  
  // Utility: Animate counting numbers
  function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      element.textContent = value;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        element.textContent = end;
      }
    };
    window.requestAnimationFrame(step);
  }
  
  // Initialize statistics counters when visible
  const statItems = document.querySelectorAll('.stat-number');
  if (statItems.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const end = parseInt(element.textContent, 10);
          
          animateCounter(element, 0, end, 2000);
          
          // Unobserve after animation
          observer.unobserve(element);
        }
      });
    }, { threshold: 0.5 });
    
    statItems.forEach(item => {
      observer.observe(item);
    });
  }
  
  // Handle tooltips for tech stack items
  const stackItems = document.querySelectorAll('.stack-item');
  stackItems.forEach(item => {
    const tooltip = item.getAttribute('data-tooltip');
    if (tooltip) {
      // Create tooltip element
      const tooltipElement = document.createElement('div');
      tooltipElement.className = 'tooltip';
      tooltipElement.textContent = tooltip;
      item.appendChild(tooltipElement);
      
      // Show/hide tooltip
      item.addEventListener('mouseenter', () => {
        tooltipElement.style.opacity = '1';
        tooltipElement.style.transform = 'translateY(0)';
      });
      
      item.addEventListener('mouseleave', () => {
        tooltipElement.style.opacity = '0';
        tooltipElement.style.transform = 'translateY(10px)';
      });
    }
  });
  
  // Add animation classes for elements on page load
  window.addEventListener('load', function() {
    // Add animated class to skill bars
    document.querySelectorAll('.skill-progress').forEach(progressBar => {
      progressBar.classList.add('animated');
    });
  });