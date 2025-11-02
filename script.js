// Script untuk navigasi dan interaktivitas website
// PT. TRI CEPAT BERSIH SEJAHTERA

// Fungsi untuk set active link pada navigasi
function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if (href === currentPage || 
            (currentPage === '' && href === 'index.html') ||
            (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Smooth scroll untuk anchor links
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animasi fade in saat scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe semua cards dan boxes
    const animateElements = document.querySelectorAll('.card, .vm-box, .team-card, .project-card, .contact-card');
    animateElements.forEach(el => observer.observe(el));
}

// Navbar scroll effect
function initNavbarScroll() {
    let lastScroll = 0;
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        }
        
        lastScroll = currentScroll;
    });
}

// Mobile menu toggle (untuk pengembangan future)
function initMobileMenu() {
    // Bisa dikembangkan untuk hamburger menu di mobile
    console.log('Mobile menu ready');
}

// Counter animation untuk statistik (jika ada)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Initialize semua fungsi saat DOM loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('PT. TRI CEPAT BERSIH SEJAHTERA - Website Loaded');
    
    // Jalankan semua inisialisasi
    setActiveLink();
    initSmoothScroll();
    initScrollAnimations();
    initNavbarScroll();
    initMobileMenu();
    
    // Tambahkan efek hover pada cards
    const cards = document.querySelectorAll('.card, .team-card, .project-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
});

// Handle page visibility change
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible');
    }
});

// Fungsi helper untuk format tanggal (jika diperlukan)
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('id-ID', options);
}

// Export functions jika menggunakan modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        setActiveLink,
        initSmoothScroll,
        initScrollAnimations,
        animateCounter,
        formatDate
    };
}