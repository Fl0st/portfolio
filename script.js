const canvas = document.getElementById('galaxy-canvas');
const ctx = canvas.getContext('2d');

let width, height, stars = [];
const COLOR_CYAN = { r: 0, g: 188, b: 212 };

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initGalaxy();
}

function initGalaxy() {
    stars = [];
    // On augmente un peu le nombre d'étoiles car elles couvrent tout l'écran maintenant
    const count = window.innerWidth < 768 ? 600 : 1200;
    
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.8 + 0.1,
            speed: Math.random() * 0.3 + 0.02, // Plus lent pour ne pas distraire pendant la lecture
            opacity: Math.random() * 0.7 + 0.1
        });
    }
}

function animate() {
    // On nettoie l'écran avec la couleur de fond du site
    ctx.fillStyle = '#020617'; 
    ctx.fillRect(0, 0, width, height);
    
    stars.forEach(star => {
        ctx.fillStyle = `rgba(${COLOR_CYAN.r}, ${COLOR_CYAN.g}, ${COLOR_CYAN.b}, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Mouvement vers le haut
        star.y -= star.speed;
        
        if (star.y < 0) {
            star.y = height;
            star.x = Math.random() * width;
        }
    });
    
    requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
resize();
animate();