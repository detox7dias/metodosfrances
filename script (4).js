// Detox Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Add loaded class to body for page load animation
    document.body.classList.add('loaded');
    
    // Initialize countdown timer and other features
    initCountdownTimer();
    addScrollAnimations();
});

// Countdown Timer Functionality
function initCountdownTimer() {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;

    let timeLeft = {
        hours: 23,
        minutes: 45,
        seconds: 32
    };

    function updateCountdown() {
        timeLeft.seconds--;
        
        if (timeLeft.seconds < 0) {
            timeLeft.seconds = 59;
            timeLeft.minutes--;
            
            if (timeLeft.minutes < 0) {
                timeLeft.minutes = 59;
                timeLeft.hours--;
                
                if (timeLeft.hours < 0) {
                    // Reset timer when it reaches zero
                    timeLeft.hours = 23;
                    timeLeft.minutes = 45;
                    timeLeft.seconds = 32;
                }
            }
        }

        const formatTime = (time) => time.toString().padStart(2, '0');
        const timeString = `${formatTime(timeLeft.hours)}:${formatTime(timeLeft.minutes)}:${formatTime(timeLeft.seconds)}`;
        
        countdownElement.textContent = timeString;
    }

    // Update immediately
    updateCountdown();
    
    // Update every second
    setInterval(updateCountdown, 1000);
}

// Purchase Button Handler
function handlePurchase() {
    // Add purchase analytics or tracking here
    console.log('Purchase button clicked');
    
    // Redirect to payment processor
    window.location.href = 'https://pay.kirvano.com/4ea3a8b3-ebce-4189-be94-995a93c70a5a';
}

// Policy Links Handler
function showPolicy(type) {
    const policies = {
        privacy: 'Política de Privacidade: Respeitamos sua privacidade e protegemos seus dados pessoais.',
        terms: 'Termos de Uso: Ao usar este site, você concorda com nossos termos e condições.',
        contact: 'Contato: Entre em contato conosco pelo email: contato@detox7dias.com'
    };
    
    alert(policies[type] || 'Informação não disponível.');
}

// Add scroll-triggered animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.fade-in');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Add smooth scrolling for anchor links
    document.addEventListener('click', function(e) {
        if (e.target.matches('a[href^="#"]')) {
            e.preventDefault();
            const target = document.querySelector(e.target.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
}

// Initialize animations after a short delay
setTimeout(addScrollAnimations, 300);