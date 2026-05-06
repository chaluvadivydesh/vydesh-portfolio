// Loader
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 800);
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
});

// Mobile menu
function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
}

// Typing effect
const roles = [
    'B.Tech CSE Student',
    'Java Developer',
    'Python Programmer',
    'Web Developer',
    'Problem Solver'
];
let roleIndex = 0, charIndex = 0, isDeleting = false;

function type() {
    const el = document.getElementById('typedText');
    const current = roles[roleIndex];
    if (isDeleting) {
        el.textContent = current.substring(0, charIndex--);
        if (charIndex < 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(type, 400); return; }
    } else {
        el.textContent = current.substring(0, charIndex++);
        if (charIndex > current.length) { isDeleting = true; setTimeout(type, 1500); return; }
    }
    setTimeout(type, isDeleting ? 60 : 100);
}
type();

// Scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Animate skill bars
            entry.target.querySelectorAll('.bar-fill').forEach(bar => {
                bar.style.width = bar.getAttribute('data-w') + '%';
            });
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section, .project-card, .achievement-card, .skill-group, .info-card').forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
});

// Active nav link
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current ? '#6c63ff' : '';
    });
});

// Contact form
function sendMessage(e) {
    e.preventDefault();
    const msg = document.getElementById('formMsg');
    msg.textContent = '✅ Message sent! I will get back to you soon.';
    e.target.reset();
    setTimeout(() => msg.textContent = '', 4000);
}
