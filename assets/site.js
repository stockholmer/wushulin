// Active navigation state
function setActiveNavState() {
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname.replace(/\/$/, '') || '/';
    if (linkPath === currentPath) {
      link.classList.add('is-active');
    }
  });
}

// Mobile navigation toggle
function initMobileNav() {
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('nav.nav');
  
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
    
    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
        nav.classList.remove('open');
      }
    });
    
    // Close mobile nav on window resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        nav.classList.remove('open');
      }
    });
  }
}

// Contact form handling
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    try {
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      // Form will be handled by Formspree or your backend
      // This is just for UX feedback
      
      // Show success message (you can customize this)
      setTimeout(() => {
        const successMsg = document.createElement('div');
        successMsg.style.cssText = 'padding: 1rem; background: #d4edda; border: 1px solid #c3e6cb; border-radius: 0.5rem; margin-top: 1rem; color: #155724;';
        successMsg.textContent = 'Message sent successfully! We\'ll get back to you soon.';
        form.parentNode.insertBefore(successMsg, form.nextSibling);
        
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Remove success message after 5 seconds
        setTimeout(() => successMsg.remove(), 5000);
      }, 1000);
    } catch (error) {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      
      // Show error message
      const errorMsg = document.createElement('div');
      errorMsg.style.cssText = 'padding: 1rem; background: #f8d7da; border: 1px solid #f5c6cb; border-radius: 0.5rem; margin-top: 1rem; color: #721c24;';
      errorMsg.textContent = 'There was an error sending your message. Please try again or contact us directly.';
      form.parentNode.insertBefore(errorMsg, form.nextSibling);
      
      setTimeout(() => errorMsg.remove(), 5000);
    }
  });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  setActiveNavState();
  initMobileNav();
  initContactForm();
  initSmoothScrolling();
});

// Lazy loading for images (if not supported natively)
function initLazyLoading() {
  if ('loading' in HTMLImageElement.prototype) {
    return; // Native lazy loading is supported
  }
  
  const images = document.querySelectorAll('img[loading="lazy"]');
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
}

// Performance: Initialize lazy loading
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLazyLoading);
} else {
  initLazyLoading();
}