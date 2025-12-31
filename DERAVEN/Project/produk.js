// Data for services and products
const servicesData = [
    {
        icon: 'code',
        title: 'Web Development',
        description: 'Scalable web applications built with modern frameworks like React and Vue to ensure performance and SEO optimization.',
        linkText: 'Learn more'
    },
    {
        icon: 'smartphone',
        title: 'Mobile Applications',
        description: 'Native and cross-platform mobile solutions for iOS and Android that deliver seamless user experiences on the go.',
        linkText: 'Learn more'
    },
    {
        icon: 'trending_up',
        title: 'Digital Marketing',
        description: 'Data-driven strategies including SEO, SEM, and social media management to increase your brand\'s digital footprint.',
        linkText: 'Learn more'
    },
    {
        icon: 'cloud',
        title: 'Cloud Integration',
        description: 'Secure migration and management of cloud infrastructure using AWS, Azure, or Google Cloud platforms.',
        linkText: 'Learn more'
    },
    {
        icon: 'palette',
        title: 'UI/UX Design',
        description: 'User-centric design processes that result in intuitive interfaces and delightful user journeys for your products.',
        linkText: 'Learn more'
    },
    {
        icon: 'lightbulb',
        title: 'IT Consultancy',
        description: 'Strategic technology planning to optimize your workflow, reduce costs, and modernize your legacy systems.',
        linkText: 'Learn more'
    }
];

const productsData = [
    {
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlvKcCLz6fgo1MaramlrL05-kaoe7Uvc85GPKMYKZDO1NaMM6-8n8NyF8XJt8wHDm_ITCIpBN_r0CqFSkb5jmn1nSogdMUr0YCjU-0zUnpCs6Iitb1jXU2XQjVfD0zEDUxQV7jpb1nssGZ-w7NMsVMJfu2jVEUCmOy1f-RtNgDz0ovcKuDzOfdpajcY8G0cDikznWHsnl3Jf0XuerOtOhD-IPlCqKJ1iyGgLR3NWD4WEsu5rZEi-pM9fxW12qpGLqTomyJzgLDVg4',
        badge: 'SaaS',
        title: 'RavenAnalytics Pro',
        description: 'A comprehensive dashboard for real-time business intelligence and reporting.'
    },
    {
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiP_jQVNg06bNgW0oOxVDu_BrJjObir4GLC5NDXSYql2SE8XVFqP8_DTTLJBz66COAWA0RKqgKouG-xIKK7peD-GuUYlr6l0cVMHMbIpkaCBfDjc4hDrubKGVmNkrSt1i1HaOrGh1w1jcNntM2NmZUb1N74-7vJMwTo9ylCqgltiEKcjcpcgw8clHLXVAmss2o7I234jc2_e3AeKwvuqJu4utVeyunfKIMwSMiN_Jj4JXbGasbrORjM2AR7eYlVDZ55yUTuVle77M',
        badge: 'E-Commerce',
        title: 'ShopFlow Engine',
        description: 'Headless commerce backend designed for high-volume retail operations.'
    },
    {
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAa3ilSug6yNm9pjjv_1UOGrguMVtO6e0ngmIYA_dNar9n_m3ndnnkrtLJRtboGj--jLM0VCNozd3FmG1o1h538kUIdgkkspgnl9FFk-NHZfXhRq2Ci6LJzr3q3rvWsGQKsJcozKrVfSq7_UP5uxmc1Gc5m71pZ5lNWQ595agHQRpCQpL2nYw-QR491TcNzSCXV89nMdxBdcdIDKMGqR1sUQjkB-qzaT5-JibafGozr6EhK0ZcFj13xx2OQt-0ww7fzIUK2cvjpfeI',
        badge: 'Enterprise',
        title: 'ConnectERP',
        description: 'Modular resource planning system for mid-sized logistics companies.'
    }
];

// DOM Elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const closeMobileMenu = document.getElementById('closeMobileMenu');
const popupModal = document.getElementById('popupModal');
const closePopup = document.getElementById('closePopup');
const closePopupBtn = document.getElementById('closePopupBtn');
const startProjectBtn = document.getElementById('startProjectBtn');
const openQuoteModal = document.getElementById('openQuoteModal');
const claimOfferBtn = document.getElementById('claimOfferBtn');
const servicesGrid = document.getElementById('servicesGrid');
const productsGrid = document.getElementById('productsGrid');

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Render services and products
    renderServices();
    renderProducts();
    
    // Show popup after 3 seconds
    setTimeout(() => {
        showPopup();
    }, 3000);
    
    // Initialize event listeners
    initEventListeners();
    
    // Add scroll effect to header
    window.addEventListener('scroll', handleScroll);
});

// Render services
function renderServices() {
    servicesGrid.innerHTML = servicesData.map(service => `
        <div class="service-card">
            <div class="service-icon">
                <span class="material-symbols-outlined">${service.icon}</span>
            </div>
            <div>
                <h3 class="service-title">${service.title}</h3>
                <p class="service-text">${service.description}</p>
            </div>
            <div class="service-link">
                ${service.linkText} <span class="material-symbols-outlined">chevron_right</span>
            </div>
        </div>
    `).join('');
}

