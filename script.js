/* =============================================
   BHAVYA MALVIYA | PREMIUM PORTFOLIO
   Master JavaScript
   ============================================= */

(function() {
  'use strict';

  function debounce(fn, ms) {
    let timer;
    return function() {
      clearTimeout(timer);
      timer = setTimeout(fn, ms);
    };
  }

  /* =============================================
     NAVIGATION
     ============================================= */
  (function initNavigation() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navbar) return;

    function onScroll() {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      updateActiveSection();
    }

    function updateActiveSection() {
      const sections = document.querySelectorAll('section[id], .hero');
      let current = 'home';
      sections.forEach(function(section) {
        var top = section.offsetTop - 200;
        var bottom = top + section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom) {
          current = section.id;
        }
      });
      navLinks.forEach(function(link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggle && menu) {
      toggle.addEventListener('click', function() {
        var expanded = toggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
        toggle.setAttribute('aria-expanded', expanded);
        toggle.classList.toggle('active');
        menu.classList.toggle('active');
      });

      navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
          toggle.classList.remove('active');
          menu.classList.remove('active');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && menu.classList.contains('active')) {
          toggle.classList.remove('active');
          menu.classList.remove('active');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  })();

  /* =============================================
     SMOOTH SCROLL
     ============================================= */
  (function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        if (href === '#') return;
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  })();

  /* =============================================
     SCROLL PROGRESS BAR
     ============================================= */
  (function initScrollProgress() {
    var bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', function() {
      var h = document.documentElement;
      var total = h.scrollHeight - h.clientHeight;
      var pct = (h.scrollTop / total) * 100;
      bar.style.width = pct + '%';
    }, { passive: true });
  })();

  /* =============================================
     CURSOR GLOW
     ============================================= */
  (function initCursorGlow() {
    var glow = document.getElementById('cursor-glow');
    if (!glow) return;
    if (window.matchMedia('(hover: none)').matches) {
      glow.style.display = 'none';
      return;
    }
    var raf = null;
    document.addEventListener('mousemove', function(e) {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function() {
        glow.style.transform = 'translate(' + (e.clientX - 250) + 'px, ' + (e.clientY - 250) + 'px)';
        raf = null;
      });
    }, { passive: true });
    document.addEventListener('mouseleave', function() { glow.style.opacity = '0'; });
    document.addEventListener('mouseenter', function() { glow.style.opacity = '1'; });
  })();

  /* =============================================
     TYPING EFFECT
     ============================================= */
  (function initTyping() {
    var roles = [
      'Aspiring Full Stack Web Developer',
      'Founder, Techno Web Services'
    ];
    var el = document.getElementById('typing-text');
    if (!el) return;
    var roleIndex = 0, charIndex = 0, isDeleting = false, isPaused = false;
    var speed = 70;

    function type() {
      var current = roles[roleIndex];
      if (isPaused) {
        isPaused = false;
        setTimeout(type, 2200);
        return;
      }
      if (!isDeleting) {
        el.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          isPaused = true;
          isDeleting = true;
          setTimeout(type, 2800);
          return;
        }
        speed = 50 + Math.random() * 50;
      } else {
        el.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(type, 600);
          return;
        }
        speed = 25 + Math.random() * 25;
      }
      setTimeout(type, speed);
    }
    setTimeout(type, 500);
  })();

  /* =============================================
     PARTICLES
     ============================================= */
  (function initParticles() {
    var canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      canvas.style.display = 'none';
      return;
    }
    var ctx = canvas.getContext('2d');
    var particles = [];
    var mouseX = 0, mouseY = 0;
    var animId;

    function resize() {
      var parent = canvas.parentElement;
      canvas.width = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
    }

    function createParticles(count) {
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          size: Math.random() * 3 + 0.5,
          opacity: Math.random() * 0.4 + 0.1,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var dx = (mouseX - canvas.width / 2) * 0.00003;
      var dy = (mouseY - canvas.height / 2) * 0.00003;

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.phase += 0.008;
        var pulse = p.opacity + Math.sin(p.phase) * 0.08;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(181, 126, 220, ' + Math.max(0, Math.min(1, pulse)) + ')';
        ctx.fill();

        p.x += p.vx + dx;
        p.y += p.vy + dy;

        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;
      }

      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx2 = particles[i].x - particles[j].x;
          var dy2 = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = 'rgba(181, 126, 220, ' + (0.06 * (1 - dist / 130)) + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    }

    function init() {
      resize();
      createParticles(Math.min(80, Math.floor(window.innerWidth / 12)));
      draw();
    }

    window.addEventListener('resize', debounce(function() {
      resize();
      createParticles(Math.min(80, Math.floor(window.innerWidth / 12)));
    }, 200));

    document.addEventListener('mousemove', function(e) {
      var rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    }, { passive: true });

    init();
  })();

  /* =============================================
     SCROLL REVEAL - Intersection Observer
     ============================================= */
  (function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var revealSelectors = '.reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .reveal-zoom';
    var elements = document.querySelectorAll(revealSelectors);

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var delay = entry.target.style.transitionDelay || entry.target.dataset.delay || '0s';
          entry.target.style.transitionDelay = delay;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(function(el) { observer.observe(el); });
  })();

  /* =============================================
     COUNTER ANIMATION
     ============================================= */
  (function initCounters() {
    var counters = document.querySelectorAll('.stat-number, .achievement-counter');

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var target = parseInt(entry.target.getAttribute('data-target'));
          var suffix = entry.target.getAttribute('data-suffix') || '';
          animateCounter(entry.target, target, suffix);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(function(c) { observer.observe(c); });

    function animateCounter(el, target, suffix) {
      var current = 0;
      var steps = Math.min(target, 40);
      var increment = target / steps;
      var duration = 1500;
      var interval = duration / steps;
      var timer = setInterval(function() {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current) + suffix;
      }, interval);
    }
  })();

  /* =============================================
     SKILL BAR ANIMATION
     ============================================= */
  (function initSkillBars() {
    var skillCards = document.querySelectorAll('.skill-card');

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var bar = entry.target.querySelector('.skill-bar-fill');
          if (bar) {
            var level = entry.target.getAttribute('data-skill-level');
            setTimeout(function() {
              bar.style.width = level + '%';
            }, 200);
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    skillCards.forEach(function(card) { observer.observe(card); });
  })();

  /* =============================================
     BACK TO TOP
     ============================================= */
  (function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', function() {
      if (window.scrollY > 500) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });
  })();

  /* =============================================
     HERO PARALLAX
     ============================================= */
  (function initHeroParallax() {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    hero.addEventListener('mousemove', function(e) {
      var rect = hero.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;

      var content = hero.querySelector('.hero-content');
      var floats = hero.querySelectorAll('.float-el');

      if (content) {
        content.style.transform = 'translate(' + (x * 12) + 'px, ' + (y * 12) + 'px)';
      }
      floats.forEach(function(el, i) {
        var speed = 8 + i * 2;
        el.style.transform = 'translate(' + (x * speed * -1) + 'px, ' + (y * speed * -1) + 'px)';
      });
    });

    hero.addEventListener('mouseleave', function() {
      var content = hero.querySelector('.hero-content');
      var floats = hero.querySelectorAll('.float-el');
      if (content) content.style.transform = '';
      floats.forEach(function(el) { el.style.transform = ''; });
    });
  })();

  /* =============================================
     CARD TILT EFFECT (3D)
     ============================================= */
  (function initCardTilt() {
    var cards = document.querySelectorAll('.tilt-card');
    if (!cards.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;

    cards.forEach(function(card) {
      card.addEventListener('mousemove', function(e) {
        var rect = this.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = (y - centerY) / centerY * -6;
        var rotateY = (x - centerX) / centerX * 6;
        this.style.transform =
          'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale3d(1.02, 1.02, 1.02)';
      });

      card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  })();

  /* =============================================
     BUTTON RIPPLE
     ============================================= */
  (function initRipple() {
    var rippleElements = document.querySelectorAll('.btn, .social-icon, .project-link-btn, .footer-social-icon');
    rippleElements.forEach(function(el) {
      el.addEventListener('click', function(e) {
        var ripple = document.createElement('span');
        ripple.style.cssText =
          'position:absolute;border-radius:50%;background:rgba(255,255,255,0.2);' +
          'transform:scale(0);animation:rippleAnim 0.6s ease-out;pointer-events:none;';

        var rect = this.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(function() { ripple.remove(); }, 600);
      });
    });
  })();

  /* =============================================
     INJECT RIPPLE ANIMATION
     ============================================= */
  (function injectRippleKeyframes() {
    if (document.getElementById('ripple-keyframes-style')) return;
    var style = document.createElement('style');
    style.id = 'ripple-keyframes-style';
    style.textContent =
      '@keyframes rippleAnim {to {transform:scale(4);opacity:0;}}';
    document.head.appendChild(style);
  })();

  /* =============================================
     DOWNLOAD RESUME
     ============================================= */
  (function initResumeDownload() {
    var btn = document.getElementById('download-resume');
    if (!btn) return;

    btn.addEventListener('click', function(e) {
      e.preventDefault();

      var html = '<!DOCTYPE html><html><head><meta charset="UTF-8">' +
        '<title>Bhavya Malviya - Resume</title>' +
        '<style>' +
        'body{font-family:Inter,sans-serif;padding:40px;max-width:800px;margin:auto;color:#1a1a2e;}' +
        'h1{font-size:2.2rem;margin-bottom:4px;}' +
        '.role{color:#6d3fd1;font-size:1.1rem;margin-bottom:4px;}' +
        '.founder{color:#9b5fc0;font-size:0.95rem;margin-bottom:16px;}' +
        '.contact-info{display:flex;flex-wrap:wrap;gap:16px;margin-bottom:24px;font-size:0.9rem;color:#555;}' +
        '.section-title{font-size:1.2rem;font-weight:600;border-bottom:2px solid #8b5cf6;padding-bottom:4px;margin:24px 0 12px;}' +
        '.skill-tag{display:inline-block;padding:4px 14px;background:#f0f0ff;border-radius:20px;font-size:0.85rem;margin:3px;color:#333;}' +
        '.project-item{margin-bottom:16px;}' +
        '.project-item h3{margin-bottom:4px;}' +
        '.project-item p{color:#555;font-size:0.9rem;}' +
        '.exp-item{margin-bottom:16px;}' +
        '.exp-item h3{margin-bottom:2px;}' +
        '.exp-item .meta{color:#6d3fd1;font-size:0.85rem;margin-bottom:6px;}' +
        '.exp-item ul{margin:0;padding-left:20px;}' +
        '.exp-item li{margin-bottom:4px;font-size:0.9rem;color:#555;}' +
        'hr{border:none;border-top:1px solid #eee;margin:24px 0;}' +
        '</style></head><body>';

      html += '<h1>Bhavya Malviya</h1>' +
        '<div class="role">Aspiring Full Stack Web Developer</div>' +
        '<div class="founder">Founder, Techno Web Services</div>' +
        '<div class="contact-info">' +
        '<span>bhavya200810m@gmail.com</span>' +
        '<span>+91 8357050334</span>' +
        '<span>Indore, Madhya Pradesh, India</span>' +
        '<span>github.com/bhavyamalviya0810</span>' +
        '<span>linkedin.com/in/bhavya-malviya-05b2a8415</span>' +
        '</div>' +

        '<div class="section-title">Professional Summary</div>' +
        '<p>Motivated and self-driven developer passionate about web development, SaaS products, and technology entrepreneurship. Experienced in building real-world digital products focused on productivity, wellness, customer management, and user experience. Class 12 PCM student managing real-world development projects while pursuing education.</p>' +

        '<div class="section-title">Skills</div>' +
        '<div>' +
        '<span class="skill-tag">HTML5</span>' +
        '<span class="skill-tag">CSS3</span>' +
        '<span class="skill-tag">JavaScript</span>' +
        '<span class="skill-tag">Bootstrap</span>' +
        '<span class="skill-tag">Python</span>' +
        '<span class="skill-tag">Firebase</span>' +
        '<span class="skill-tag">Git</span>' +
        '<span class="skill-tag">GitHub</span>' +
        '<span class="skill-tag">Netlify</span>' +
        '<span class="skill-tag">Responsive Design</span>' +
        '<span class="skill-tag">SaaS Development</span>' +
        '<span class="skill-tag">UI Development</span>' +
        '<span class="skill-tag">Firebase Auth</span>' +
        '</div>' +

        '<div class="section-title">Projects</div>' +
        '<div class="project-item"><h3>PrepNest</h3><p>Student productivity platform for syllabus tracking, test management, daily reports, and task organization.</p></div>' +
        '<div class="project-item"><h3>Glowmory</h3><p>Digital memory preservation platform for storing memories and sending personalized wishes.</p></div>' +
        '<div class="project-item"><h3>Healaven</h3><p>Mental wellness platform featuring gratitude journaling, community support, and relaxation tools.</p></div>' +
        '<div class="project-item"><h3>ServPing</h3><p>Customer management platform designed to organize customer data and streamline business operations.</p></div>' +
        '<div class="project-item"><h3>CodeAlpha Calculator</h3><p>Responsive calculator supporting arithmetic operations with a clean interface.</p></div>' +
        '<div class="project-item"><h3>CodeAlpha Image Gallery</h3><p>Responsive image gallery with filtering and modern UI.</p></div>' +

        '<div class="section-title">Experience</div>' +
        '<div class="exp-item">' +
        '<h3>Founder &amp; Web Developer - Techno Web Services</h3>' +
        '<div class="meta">Present</div>' +
        '<ul><li>Developing websites and web applications</li><li>Building SaaS solutions</li><li>Managing deployment and maintenance</li><li>Working with Firebase backend services</li><li>Delivering client-focused digital solutions</li></ul>' +
        '</div>' +
        '<div class="exp-item">' +
        '<h3>Frontend Development Intern - CodeAlpha</h3>' +
        '<div class="meta">June 2026 - July 2026</div>' +
        '<ul><li>Calculator Application development</li><li>Image Gallery Website development</li><li>Portfolio Website development</li></ul>' +
        '</div>' +

        '<div class="section-title">Achievements</div>' +
        '<ul>' +
        '<li>Founder of Techno Web Services</li>' +
        '<li>Built and deployed 6 live web applications</li>' +
        '<li>Selected for CodeAlpha Frontend Development Internship Programme</li>' +
        '<li>Developed productivity, wellness, customer management, and memory-preservation platforms</li>' +
        '<li>Managing real-world development projects while pursuing Class 12 education</li>' +
        '</ul>' +

        '<hr><p style="text-align:center;color:#888;font-size:0.85rem;">Bhavya Malviya | bhavya200810m@gmail.com | +91 8357050334</p>' +
        '</body></html>';

      var blob = new Blob([html], { type: 'text/html' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'Bhavya_Malviya_Resume.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  })();

  /* =============================================
     CONTACT FORM
     ============================================= */
  (function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var btn = document.getElementById('form-submit-btn');
    var status = document.getElementById('form-status');

    function showStatus(msg, type) {
      if (!status) return;
      status.textContent = msg;
      status.className = 'form-status ' + type;
    }

    function clearErrors() {
      form.querySelectorAll('.form-error').forEach(function(el) { el.textContent = ''; });
      form.querySelectorAll('.form-input.error').forEach(function(el) { el.classList.remove('error'); });
    }

    function validateField(id) {
      var input = document.getElementById(id);
      if (!input) return true;
      var error = input.parentElement.querySelector('.form-error');
      if (input.hasAttribute('required') && !input.value.trim()) {
        if (error) error.textContent = 'This field is required';
        input.classList.add('error');
        return false;
      }
      if (id === 'form-email' && input.value.trim()) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value.trim())) {
          if (error) error.textContent = 'Please enter a valid email address';
          input.classList.add('error');
          return false;
        }
      }
      input.classList.remove('error');
      if (error) error.textContent = '';
      return true;
    }

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      clearErrors();

      var valid = true;
      valid = validateField('form-name') && valid;
      valid = validateField('form-email') && valid;
      valid = validateField('form-message') && valid;

      if (!valid) {
        showStatus('Please fill in all required fields correctly.', 'error');
        return;
      }

      var name = document.getElementById('form-name').value.trim();
      var email = document.getElementById('form-email').value.trim();
      var subject = document.getElementById('form-subject').value.trim() || 'Portfolio Inquiry';
      var message = document.getElementById('form-message').value.trim();

      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      showStatus('', '');

      var mailtoLink = 'mailto:bhavya200810m@gmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(
          'Name: ' + name + '\n' +
          'Email: ' + email + '\n\n' +
          'Message:\n' + message
        );

      setTimeout(function() {
        window.location.href = mailtoLink;
        showStatus('Message sent successfully! Thank you for reaching out.', 'success');
        btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        setTimeout(function() {
          btn.innerHTML = '<i class="fas fa-paper-plane"></i> <span>Send Message</span>';
          btn.disabled = false;
          form.reset();
          setTimeout(function() { showStatus('', ''); }, 4000);
        }, 2000);
      }, 600);
    });

    ['form-name', 'form-email', 'form-message'].forEach(function(id) {
      var input = document.getElementById(id);
      if (input) {
        input.addEventListener('blur', function() { validateField(id); });
        input.addEventListener('input', function() {
          this.classList.remove('error');
          var error = this.parentElement.querySelector('.form-error');
          if (error) error.textContent = '';
        });
      }
    });
  })();

  /* =============================================
     CONSOLE BRANDING
     ============================================= */
  console.log('%c Bhavya Malviya ', 'background:#8B5CF6;color:#fff;font-size:1.4rem;padding:10px 20px;border-radius:6px;font-weight:bold;');
  console.log('%c Aspiring Full Stack Web Developer | Founder, Techno Web Services ', 'color:#B57EDC;font-size:0.9rem;');
  console.log('%c Portfolio built with vanilla HTML, CSS & JavaScript ', 'color:#8B7A9F;font-size:0.8rem;');

})();
