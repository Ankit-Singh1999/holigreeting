// ============================================
// Holi Website JavaScript
// ============================================

// --------------------------------------------
// 1. Smooth Scroll Function
// --------------------------------------------
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// --------------------------------------------
// 2. Color Throw Game
// --------------------------------------------
let selectedColor = '#FF6B6B';
const gameArea = document.getElementById('gameArea');

function setColor(color) {
    selectedColor = color;
}

// Throw color on click
gameArea.addEventListener('click', function(e) {
    const rect = gameArea.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    createColorSplash(x, y, selectedColor);
});

// Create color splash effect
function createColorSplash(x, y, color) {
    // Create multiple particles
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'powder-explosion';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.background = color;
        
        // Random direction
        const angle = (Math.PI * 2 * i) / 10;
        const velocity = 50 + Math.random() * 50;
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--dx', dx + 'px');
        particle.style.setProperty('--dy', dy + 'px');
        
        // Add custom animation for each particle
        particle.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${dx}px, ${dy}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 800,
            easing: 'ease-out'
        });
        
        gameArea.appendChild(particle);
        
        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, 800);
    }
}

// Mouse trail effect
gameArea.addEventListener('mousemove', function(e) {
    const rect = gameArea.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Throttle - create trail occasionally
    if (Math.random() > 0.7) {
        createTrailDot(x, y);
    }
});

function createTrailDot(x, y) {
    const dot = document.createElement('div');
    dot.style.position = 'absolute';
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    dot.style.width = '8px';
    dot.style.height = '8px';
    dot.style.borderRadius = '50%';
    dot.style.background = selectedColor;
    dot.style.pointerEvents = 'none';
    dot.style.opacity = '0.7';
    
    dot.animate([
        {
            transform: 'scale(1)',
            opacity: 0.7
        },
        {
            transform: 'scale(0)',
            opacity: 0
        }
    ], {
        duration: 500,
        easing: 'ease-out'
    });
    
    gameArea.appendChild(dot);
    setTimeout(() => dot.remove(), 500);
}

// --------------------------------------------
// 3. Greeting Card Generator
// --------------------------------------------
const themes = {
    traditional: {
        background: 'linear-gradient(135deg, #FF6B6B, #FFE66D, #4ECDC4)',
        textColor: '#333',
        font: 'Dancing Script'
    },
    modern: {
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        textColor: '#fff',
        font: 'Poppins'
    },
    fun: {
        background: 'linear-gradient(135deg, #f093fb, #f5576c, #4facfe)',
        textColor: '#333',
        font: 'Comic Neue'
    }
};

function updateGreeting() {
    const name = document.getElementById('nameInput').value || 'Friend';
    const greetingText = document.getElementById('greetingText');
    greetingText.textContent = `Happy Holi, ${name}!`;
}

function changeTheme() {
    const theme = document.getElementById('themeSelect').value;
    const greetingCard = document.getElementById('greetingCard');
    const greetingText = document.getElementById('greetingText');
    const greetingMessage = document.getElementById('greetingMessage');
    
    greetingCard.style.background = themes[theme].background;
    greetingText.style.color = themes[theme].textColor;
    greetingMessage.style.color = themes[theme].textColor === '#fff' ? '#eee' : '#555';
    greetingText.style.fontFamily = themes[theme].font;
}


     function shareGreeting() {
        const name = document.getElementById('nameInput').value || 'Friend';
        const phone = document.getElementById('phoneInput').value;

        // Check if phone number is entered
        if (!phone) {
            alert('Please enter a phone number to send the greeting!');
            return;
        }

        const message = `🎨 Happy Holi, ${name}! 🎨\n\nMay the colors of Holi paint your life with joy, positivity, and new beginnings. Wishing you a safe and wonderful Holi!\n\n pls visti on this site:\n15holi-website.netlify.app\n\n#HappyHoli #Holi2026`;
        
        // Create the SMS link
        // We encode the message so special characters don't break the link
        const encodedMsg = encodeURIComponent(message);
        
        // Redirects to the default SMS app with the number and body pre-filled
        // Note: This works best on Mobile devices. On Desktop, it may prompt to use an email client or do nothing.
        window.location.href = `sms:${phone}?body=${encodedMsg}`;
    }