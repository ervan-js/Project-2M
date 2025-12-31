// Main JavaScript for DERAVEN Website

document.addEventListener('DOMContentLoaded', function() {
    console.log('DERAVEN Digital Solutions - Website loaded');
    
    // Initialize all components
    initMobileMenu();
    initButtons();
    initAnimations();
    initCurrentYear();
    initScrollEffects();
    initServiceCards();
});

// Mobile Menu Functionality
function initMobileMenu() {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const navDesktop = document.querySelector('.nav-desktop');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            const isVisible = navDesktop.style.display === 'flex';
            
            if (window.innerWidth < 768) {
                if (!isVisible) {
                    navDesktop.style.display = 'flex';
                    navDesktop.style.flexDirection = 'column';
                    navDesktop.style.position = 'absolute';
                    navDesktop.style.top = '100%';
                    navDesktop.style.left = '0';
                    navDesktop.style.right = '0';
                    navDesktop.style.backgroundColor = 'var(--background-dark)';
                    navDesktop.style.padding = '2rem';
                    navDesktop.style.borderTop = '1px solid var(--surface-light)';
                    navDesktop.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.3)';
                    navDesktop.style.gap = '1.5rem';
                    navDesktop.style.zIndex = '1000';
                } else {
                    navDesktop.style.display = 'none';
                }
            }
        });
    }
    
    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth < 768) {
                navDesktop.style.display = 'none';
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (window.innerWidth < 768) {
            const isClickInsideNav = navDesktop.contains(event.target);
            const isClickOnToggle = menuToggle.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnToggle && navDesktop.style.display === 'flex') {
                navDesktop.style.display = 'none';
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) {
            navDesktop.style.display = 'flex';
            navDesktop.style.flexDirection = 'row';
            navDesktop.style.position = 'static';
            navDesktop.style.backgroundColor = 'transparent';
            navDesktop.style.padding = '0';
            navDesktop.style.borderTop = 'none';
            navDesktop.style.boxShadow = 'none';
        } else {
            navDesktop.style.display = 'none';
        }
    });
}

// Initialize Button Functionality
function initButtons() {
    // Contact Button
    const contactBtn = document.getElementById('contactBtn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function() {
            alert('Terima kasih! Silakan hubungi kami di:\nEmail: info@deraven.com\nTelepon: (021) 1234-5678');
        });
    }
    
    // Learn More Button
    const learnMoreBtn = document.getElementById('learnMoreBtn');
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function() {
            alert('Mari kita bicara tentang bagaimana DERAVEN dapat membantu bisnis Anda berkembang dengan solusi digital terbaik!');
        });
    }
    
    // Portfolio Button
    const portfolioBtn = document.getElementById('portfolioBtn');
    if (portfolioBtn) {
        portfolioBtn.addEventListener('click', function() {
            alert('Portofolio kami sedang dipersiapkan. Akan segera tersedia!');
        });
    }
    
    // View All Services Link
    const viewAllServices = document.getElementById('viewAllServices');
    if (viewAllServices) {
        viewAllServices.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Semua layanan kami akan ditampilkan di sini.');
        });
    }
    
    // Footer Links
    document.querySelectorAll('.footer-col a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page') || this.textContent;
            alert(`Halaman "${page}" sedang dalam pengembangan.`);
        });
    });
    
    // Social Media Links
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const social = this.getAttribute('data-social') || 'social';
            alert(`Kunjungi kami di ${social.toUpperCase()} (link sedang dipersiapkan).`);
        });
    });
}

// Initialize Service Cards
function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        // Service Detail Button
        const detailBtn = card.querySelector('.service-link-btn');
        if (detailBtn) {
            detailBtn.addEventListener('click', function() {
                const service = this.getAttribute('data-service') || 'layanan';
                const serviceName = this.closest('.service-body').querySelector('.card-title').textContent;
                alert(`Detail layanan "${serviceName}" akan ditampilkan di sini.`);
            });
        }
    });
}

// Initialize Animations
function initAnimations() {
    // Add fade-in animation to cards when they come into view
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe value cards and service cards
    document.querySelectorAll('.value-card, .service-card').forEach(card => {
        observer.observe(card);
    });
}

// Update Copyright Year
function initCurrentYear() {
    const copyrightElement = document.getElementById('copyrightYear');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        copyrightElement.textContent = `© ${currentYear} DERAVEN DIGITAL SOLUTIONS. All rights reserved.`;
    }
}

// Scroll Effects
function initScrollEffects() {
    const header = document.querySelector('.site-header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add background when scrolling
        if (scrollTop > 50) {
            header.style.backgroundColor = 'rgba(10, 25, 41, 0.98)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'rgba(10, 25, 41, 0.95)';
            header.style.backdropFilter = 'blur(8px)';
        }
        
        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add subtle animation to hero
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroButtons = document.querySelector('.hero-buttons');
    
    if (heroTitle) heroTitle.style.animation = 'fadeIn 0.8s ease-out';
    if (heroDescription) heroDescription.style.animation = 'fadeIn 1s ease-out';
    if (heroButtons) heroButtons.style.animation = 'fadeIn 1.2s ease-out';
});