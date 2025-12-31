// Enhanced Loader
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        startCelebrationMode();
    }, 2000);
});

// Interactive Cursor Effect
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// Create Starfield
function createStarfield() {
    const starfield = document.getElementById('starfield');
    for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = star.style.height = Math.random() * 3 + 'px';
        star.style.animationDelay = Math.random() * 3 + 's';
        starfield.appendChild(star);
    }
}

createStarfield();

// Create Floating Elements
function createFloatingElements() {
    const container = document.getElementById('floatingElements');
    const shapes = ['🌟', '✨', '💫', '⭐', '🌠', '💥', '🎆', '🎇'];
    const colors = ['#FFD700', '#FF1493', '#00FFFF', '#00FF00', '#9400D3'];
    
    for (let i = 0; i < 15; i++) {
        const element = document.createElement('div');
        element.className = 'floating-shape';
        element.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        element.style.left = Math.random() * 100 + '%';
        element.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        element.style.color = colors[Math.floor(Math.random() * colors.length)];
        element.style.animationDelay = Math.random() * 10 + 's';
        element.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(element);
    }
}

createFloatingElements();

// Snow Effect
function createSnow() {
    const snowflakes = ['❄', '❅', '❆'];
    setInterval(() => {
        if (Math.random() < 0.3) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
            snowflake.style.left = Math.random() * 100 + '%';
            snowflake.style.animationDuration = (5 + Math.random() * 10) + 's';
            snowflake.style.opacity = Math.random() * 0.8 + 0.2;
            document.body.appendChild(snowflake);
            
            setTimeout(() => snowflake.remove(), 15000);
        }
    }, 500);
}

createSnow();

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Enhanced Countdown Timer
function updateCountdown() {
    const newYear = new Date('January 1, 2027 00:00:00').getTime();
    const now = new Date().getTime();
    const distance = newYear - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

    if (distance < 0) {
        document.getElementById('countdown').innerHTML = '<h2 style="font-size: 3rem; color: var(--neon-gold);">🎊 Happy New Year 2026! 🎊</h2>';
        megaCelebrate();
    }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Enhanced Fireworks
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class EnhancedFirework {
    constructor(x, y) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || canvas.height;
        this.targetY = Math.random() * canvas.height / 2;
        this.speed = Math.random() * 4 + 3;
        this.particles = [];
        this.exploded = false;
        this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
        this.trail = [];
    }

    update() {
        if (!this.exploded) {
            this.trail.push({ x: this.x, y: this.y, alpha: 1 });
            if (this.trail.length > 10) this.trail.shift();
            
            this.trail.forEach(point => point.alpha *= 0.9);
            
            this.y -= this.speed;
            if (this.y <= this.targetY) {
                this.explode();
            }
        } else {
            this.particles.forEach((particle, index) => {
                particle.update();
                if (particle.alpha <= 0) {
                    this.particles.splice(index, 1);
                }
            });
        }
    }

    explode() {
        this.exploded = true;
        const particleCount = 50 + Math.random() * 50;
        for (let i = 0; i < particleCount; i++) {
            this.particles.push(new EnhancedParticle(this.x, this.y, this.color));
        }
    }

    draw() {
        if (!this.exploded) {
            // Draw trail
            this.trail.forEach((point, index) => {
                ctx.save();
                ctx.globalAlpha = point.alpha * 0.5;
                ctx.beginPath();
                ctx.arc(point.x, point.y, 2 * (index / this.trail.length), 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
                ctx.restore();
            });
            
            // Draw main firework
            ctx.beginPath();
            ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 20;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.shadowBlur = 0;
        } else {
            this.particles.forEach(particle => particle.draw());
        }
    }
}

class EnhancedParticle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        const angle = (Math.PI * 2 / 360) * Math.random() * 360;
        const velocity = Math.random() * 8 + 2;
        this.vx = Math.cos(angle) * velocity;
        this.vy = Math.sin(angle) * velocity;
        this.alpha = 1;
        this.color = color;
        this.size = Math.random() * 3 + 1;
        this.gravity = 0.1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.vx *= 0.98;
        this.alpha -= 0.01;
        this.size *= 0.98;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
    }
}

