const hamburger = document.querySelector('.hamburger');
const navlist = document.querySelector('.navlist');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navlist.classList.toggle('active');
});

// Initialize AOS (Animate On Scroll)
AOS.init();

// Scroll Interactive Animation
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    observer.observe(section);
});

// Navbar Interactive Click Effects
const navLinks = document.querySelectorAll('.navlist a');

// Set Home as active by default
document.querySelector('.navlist a[href="#hmain"]').classList.add('active');

navLinks.forEach(link => {
    link.addEventListener('click', function() {
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        this.classList.add('active');
    });

    // Add hover effects for sections
    link.addEventListener('mouseenter', function() {
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('nav-hover');
        }
    });

    link.addEventListener('mouseleave', function() {
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.remove('nav-hover');
        }
    });
});