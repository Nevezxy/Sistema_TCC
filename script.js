// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Navigation link functionality
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            sections.forEach(section => section.classList.remove('active'));
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            
            this.classList.add('active');
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) targetSection.classList.add('active');
            
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Quick navigation cards
    const quickNavCards = document.querySelectorAll('.quick-nav-card');
    quickNavCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            sections.forEach(section => section.classList.remove('active'));

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) targetSection.classList.add('active');

            navLinks.forEach(navLink => {
                navLink.classList.remove('active');
                if (navLink.getAttribute('href') === this.getAttribute('href')) {
                    navLink.classList.add('active');
                }
            });

            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Add hover effects to cards
    const cards = document.querySelectorAll('.content-card, .class-card, .skill-card, .power-card, .quick-nav-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => card.style.transform = 'translateY(-5px)');
        card.addEventListener('mouseleave', () => card.style.transform = 'translateY(0)');
    });

    // Navbar scroll effect
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        navbar.style.transform = (scrollTop > lastScrollTop && scrollTop > 100) ? 'translateY(-100%)' : 'translateY(0)';
        lastScrollTop = scrollTop;
    });

    // Add loading animation
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Keyboard shortcuts for navigation
    document.addEventListener('keydown', function(e) {
        if (e.key >= '1' && e.key <= '8') {
            const targetLink = document.querySelector(`a[href="#chapter${e.key}"]`);
            if (targetLink) targetLink.click();
        }
        if (e.key === 'Home' || (e.ctrlKey && e.key === 'h')) {
            e.preventDefault();
            const homeLink = document.querySelector('a[href="#home"]');
            if (homeLink) homeLink.click();
        }
    });

    // Add tooltips to navigation items
    navLinks.forEach(link => link.setAttribute('title', `Ir para ${link.textContent}`));

    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver(entries => {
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
});

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        const later = () => { clearTimeout(timeout); func(...args); };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) element.classList.add('active');
    });
}
window.addEventListener('scroll', debounce(revealOnScroll, 10));

// Print styles support
(function addPrintSupport() {
    const printStyles = document.createElement('style');
    printStyles.textContent = `
        @media print {
            .navbar, .footer { display: none; }
            .section { display: block !important; page-break-after: always; }
            .main-content { margin-top: 0; }
            body { background: white; color: black; }
            .content-card, .class-card { border: 1px solid #ccc; }
        }
    `;
    document.head.appendChild(printStyles);
})();
