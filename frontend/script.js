const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Generate subtle stars
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 150; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 4 + 's';
    starsContainer.appendChild(star);
}

// Comet trail particle class - more subtle
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.life = 1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 0.015;
        if (this.size > 0.1) this.size -= 0.03;
    }

    draw() {
        ctx.fillStyle = `rgba(150, 150, 150, ${this.life * 0.5})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(200, 200, 200, 0.3)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const particles = [];
let mouseX = 0;
let mouseY = 0;
let isInHeroSection = true;

// Mouse move event - only in hero section
document.addEventListener('mousemove', (e) => {
    const heroSection = document.querySelector('.hero-section');
    const rect = heroSection.getBoundingClientRect();
    
    isInHeroSection = (
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right
    );

    if (isInHeroSection) {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Create fewer, more subtle particles
        if (Math.random() > 0.5) {
            particles.push(new Particle(mouseX, mouseY));
        }
    }
});

// Animation loop
function animate() {
    // Clear canvas properly without color change
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();

        if (particles[i].life <= 0) {
            particles.splice(i, 1);
        }
    }

    // Draw subtle comet head only in hero section
    if (mouseX > 0 && mouseY > 0 && isInHeroSection) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.3)';
        ctx.fillStyle = 'rgba(200, 200, 200, 0.8)';
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 5, 0, Math.PI * 10);
        ctx.fill();
    }

    requestAnimationFrame(animate);
}

animate();

// Window resize handler
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});