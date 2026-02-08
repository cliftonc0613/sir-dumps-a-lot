// Sir Dumps A Lot - Main JavaScript
// Implementing interactive features with performance optimization

document.addEventListener('DOMContentLoaded', function() {
    console.log('Sir Dumps A Lot - Big Dump Energy Loading...');
    
    // Initialize all interactive components
    initMobileMenu();
    initFAQAccordion();
    initSmoothScrolling();
    initClickToCall();
    initScrollAnimations();
    initFormHandling();
    initPerformanceOptimizations();
    
    console.log('Sir Dumps A Lot website ready! 🚛');
});

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (!mobileMenuBtn || !mobileMenu) return;
    
    mobileMenuBtn.addEventListener('click', function() {
        const isOpen = !mobileMenu.classList.contains('hidden');
        
        if (isOpen) {
            // Close menu
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.innerHTML = '<span class="material-icons">menu</span>';
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        } else {
            // Open menu
            mobileMenu.classList.remove('hidden');
            mobileMenuBtn.innerHTML = '<span class="material-icons">close</span>';
            mobileMenuBtn.setAttribute('aria-expanded', 'true');
        }
    });
    
    // Close menu when clicking on nav links
    const mobileNavLinks = mobileMenu.querySelectorAll('a[href^="#"]');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.innerHTML = '<span class="material-icons">menu</span>';
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.innerHTML = '<span class="material-icons">menu</span>';
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileMenuBtn.focus();
        }
    });
}

// FAQ Accordion Functionality
function toggleFaq(button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('.faq-icon');
    const isOpen = !content.classList.contains('hidden');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-content').forEach(item => {
        if (item !== content) {
            item.classList.add('hidden');
            const otherButton = item.previousElementSibling;
            const otherIcon = otherButton.querySelector('.faq-icon');
            otherButton.classList.remove('active');
            otherIcon.style.transform = 'rotate(0deg)';
        }
    });
    
    // Toggle current FAQ item
    if (isOpen) {
        content.classList.add('hidden');
        button.classList.remove('active');
        icon.style.transform = 'rotate(0deg)';
        button.setAttribute('aria-expanded', 'false');
    } else {
        content.classList.remove('hidden');
        button.classList.add('active');
        icon.style.transform = 'rotate(180deg)';
        button.setAttribute('aria-expanded', 'true');
    }
}

function initFAQAccordion() {
    const faqButtons = document.querySelectorAll('.faq-button');
    
    faqButtons.forEach(button => {
        button.setAttribute('aria-expanded', 'false');
        
        // Keyboard navigation support
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFaq(this);
            }
        });
    });
}

// Smooth Scrolling for Anchor Links
function initSmoothScrolling() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    
    anchors.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                
                // Account for sticky header
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                history.pushState(null, null, href);
                
                // Focus management for accessibility
                setTimeout(() => {
                    target.setAttribute('tabindex', '-1');
                    target.focus();
                    target.removeAttribute('tabindex');
                }, 1000);
            }
        });
    });
}

// Enhanced Click-to-Call Functionality
function initClickToCall() {
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    
    phoneLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Track phone call clicks (for analytics)
            trackEvent('phone_call', {
                phone_number: this.getAttribute('href').replace('tel:', ''),
                source_element: this.closest('section')?.id || 'unknown'
            });
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Scroll Animations with Intersection Observer
function initScrollAnimations() {
    // Only run animations if user hasn't requested reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    
    const animationElements = document.querySelectorAll('.service-card, .testimonial-card, .contact-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animationElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Form Handling (for future quote forms)
function initFormHandling() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const submitBtn = this.querySelector('[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Show loading state
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual endpoint)
            setTimeout(() => {
                alert('Thank you for your interest! We\'ll call you back within 30 minutes.');
                
                // Reset form
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Track form submission
                trackEvent('form_submit', {
                    form_name: this.getAttribute('data-form-name') || 'quote_request'
                });
            }, 1500);
        });
    });
}

// Performance Optimizations
function initPerformanceOptimizations() {
    // Lazy load images if browser doesn't support native lazy loading
    if ('loading' in HTMLImageElement.prototype) {
        console.log('Native lazy loading supported');
    } else {
        console.log('Loading lazy loading polyfill');
        // Implement intersection observer based lazy loading
        lazyLoadImages();
    }
    
    // Preload critical resources
    preloadCriticalResources();
    
    // Initialize service worker for caching (if available)
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(err => {
            console.log('Service worker registration failed');
        });
    }
}

function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

function preloadCriticalResources() {
    // Preload hero image
    const heroSection = document.querySelector('section[class*="bg-gradient"]');
    if (heroSection) {
        const heroImage = new Image();
        // heroImage.src = '/images/hero-bg.jpg'; // Uncomment when hero image is added
    }
    
    // Preload Google Fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preconnect';
    fontLink.href = 'https://fonts.gstatic.com';
    fontLink.crossOrigin = 'anonymous';
    document.head.appendChild(fontLink);
}

// Analytics Event Tracking
function trackEvent(eventName, parameters = {}) {
    // Google Analytics 4 event tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, parameters);
    }
    
    // Facebook Pixel tracking
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, parameters);
    }
    
    // Console log for debugging
    console.log('Event tracked:', eventName, parameters);
}

// Utility Functions

// Debounce function for performance
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Local Storage helpers
function setLocalStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn('LocalStorage not available');
    }
}

function getLocalStorage(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (e) {
        console.warn('LocalStorage not available');
        return null;
    }
}

// Emergency Contact Banner (can be activated remotely)
function showEmergencyBanner(message = "24/7 Emergency Service Available") {
    const banner = document.createElement('div');
    banner.className = 'urgent-banner fixed top-0 left-0 right-0 z-50';
    banner.innerHTML = `
        <div class="flex items-center justify-center space-x-4">
            <span class="material-icons">warning</span>
            <span>${message}</span>
            <a href="tel:8649032622" class="font-bold underline">(864) 903-2622</a>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4">
                <span class="material-icons">close</span>
            </button>
        </div>
    `;
    
    document.body.insertBefore(banner, document.body.firstChild);
    
    // Adjust page content to account for banner
    document.body.style.paddingTop = banner.offsetHeight + 'px';
    
    // Auto-hide after 30 seconds
    setTimeout(() => {
        if (banner.parentElement) {
            banner.remove();
            document.body.style.paddingTop = '';
        }
    }, 30000);
}

// Export functions for external use
window.SirDumpsALot = {
    toggleFaq,
    trackEvent,
    showEmergencyBanner,
    isInViewport
};

// Performance monitoring
window.addEventListener('load', function() {
    // Log load time for optimization
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log(`Site loaded in ${loadTime}ms`);
    
    // Track load time if analytics is available
    trackEvent('page_load_time', {
        load_time: loadTime,
        page_type: 'homepage'
    });
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    
    // Track errors for monitoring
    trackEvent('javascript_error', {
        error_message: e.message,
        error_filename: e.filename,
        error_line: e.lineno
    });
});

// Service Worker Registration (for offline functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}