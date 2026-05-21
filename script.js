// Tech Authority JavaScript - Professional Interactions

document.addEventListener('DOMContentLoaded', function() {

    // Remove loading state
    document.body.classList.remove('loading');

    // Smooth scrolling for anchor links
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

    // Navbar scroll effect
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Add/remove background based on scroll position
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScrollTop = scrollTop;
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.service-section, .social-proof, .contact-section').forEach(el => {
        observer.observe(el);
    });

    // Code typing animation for hero
    const codeLines = document.querySelectorAll('.code-lines span');
    codeLines.forEach((line, index) => {
        line.style.animationDelay = `${index * 0.5}s`;
    });

    // CTA hover effects
    document.querySelectorAll('.primary-cta').forEach(cta => {
        cta.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });

        cta.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Email click tracking
    document.querySelectorAll('a[href^="mailto"]').forEach(emailLink => {
        emailLink.addEventListener('click', function() {
            // Track email clicks for analytics (add your tracking code here)
            console.log('Email click:', this.href);
        });
    });

    // Performance: Lazy load animations
    const lazyAnimations = document.querySelectorAll('.growth-path, .testimonial, .contact-option');

    const animationObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });

    lazyAnimations.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animationObserver.observe(element);
    });

    // Add subtle parallax to hero background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const codeBackground = document.querySelector('.hero-code-bg');

        if (codeBackground && scrolled < window.innerHeight) {
            const rate = scrolled * -0.3;
            codeBackground.style.transform = `translateY(${rate}px)`;
        }
    });

    // Keyboard navigation accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // Service section toggle (for mobile if needed)
    const serviceHeaders = document.querySelectorAll('.section-title');
    serviceHeaders.forEach(header => {
        header.addEventListener('click', function(e) {
            // Only on mobile screens
            if (window.innerWidth <= 768) {
                const serviceSection = this.closest('.service-section');
                const serviceGrid = serviceSection.querySelector('.service-grid');

                if (serviceGrid.style.display === 'none') {
                    serviceGrid.style.display = 'grid';
                    this.classList.remove('collapsed');
                } else {
                    serviceGrid.style.display = 'none';
                    this.classList.add('collapsed');
                }
            }
        });
    });

    // Form submission handling (if forms are added later)
    function handleFormSubmission(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const submitButton = form.querySelector('[type="submit"]');
            const originalText = submitButton.textContent;

            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            // Add your form submission logic here
            setTimeout(() => {
                submitButton.textContent = 'Sent!';
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                }, 2000);
            }, 1500);
        });
    }

    // Initialize any forms
    document.querySelectorAll('form').forEach(handleFormSubmission);

});

// Additional CSS for JavaScript-enhanced elements
const additionalStyles = `
    .navbar.scrolled {
        background: rgba(10, 10, 10, 0.98);
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
    }

    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }

    .keyboard-navigation *:focus {
        outline: 2px solid var(--accent-primary);
        outline-offset: 2px;
    }

    .section-title.collapsed::after {
        content: ' [+]';
        color: var(--accent-primary);
        font-family: var(--font-mono);
    }

    @media (max-width: 768px) {
        .section-title {
            cursor: pointer;
        }
    }

    /* Preload styles for better performance */
    .growth-path,
    .testimonial,
    .contact-option {
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// SEO and Analytics Helper Functions
window.FocentraAI = {
    trackConversion: function(type, value) {
        // Add your analytics tracking here
        console.log('Conversion tracked:', type, value);

        // Example: Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', 'conversion', {
                'event_category': 'engagement',
                'event_label': type,
                'value': value
            });
        }
    },

    trackScroll: function(percentage) {
        // Track scroll depth for engagement metrics
        if (percentage >= 75 && !this.scrollTracked) {
            this.trackConversion('scroll_depth', 75);
            this.scrollTracked = true;
        }
    }
};

// Scroll depth tracking
let maxScroll = 0;
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;

    if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
        window.FocentraAI.trackScroll(maxScroll);
    }
});

// Console branding (easter egg for developers)
console.log(`
%c[Focentra AI]%c Website built with Claude Code
%cTech Authority • AEO Optimization • GTM Engineering

Need AI-powered growth for your B2B SaaS?
Email: danydalal10@gmail.com
`,
'color: #00d4ff; font-weight: bold; font-family: monospace;',
'color: #a0a0a0; font-family: monospace;',
'color: #666; font-family: monospace; font-size: 12px;'
);