// ================================
// NAVIGATION
// ================================

const navLinks = document.querySelectorAll('.nav-link');

// Smooth scroll for navigation
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update active nav on scroll
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ================================
// SMOOTH SCROLL
// ================================

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// SCROLL ANIMATIONS
// ================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all fade-in-up elements
document.querySelectorAll('.fade-in-up').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ================================
// CERTIFICATE MODAL
// ================================

const modal = document.getElementById('certificateModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const downloadLink = document.getElementById('downloadLink');

function openModal(imageSrc, title) {
    modal.classList.add('active');
    modalImage.src = imageSrc;
    modalTitle.textContent = title;
    downloadLink.href = imageSrc;
    downloadLink.download = title.replace(/\s+/g, '-').toLowerCase() + '.jpg';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on click outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ================================
// CERTIFICATE CARDS HOVER EFFECT
// ================================

const certificateCards = document.querySelectorAll('.certificate-card');

certificateCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ================================
// ACHIEVEMENT CARDS ANIMATION
// ================================

const achievementCards = document.querySelectorAll('.achievement-card');

achievementCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// ================================
// PARALLAX EFFECT ON HERO
// ================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ================================
// LAZY LOADING IMAGES
// ================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => imageObserver.observe(img));
}

// ================================
// ACTIVE NAV LINK HIGHLIGHT
// ================================

const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ================================
// SMOOTH REVEAL ON SCROLL
// ================================

const revealElements = document.querySelectorAll('.slide-in, .fade-in');

function reveal() {
    revealElements.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);
reveal(); // Initial check

// ================================
// PERFORMANCE OPTIMIZATIONS
// ================================

// Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handlers
window.addEventListener('scroll', debounce(() => {
    reveal();
}, 10));

// ================================
// CONSOLE EASTER EGG
// ================================

console.log('%c👋 Hello Developer!', 'color: #CD7F5E; font-size: 20px; font-weight: bold;');
console.log('%cWelcome to Gaurav Patil\'s Certificate Portfolio', 'color: #666; font-size: 14px;');
console.log('%cBuilt with ❤️ using vanilla JavaScript, HTML, and CSS', 'color: #999; font-size: 12px;');

// ================================
// INITIALIZE ON LOAD
// ================================

document.addEventListener('DOMContentLoaded', () => {
document.addEventListener('DOMContentLoaded', () => {
    console.log('Certificate Portfolio loaded successfully! 🎉');
    
    // Add initial animations
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach(el => {
            el.style.opacity = '1';
        });
    }, 100);
});
// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    });
});

// ================================
// ACHIEVEMENT CARDS ANIMATION
// ================================ (REMOVED)

// ================================
// PARALLAX EFFECT ON HERO
// ================================

function getTheme() {
    return localStorage.getItem('theme') || 'light';
}

// Apply saved theme on load
setTheme(getTheme());

// ================================
// ACCESSIBILITY ENHANCEMENTS
// ================================

// Keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('active')) {
        if (e.key === 'Tab') {
            // Trap focus inside modal
            const focusableElements = modal.querySelectorAll('button, a');
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    }
});

// Announce page changes to screen readers
    images.forEach(img => imageObserver.observe(img));
}

// ================================
// SMOOTH REVEAL ON SCROLL
// ================================

function trackEvent(category, action, label) {
    // Add your analytics tracking here
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Track certificate views
certificateCards.forEach(card => {
    card.addEventListener('click', () => {
        const certTitle = card.querySelector('h3').textContent;
        trackEvent('Certificate', 'View', certTitle);
    });
});

// Track navigation
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const section = link.textContent;
        trackEvent('Navigation', 'Click', section);
    });
});
// Track certificate views
const certificateCards = document.querySelectorAll('.certificate-card');
certificateCards.forEach(card => {
    card.addEventListener('click', () => {
        const certTitle = card.querySelector('h3').textContent;
        trackEvent('Certificate', 'View', certTitle);
    });
});