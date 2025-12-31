// DOM Elements
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileNav = document.querySelector('.mobile-nav');
const mobileCloseBtn = document.querySelector('.mobile-close-btn');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const contactModal = document.getElementById('contactModal');
const modalClose = document.querySelector('.modal-close');
const openContactModalBtns = document.querySelectorAll('.open-contact-modal');
const contactForm = document.getElementById('contactForm');
const successToast = document.getElementById('successToast');
const mapContainer = document.querySelector('.map-container');

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    mobileNav.classList.add('active');
    document.body.style.overflow = 'hidden';
});

mobileCloseBtn.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
});

mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Modal Functions
openContactModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

modalClose.addEventListener('click', () => {
    contactModal.classList.remove('active');
    document.body.style.overflow = '';
});

contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) {
        contactModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Contact Form Submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = `
        <span class="loading-spinner" style="width: 20px; height: 20px;"></span>
        <span>Mengirim...</span>
    `;
    submitBtn.disabled = true;
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Show success message
    showToast('Pesan berhasil dikirim!');
    
    // Reset form
    contactForm.reset();
    
    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    
    // Close modal if open
    contactModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Toast Notification
function showToast(message) {
    const toastMessage = successToast.querySelector('.toast-message');
    toastMessage.textContent = message;
    
    successToast.classList.add('active');
    
    setTimeout(() => {
        successToast.classList.remove('active');
    }, 3000);
}

// Scroll Animations
function checkScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.9) {
            element.classList.add('visible');
        }
    });
}

// Initialize Map
function initMap() {
    // In a real implementation, you would use Google Maps API
    // For demo purposes, we'll use a static image with enhanced styling
    const mapElement = document.querySelector('.map-image');
    
    // Create a more interactive looking map placeholder
    mapElement.innerHTML = `
        <div class="map-placeholder" style="width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem;">
            <div style="width: 60px; height: 60px; background: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 1rem; animation: pulse 2s infinite;">
                <span class="material-symbols-outlined" style="color: white; font-size: 2rem;">location_on</span>
            </div>
            <h3 style="color: var(--text-main); margin-bottom: 0.5rem;">Jakarta, Indonesia</h3>
            <p style="color: var(--text-muted); text-align: center; max-width: 300px;">
                Jl. Jendral Sudirman No. Kav 52-53, Jakarta Selatan
            </p>
            <button class="btn btn-primary" style="margin-top: 1rem;" id="loadMapBtn">
                <span>Load Interactive Map</span>
            </button>
        </div>
    `;
    
    // Add event listener to the load map button
    document.getElementById('loadMapBtn')?.addEventListener('click', () => {
        // In a real implementation, this would load the Google Maps API
        showToast('Loading interactive map...');
        
        // Simulate map loading
        setTimeout(() => {
            mapElement.innerHTML = `
                <div style="width: 100%; height: 100%; background: linear-gradient(135deg, var(--surface-light), var(--surface-dark)); display: flex; align-items: center; justify-content: center; position: relative;">
                    <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);">
                        <div style="width: 20px; height: 20px; background: var(--primary); border-radius: 50%; box-shadow: 0 0 0 10px rgba(33, 150, 243, 0.3); animation: pulse 2s infinite;"></div>
                    </div>
                    <div style="position: absolute; top: 30%; left: 40%; width: 40px; height: 40px; background: rgba(255, 255, 255, 0.1); border-radius: 4px;"></div>
                    <div style="position: absolute; top: 40%; left: 60%; width: 60px; height: 30px; background: rgba(255, 255, 255, 0.1); border-radius: 4px;"></div>
                    <div style="position: absolute; top: 60%; left: 30%; width: 80px; height: 20px; background: rgba(255, 255, 255, 0.1); border-radius: 4px;"></div>
                    <div style="color: var(--text-muted); text-align: center; background: rgba(19, 47, 76, 0.9); padding: 1rem; border-radius: 0.5rem; backdrop-filter: blur(10px);">
                        <span class="material-symbols-outlined" style="font-size: 2rem; display: block; margin-bottom: 0.5rem;">map</span>
                        <p>Interactive Map Loaded</p>
                        <small>Demo: Google Maps would be displayed here</small>
                    </div>
                </div>
            `;
        }, 1000);
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Form input validation
function setupFormValidation() {
    const inputs = document.querySelectorAll('.form-input, .form-textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (!input.value.trim()) {
                input.style.borderColor = 'var(--error)';
            } else {
                input.style.borderColor = 'var(--border-color)';
            }
        });
        
        input.addEventListener('input', () => {
            if (input.value.trim()) {
                input.style.borderColor = 'var(--border-color)';
            }
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize map
    initMap();
    
    // Setup form validation
    setupFormValidation();
    
    // Check initial scroll position
    checkScroll();
    
    // Make map container visible
    setTimeout(() => {
        mapContainer.classList.add('visible');
    }, 300);
    
    // Animate cards sequentially
    const cards = document.querySelectorAll('.info-card');
    cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
        card.classList.add('animate-on-scroll');
    });
});

// Check scroll position on scroll
window.addEventListener('scroll', checkScroll);

// Keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        contactModal.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.classList.add('ripple');
});