// Render products
function renderProducts() {
    productsGrid.innerHTML = productsData.map(product => `
        <div class="product-card">
            <div class="product-image-wrapper">
                <div class="product-bg" style='background-image: url("${product.image}")'></div>
                <div class="product-overlay"></div>
                <div class="product-badge">${product.badge}</div>
            </div>
            <div class="product-info">
                <h3>${product.title}</h3>
                <p>${product.description}</p>
            </div>
        </div>
    `).join('');
}

// Initialize event listeners
function initEventListeners() {
    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeMobileMenu.addEventListener('click', () => {
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Close mobile menu when clicking on links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Popup modal
    closePopup.addEventListener('click', hidePopup);
    closePopupBtn.addEventListener('click', hidePopup);
    
    // Claim offer button
    claimOfferBtn.addEventListener('click', () => {
        alert('Thank you for claiming the offer! Our team will contact you shortly.');
        hidePopup();
    });
    
    // Start project button
    startProjectBtn.addEventListener('click', () => {
        showQuoteModal();
    });
    
    // Open quote modal
    openQuoteModal.addEventListener('click', () => {
        showQuoteModal();
    });
    
    // Close popup when clicking outside
    popupModal.addEventListener('click', (e) => {
        if (e.target === popupModal) {
            hidePopup();
        }
    });
    
    // Close mobile menu when clicking outside
    mobileMenuOverlay.addEventListener('click', (e) => {
        if (e.target === mobileMenuOverlay) {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Add hover effect to service cards
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
    
    // Add click effect to product cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 200);
        });
    });
}

// Handle scroll effect
function handleScroll() {
    const header = document.querySelector('.site-header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(10, 25, 41, 0.98)';
        header.style.padding = '8px 0';
    } else {
        header.style.backgroundColor = 'rgba(10, 25, 41, 0.95)';
        header.style.padding = '12px 0';
    }
}

// Show popup modal
function showPopup() {
    // Check if user has already seen the popup today
    const lastPopupDate = localStorage.getItem('deravenPopupDate');
    const today = new Date().toDateString();
    
    if (lastPopupDate !== today) {
        popupModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Hide popup modal
function hidePopup() {
    popupModal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Store the date when popup was closed
    localStorage.setItem('deravenPopupDate', new Date().toDateString());
}

// Show quote modal
function showQuoteModal() {
    // Create a custom quote modal
    const quoteModal = document.createElement('div');
    quoteModal.className = 'popup-modal active';
    quoteModal.innerHTML = `
        <div class="popup-content">
            <button class="close-popup" id="closeQuoteModal">
                <span class="material-symbols-outlined">close</span>
            </button>
            <div class="popup-icon">
                <span class="material-symbols-outlined">request_quote</span>
            </div>
            <h3 class="popup-title">Get a Quote</h3>
            <p class="popup-text">Please provide your details and project requirements. Our team will get back to you within 24 hours.</p>
            <form id="quoteForm" class="quote-form">
                <input type="text" placeholder="Your Name" required>
                <input type="email" placeholder="Email Address" required>
                <input type="tel" placeholder="Phone Number">
                <select required>
                    <option value="" disabled selected>Select Service</option>
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile Applications</option>
                    <option value="marketing">Digital Marketing</option>
                    <option value="cloud">Cloud Integration</option>
                    <option value="design">UI/UX Design</option>
                    <option value="consultancy">IT Consultancy</option>
                </select>
                <textarea placeholder="Project Details" rows="3" required></textarea>
                <button type="submit" class="btn-primary">Submit Request</button>
            </form>
        </div>
    `;
    
    document.body.appendChild(quoteModal);
    document.body.style.overflow = 'hidden';
    
    // Add event listeners for the new modal
    const closeQuoteModal = quoteModal.querySelector('#closeQuoteModal');
    const quoteForm = quoteModal.querySelector('#quoteForm');
    
    closeQuoteModal.addEventListener('click', () => {
        document.body.removeChild(quoteModal);
        document.body.style.overflow = '';
    });
    
    quoteModal.addEventListener('click', (e) => {
        if (e.target === quoteModal) {
            document.body.removeChild(quoteModal);
            document.body.style.overflow = '';
        }
    });
    
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your request! We will contact you within 24 hours.');
        document.body.removeChild(quoteModal);
        document.body.style.overflow = '';
    });
    
    // Add some basic CSS for the form
    const style = document.createElement('style');
    style.textContent = `
        .quote-form {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        
        .quote-form input,
        .quote-form select,
        .quote-form textarea {
            padding: 12px;
            background-color: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: var(--radius-md);
            color: var(--text-main);
            font-family: 'Inter', sans-serif;
            font-size: 14px;
            transition: var(--transition);
        }
        
        .quote-form input:focus,
        .quote-form select:focus,
        .quote-form textarea:focus {
            outline: none;
            border-color: var(--primary);
            background-color: rgba(255, 255, 255, 0.15);
        }
        
        .quote-form input::placeholder,
        .quote-form textarea::placeholder {
            color: rgba(255, 255, 255, 0.5);
        }
        
        .quote-form button[type="submit"] {
            margin-top: 8px;
        }
    `;
    
    document.head.appendChild(style);
}

// Add animation to elements when they come into view
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.service-card, .product-card, .cta-box').forEach(el => {
        observer.observe(el);
    });
});