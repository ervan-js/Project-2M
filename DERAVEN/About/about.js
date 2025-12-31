// =========================================
// WEBSITE FUNCTIONALITY - DERAVEN DIGITAL SOLUTIONS
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Deraven Digital Solutions - Website loaded');
    
    // =========================================
    // MOBILE NAVIGATION TOGGLE
    // =========================================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', function() {
            mainNav.classList.toggle('mobile-active');
            
            // Toggle icon
            const icon = this.querySelector('.material-symbols-outlined');
            if (icon.textContent === 'menu') {
                icon.textContent = 'close';
            } else {
                icon.textContent = 'menu';
            }
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mainNav.contains(event.target) && 
                !mobileToggle.contains(event.target) && 
                mainNav.classList.contains('mobile-active')) {
                mainNav.classList.remove('mobile-active');
                mobileToggle.querySelector('.material-symbols-outlined').textContent = 'menu';
            }
        });
    }
    
    // =========================================
    // HEADER SCROLL EFFECT
    // =========================================
    const siteHeader = document.querySelector('.site-header');
    
    function handleScroll() {
        if (window.scrollY > 100) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initialize
    
    // =========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (mainNav && mainNav.classList.contains('mobile-active')) {
                    mainNav.classList.remove('mobile-active');
                    mobileToggle.querySelector('.material-symbols-outlined').textContent = 'menu';
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // =========================================
    // ANIMATE STATS ON SCROLL
    // =========================================
    const statItems = document.querySelectorAll('.stat-item h3');
    
    function animateStats() {
        statItems.forEach(stat => {
            const rect = stat.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
            
            if (isVisible && !stat.classList.contains('animated')) {
                const finalValue = parseInt(stat.textContent);
                const hasPlus = stat.textContent.includes('+');
                let currentValue = 0;
                const increment = finalValue / 30;
                
                const counter = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= finalValue) {
                        stat.textContent = finalValue + (hasPlus ? '+' : '');
                        clearInterval(counter);
                    } else {
                        stat.textContent = Math.floor(currentValue) + (hasPlus ? '+' : '');
                    }
                }, 50);
                
                stat.classList.add('animated');
            }
        });
    }
    
    window.addEventListener('scroll', animateStats);
    animateStats(); // Initialize
    
    // =========================================
    // CONTACT BUTTONS FUNCTIONALITY
    // =========================================
    const contactButtons = document.querySelectorAll('.btn-primary');
    
    contactButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Animation effect
            this.classList.add('loading');
            
            // Simulate API call
            setTimeout(() => {
                this.classList.remove('loading');
                
                // Show success message
                const originalText = this.textContent;
                this.textContent = 'Pesan Terkirim!';
                this.style.backgroundColor = '#4CAF50';
                
                // Revert after 2 seconds
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.backgroundColor = '';
                }, 2000);
                
                console.log('Contact button clicked - Message sent');
            }, 1000);
        });
    });
    
    // =========================================
    // TEAM MEMBER INTERACTIONS
    // =========================================
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            // Add z-index for hover effect
            teamMembers.forEach(m => {
                m.style.zIndex = '1';
            });
            this.style.zIndex = '10';
        });
        
        // Click to show more info
        member.addEventListener('click', function() {
            const name = this.querySelector('.member-name').textContent;
            const role = this.querySelector('.member-role').textContent;
            
            // Create modal
            const modal = document.createElement('div');
            modal.className = 'team-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <button class="modal-close">&times;</button>
                    <div class="modal-avatar">
                        ${this.querySelector('.avatar-container').innerHTML}
                    </div>
                    <h3>${name}</h3>
                    <p class="modal-role">${role}</p>
                    <p class="modal-bio">${this.querySelector('.member-bio').textContent}</p>
                    <button class="btn btn-primary">Hubungi ${name.split(' ')[0]}</button>
                </div>
            `;
            
            // Style modal
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                opacity: 0;
                animation: fadeIn 0.3s ease forwards;
            `;
            
            document.body.appendChild(modal);
            
            // Close modal functionality
            modal.querySelector('.modal-close').addEventListener('click', () => {
                modal.style.animation = 'fadeOut 0.3s ease forwards';
                setTimeout(() => modal.remove(), 300);
            });
            
            // Close on background click
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.animation = 'fadeOut 0.3s ease forwards';
                    setTimeout(() => modal.remove(), 300);
                }
            });
        });
    });
    
    // =========================================
    // FORM VALIDATION (if forms added later)
    // =========================================
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    input.style.borderColor = '#f44336';
                    isValid = false;
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (isValid) {
                console.log('Form submitted successfully');
                this.reset();
            }
        });
    });
    
    // =========================================
    // LAZY LOAD IMAGES
    // =========================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // =========================================
    // CURRENT YEAR IN FOOTER
    // =========================================
    const yearElement = document.querySelector('.copyright');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = yearElement.textContent.replace('2023', currentYear);
    }
    
    // =========================================
    // ADD CSS ANIMATIONS FOR MODAL
    // =========================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        .team-modal .modal-content {
            background: var(--surface-light);
            padding: 40px;
            border-radius: 20px;
            max-width: 500px;
            width: 90%;
            text-align: center;
            position: relative;
            border: 1px solid rgba(255, 255, 255, 0.1);
            animation: slideUp 0.4s ease;
        }
        
        @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        .modal-close {
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            color: var(--text-muted);
            font-size: 24px;
            cursor: pointer;
            transition: var(--transition);
        }
        
        .modal-close:hover {
            color: var(--primary);
        }
        
        .modal-avatar {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            overflow: hidden;
            margin: 0 auto 20px;
            border: 4px solid var(--primary);
        }
        
        .modal-avatar img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .modal-role {
            color: var(--primary);
            font-weight: 600;
            margin: 10px 0 20px;
        }
        
        .modal-bio {
            margin: 20px 0;
            line-height: 1.6;
        }
    `;
    
    document.head.appendChild(style);
    
    // =========================================
    // INITIALIZATION COMPLETE
    // =========================================
    console.log('All functionalities initialized successfully');
});

// =========================================
// ADDITIONAL UTILITY FUNCTIONS
// =========================================

// Debounce function for scroll events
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

// Detect device type
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Add class to body for device detection
if (isMobileDevice()) {
    document.body.classList.add('mobile-device');
} else {
    document.body.classList.add('desktop-device');
}

// Handle page visibility change
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('Page is now hidden');
    } else {
        console.log('Page is now visible');
    }
});

// Error handling for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        console.log(`Failed to load image: ${this.src}`);
        this.style.opacity = '0.5';
        
        // Set a fallback image
        if (!this.hasAttribute('data-fallback-set')) {
            this.src = 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
            this.setAttribute('data-fallback-set', 'true');
        }
    });
});