const fireworks = [];
let animationId;
let autoFireworks = false;

function animateFireworks() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (autoFireworks && Math.random() < 0.08) {
        fireworks.push(new EnhancedFirework());
    }

    fireworks.forEach((firework, index) => {
        firework.update();
        firework.draw();
        if (firework.exploded && firework.particles.length === 0) {
            fireworks.splice(index, 1);
        }
    });

    animationId = requestAnimationFrame(animateFireworks);
}

// Start celebration mode
function startCelebrationMode() {
    autoFireworks = true;
    animateFireworks();
}

// Mega Celebration
function megaCelebrate() {
    // Create massive confetti
    for (let i = 0; i < 200; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.width = confetti.style.height = (Math.random() * 10 + 5) + 'px';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 20);
    }

    // Launch multiple fireworks
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            fireworks.push(new EnhancedFirework());
        }, i * 200);
    }

    // Screen flash effect
    document.body.style.animation = 'flash 0.5s';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 500);

    // Show modal
    showWishModal();
}

// Add flash animation
const style = document.createElement('style');
style.textContent = `
    @keyframes flash {
        0%, 100% { filter: brightness(1); }
        50% { filter: brightness(1.5); }
    }
`;
document.head.appendChild(style);

// Resolution Maker
const resolutions = [];
function addResolution() {
    const input = document.getElementById('resolutionInput');
    const text = input.value.trim();
    
    if (text) {
        resolutions.push(text);
        const list = document.getElementById('resolutionsList');
        const item = document.createElement('div');
        item.className = 'resolution-item';
        item.innerHTML = `
            <strong>Resolution ${resolutions.length}:</strong> ${text}
            <span style="float: right; cursor: pointer; color: var(--neon-pink);" onclick="this.parentElement.remove()">❌</span>
        `;
        list.insertBefore(item, list.firstChild);
        input.value = '';
        
        // Celebration effect
        createMiniFirework(window.innerWidth / 2, window.innerHeight / 2);
    }
}

function createMiniFirework(x, y) {
    const firework = new EnhancedFirework(x, y);
    firework.targetY = y;
    firework.explode();
    fireworks.push(firework);
}

// Modal functions
function showWishModal() {
    document.getElementById('wishModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('wishModal').style.display = 'none';
}

// Form submission
function sendMessage(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Show success message
    const modal = document.getElementById('wishModal');
    modal.querySelector('h2').textContent = '✨ Message Sent Successfully! ✨';
    modal.querySelector('p').innerHTML = `
        Thank you <strong style="color: var(--neon-gold);">${data.name}</strong>! 
        Your New Year wishes for 2026 have been received with joy!<br><br>
        <em>"${data.message}"</em>
    `;
    modal.style.display = 'flex';
    
    // Reset form
    event.target.reset();
    
    // Trigger celebration
    megaCelebrate();
}

// Music toggle (simulated)
let musicPlaying = false;
function toggleMusic() {
    musicPlaying = !musicPlaying;
    const visualizer = document.querySelector('.music-visualizer');
    
    if (musicPlaying) {
        visualizer.style.animation = 'pulse 1s infinite';
        // In a real implementation, you would play actual music here
        console.log('🎵 Celebration music started!');
    } else {
        visualizer.style.animation = '';
        console.log('🔇 Music paused');
    }
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Window resize handler
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Enhanced hover effects
document.querySelectorAll('.wish-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) rotateX(5deg) scale(1.05) rotateY(5deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateX(0) scale(1) rotateY(0)';
    });
});

// Click anywhere for mini firework
document.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        createMiniFirework(e.clientX, e.clientY);
    }
});

// Add typing effect to hero title
const heroTitle = document.querySelector('.hero-title');
const originalText = heroTitle.textContent;
heroTitle.textContent = '';
let charIndex = 0;

function typeWriter() {
    if (charIndex < originalText.length) {
        heroTitle.textContent += originalText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 100);
    }
}

setTimeout(typeWriter, 2500);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === ' ') {
        e.preventDefault();
        megaCelebrate();
    } else if (e.key === 'm' || e.key === 'M') {
        toggleMusic();
    }
});

// Add resolution on Enter key
document.getElementById('resolutionInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addResolution();
    }
});