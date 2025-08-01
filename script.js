// Electric effects and interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add electric spark effects
    createElectricSparks();
    
    // Add hover sound effects (visual feedback)
    addHoverEffects();
    
    // Add floating particles
    createFloatingParticles();
    
    // Add glitch effect to title
    addGlitchEffect();
    
    // Add typing effect
    addTypingEffect();
});

function createElectricSparks() {
    const electricLines = document.querySelectorAll('.electric-line');
    
    electricLines.forEach(line => {
        setInterval(() => {
            const spark = document.createElement('div');
            spark.className = 'electric-spark';
            spark.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #00ff88;
                border-radius: 50%;
                box-shadow: 0 0 10px #00ff88;
                top: -1px;
                left: ${Math.random() * 100}%;
                animation: spark-fade 0.5s ease-out forwards;
            `;
            
            line.appendChild(spark);
            
            setTimeout(() => {
                if (spark.parentNode) {
                    spark.parentNode.removeChild(spark);
                }
            }, 500);
        }, 200);
    });
}

function addHoverEffects() {
    const cards = document.querySelectorAll('.group-card, .service-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            
            // Add electric border effect
            const electricBorder = document.createElement('div');
            electricBorder.className = 'electric-border';
            electricBorder.style.cssText = `
                position: absolute;
                top: -2px;
                left: -2px;
                right: -2px;
                bottom: -2px;
                border: 2px solid #00ff88;
                border-radius: 17px;
                opacity: 0;
                animation: electric-border 0.3s ease-out forwards;
                pointer-events: none;
            `;
            
            this.appendChild(electricBorder);
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            
            const electricBorder = this.querySelector('.electric-border');
            if (electricBorder) {
                electricBorder.remove();
            }
        });
    });
}

function createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'floating-particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
    `;
    
    document.body.appendChild(particleContainer);
    
    for (let i = 0; i < 20; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: #00ff88;
        border-radius: 50%;
        box-shadow: 0 0 6px #00ff88;
        opacity: ${Math.random() * 0.5 + 0.2};
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: float-particle ${Math.random() * 10 + 5}s linear infinite;
    `;
    
    container.appendChild(particle);
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
            createParticle(container);
        }
    }, (Math.random() * 10 + 5) * 1000);
}

function addGlitchEffect() {
    const title = document.querySelector('.title');
    
    setInterval(() => {
        if (Math.random() < 0.1) { // 10% chance
            title.style.textShadow = `
                2px 0 #ff0040,
                -2px 0 #00ff88,
                0 0 20px #00ff88
            `;
            title.style.transform = 'translateX(2px)';
            
            setTimeout(() => {
                title.style.textShadow = `
                    0 0 10px #00ff88,
                    0 0 20px #00ff88,
                    0 0 40px #00ff88
                `;
                title.style.transform = '';
            }, 100);
        }
    }, 2000);
}

function addTypingEffect() {
    const sectionTitles = document.querySelectorAll('.section-title');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const title = entry.target;
                const text = title.textContent;
                title.textContent = '';
                
                let i = 0;
                const typeInterval = setInterval(() => {
                    title.textContent += text.charAt(i);
                    i++;
                    
                    if (i >= text.length) {
                        clearInterval(typeInterval);
                    }
                }, 100);
                
                observer.unobserve(title);
            }
        });
    });
    
    sectionTitles.forEach(title => {
        observer.observe(title);
    });
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes spark-fade {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(0); }
    }
    
    @keyframes electric-border {
        0% { opacity: 0; }
        100% { opacity: 1; }
    }
    
    @keyframes float-particle {
        0% { transform: translateY(0px) rotate(0deg); }
        25% { transform: translateY(-20px) rotate(90deg); }
        50% { transform: translateY(-40px) rotate(180deg); }
        75% { transform: translateY(-20px) rotate(270deg); }
        100% { transform: translateY(0px) rotate(360deg); }
    }
`;

document.head.appendChild(style);

// Add click ripple effect
document.addEventListener('click', function(e) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(0, 255, 136, 0.6) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX - 10}px;
        top: ${e.clientY - 10}px;
        animation: ripple-expand 0.6s ease-out forwards;
    `;
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple-expand {
        0% { transform: scale(1); opacity: 0.6; }
        100% { transform: scale(4); opacity: 0; }
    }
`;
document.head.appendChild(rippleStyle);

