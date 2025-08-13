// 1. Hero Text Animation
window.addEventListener('DOMContentLoaded', () => {
    const heroText = document.querySelector('.hero-content h1');
    heroText.style.opacity = 0;
    heroText.style.transform = 'translateY(-20px)';
    setTimeout(() => {
        heroText.style.transition = 'all 1.5s ease';
        heroText.style.opacity = 1;
        heroText.style.transform = 'translateY(0)';
    }, 500);
});

// 2. Menu Card Hover Effect
const menuCards = document.querySelectorAll('.menu-card');
menuCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
        card.style.transition = 'transform 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});

// 3. Button Hover Animation
const buttons = document.querySelectorAll('.btn-yellow, .btn-warning, .btn-order');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'scale(1.1)';
        btn.style.transition = 'transform 0.2s ease';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'scale(1)';
    });
});

// 4. Smooth Scroll for Navbar Links (requires href="#section-id")
document.querySelectorAll('.navbar .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
