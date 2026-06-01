// 1. Initialize Global Core Libraries
AOS.init({
    duration: 1000,
    once: true,
    offset: 120,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
});

const typed = new Typed('#typed-text', {
    strings: ['Masterpieces.', 'Identities.', 'Viral Designs.', 'Experiences.'],
    typeSpeed: 60,
    backSpeed: 40,
    backDelay: 1500,
    loop: true
});

// 2. Interactive Background Particle Canvas System
const canvas = document.getElementById('bg-particles');
const ctx = canvas.getContext('2d');
let particlesArray = [];
let mouse = { x: null, y: null, radius: 150 };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 10;
    }
    draw() {
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary-glow').trim() || '#6366f1';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
    }
    update() {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.hypot(dx, dy);
        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        let maxDistance = mouse.radius;
        let force = (maxDistance - distance) / maxDistance;
        let directionX = forceDirectionX * force * this.density;
        let directionY = forceDirectionY * force * this.density;

        if (distance < mouse.radius) {
            this.x -= directionX;
            this.y -= directionY;
        } else {
            if (this.x !== this.baseX) {
                let dx = this.x - this.baseX;
                this.x -= dx / 10;
            }
            if (this.y !== this.baseY) {
                let dy = this.y - this.baseY;
                this.y -= dy / 10;
            }
        }
    }
}

function initParticles() {
    particlesArray = [];
    const numberOfParticles = (canvas.width * canvas.height) / 9000;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}
initParticles();

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].draw();
        particlesArray[i].update();
    }
    requestAnimationFrame(animateParticles);
}
animateParticles();

// 3. Floating Glassmorphism Header Effect & Active Links Scroll Spy
const header = document.getElementById('main-header');
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    // Header Blur Toggle
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Scroll Spy Logic
    let currentSection = '';
    sections.forEach(sec => {
        const top = sec.offsetTop - 160;
        if (window.pageYOffset >= top) {
            currentSection = sec.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(currentSection)) {
            item.classList.add('active');
        }
    });
});

// 4. Smooth Masonry Filtering Mechanism
const filterBtns = document.querySelectorAll('.f-btn');
const cards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        cards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-cat') === filter) {
                card.style.display = 'block';
                setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => { card.style.display = 'none'; }, 400);
            }
        });
    });
});

// 5. Intelligent Stats Counting Animation
const statsSection = document.getElementById('about');
const statNumbers = document.querySelectorAll('.stat-number');
let animated = false;

function startCounting() {
    statNumbers.forEach(num => {
        const target = +num.getAttribute('data-target');
        const increment = target / 60; // Smooth 60 frames count
        let count = 0;

        const updateCount = () => {
            count += increment;
            if (count < target) {
                num.innerText = Math.ceil(count);
                requestAnimationFrame(updateCount);
            } else {
                num.innerText = target + (target === 98 ? '%' : '+');
            }
        };
        updateCount();
    });
}

window.addEventListener('scroll', () => {
    if (!statsSection) return;
    const top = statsSection.offsetTop - window.innerHeight + 100;
    if (window.pageYOffset > top && !animated) {
        startCounting();
        animated = true;
    }
});

// 6. Mobile Menu Drawer Navigation Toggle
const mobileMenuBtn = document.getElementById('mobile-menu');
const navbar = document.querySelector('.navbar');

mobileMenuBtn.addEventListener('click', () => {
    navbar.classList.toggle('active');
    mobileMenuBtn.querySelector('i').classList.toggle('fa-bars');
    mobileMenuBtn.querySelector('i').classList.toggle('fa-xmark');
});

// Close nav when item clicked on mobile
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navbar.classList.remove('active');
        mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
    });
});

// 7. Light / Dark Mode Toggle Controller
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        themeBtn.querySelector('i').className = 'fas fa-moon';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeBtn.querySelector('i').className = 'fas fa-sun';
    }
});