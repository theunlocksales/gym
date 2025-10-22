// ==================== IRON FORGE FITNESS - GYM & FITNESS CENTER JAVASCRIPT ====================

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initAOS();
    initCounters();
    initSmoothScroll();
    initContactForm();
    
    console.log('💪 Iron Forge Fitness Website Loaded Successfully!');
});

// ==================== NAVBAR FUNCTIONALITY ====================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.querySelector('.menu-btn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

// ==================== AOS (ANIMATE ON SCROLL) INITIALIZATION ====================
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 80,
            delay: 100,
        });
    }
}

// ==================== ANIMATED COUNTERS ====================
function initCounters() {
    const counters = document.querySelectorAll('.stat-num');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.floor(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// ==================== SMOOTH SCROLL ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ==================== CONTACT FORM HANDLING ====================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            const goal = document.getElementById('goal').value;
            const plan = document.getElementById('plan').value;
            const message = document.getElementById('message').value;
            
            // Validate phone number
            if (phone.length < 10) {
                showNotification('Please enter a valid 10-digit phone number', 'error');
                return;
            }
            
            // Create WhatsApp message
            const whatsappMessage = createWhatsAppMessage(name, phone, email, goal, plan, message);
            
            // Open WhatsApp
            const whatsappURL = `https://api.whatsapp.com/send?phone=918629933125&text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappURL, '_blank');
            
            // Show success notification
            showNotification('🔥 Let\'s start your transformation! We\'ll contact you shortly.', 'success');
            
            // Reset form
            contactForm.reset();
        });
    }
}

function createWhatsAppMessage(name, phone, email, goal, plan, message) {
    let whatsappMsg = `*💪 New Membership Enquiry - Iron Forge Fitness*\n\n`;
    whatsappMsg += `*Name:* ${name}\n`;
    whatsappMsg += `*Phone:* ${phone}\n`;
    whatsappMsg += `*Email:* ${email}\n`;
    whatsappMsg += `*Fitness Goal:* ${goal}\n`;
    whatsappMsg += `*Preferred Plan:* ${plan}\n`;
    
    if (message) {
        whatsappMsg += `*Message:* ${message}\n`;
    }
    
    whatsappMsg += `\n_Sent from Iron Forge Fitness Website_`;
    
    return whatsappMsg;
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle';
    const bgColor = type === 'success' ? 'linear-gradient(135deg, #FF0000, #CC0000)' : 'linear-gradient(135deg, #FFC107, #FFA000)';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <p>${message}</p>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${bgColor};
        color: white;
        padding: 20px 35px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 15px;
        animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 2.5s;
        font-family: 'Oswald', sans-serif;
        font-weight: 700;
        min-width: 350px;
        border-left: 5px solid white;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ==================== PROGRAM CARD INTERACTIONS ====================
document.addEventListener('DOMContentLoaded', () => {
    const programCards = document.querySelectorAll('.program-card');
    
    programCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// ==================== TRAINER CARD INTERACTIONS ====================
document.addEventListener('DOMContentLoaded', () => {
    const trainerCards = document.querySelectorAll('.trainer-card');
    
    trainerCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// ==================== PRICING CARD INTERACTIONS ====================
document.addEventListener('DOMContentLoaded', () => {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-10px)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });
});

// ==================== PARALLAX SCROLL EFFECT ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Parallax for hero image
    const heroVideo = document.querySelector('.hero-video img');
    if (heroVideo && scrolled < window.innerHeight) {
        heroVideo.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ==================== REVEAL ANIMATIONS ====================
const revealElements = document.querySelectorAll('.program-card, .trainer-card, .success-card, .pricing-card, .feature-box');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 60);
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(40px)';
    element.style.transition = 'all 0.6s ease';
    revealObserver.observe(element);
});

// ==================== FORM VALIDATION ====================
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('phone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '');
            
            if (this.value.length > 10) {
                this.value = this.value.slice(0, 10);
            }
        });
    }
});

// ==================== LAZY LOADING IMAGES ====================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

document.addEventListener('DOMContentLoaded', initLazyLoading);

// ==================== SCROLL TO TOP ====================
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// ==================== FLOATING WHATSAPP ANIMATION ====================
const floatingWhatsapp = document.querySelector('.floating-whatsapp');

if (floatingWhatsapp) {
    setInterval(() => {
        floatingWhatsapp.style.transform = 'scale(1.1)';
        setTimeout(() => {
            floatingWhatsapp.style.transform = 'scale(1)';
        }, 200);
    }, 3000);
}

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    // Press 'H' to go home
    if (e.key === 'h' || e.key === 'H') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Press 'P' to go to programs
    if (e.key === 'p' || e.key === 'P') {
        const programsSection = document.getElementById('programs');
        if (programsSection) {
            programsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // Press 'M' to go to membership
    if (e.key === 'm' || e.key === 'M') {
        const pricingSection = document.getElementById('pricing');
        if (pricingSection) {
            pricingSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // Press 'C' to go to contact
    if (e.key === 'c' || e.key === 'C') {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // Press 'J' to open WhatsApp (Join Now)
    if (e.key === 'j' || e.key === 'J') {
        window.open('https://api.whatsapp.com/send?phone=918629933125&text=Hi%20I%20want%20to%20join%20Iron%20Forge%20Fitness', '_blank');
    }
});

// ==================== PERFORMANCE OPTIMIZATION ====================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const optimizedScroll = debounce(() => {
    // Scroll optimization logic
}, 10);

window.addEventListener('scroll', optimizedScroll);

// ==================== LOADING ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== CONSOLE BRANDING ====================
console.log('%c💪 IRON FORGE FITNESS', 'color: #FF0000; font-size: 40px; font-weight: bold; font-family: Oswald; text-shadow: 2px 2px 4px #000;');
console.log('%cTRANSFORM YOUR BODY, TRANSFORM YOUR LIFE', 'color: #FFC107; font-size: 16px; font-family: Oswald; font-weight: bold;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #FF0000;');
console.log('%c📱 Join Now: +91 86299 33125', 'color: #FFC107; font-size: 14px; font-weight: bold;');
console.log('%c💼 Demo Website by TUS - The Unlock Sales', 'color: #FF0000; font-size: 12px; font-weight: bold;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #FF0000;');

// ==================== MOBILE TOUCH OPTIMIZATIONS ====================
if ('ontouchstart' in window) {
    document.addEventListener('touchstart', function() {}, {passive: true});
    
    const buttons = document.querySelectorAll('.btn, .btn-join, .program-btn, .btn-trainer, .btn-plan');
    buttons.forEach(button => {
        button.addEventListener('touchend', function(e) {
            e.preventDefault();
            this.click();
        }, {passive: false});
    });
}

// ==================== MOTIVATIONAL QUOTES (OPTIONAL) ====================
const motivationalQuotes = [
    "NO PAIN, NO GAIN! 💪",
    "TRAIN INSANE OR REMAIN THE SAME! 🔥",
    "YOUR ONLY LIMIT IS YOU! 💯",
    "STRONGER EVERY DAY! 💪",
    "SWEAT NOW, SHINE LATER! ✨"
];

function showMotivationalQuote() {
    const quote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    console.log(`%c${quote}`, 'color: #FF0000; font-size: 20px; font-family: Oswald; font-weight: bold;');
}

// Show motivational quote every 30 seconds
// Uncomment to enable
// setInterval(showMotivationalQuote, 30000);

// ==================== PROGRAM FILTER (OPTIONAL) ====================
function filterPrograms(category) {
    const programCards = document.querySelectorAll('.program-card');
    
    programCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 10);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// ==================== SUCCESS STORIES CAROUSEL (OPTIONAL) ====================
let currentStory = 0;

function rotateSuccessStories() {
    const stories = document.querySelectorAll('.success-card');
    
    if (stories.length > 3) {
        stories.forEach(s => s.style.display = 'none');
        
        for (let i = 0; i < 3; i++) {
            const index = (currentStory + i) % stories.length;
            stories[index].style.display = 'block';
        }
        
        currentStory = (currentStory + 1) % stories.length;
    }
}

// Uncomment to enable carousel
// setInterval(rotateSuccessStories, 6000);

// ==================== WORKOUT TIMER (OPTIONAL FEATURE) ====================
function startWorkoutTimer(minutes) {
    let seconds = minutes * 60;
    
    const timerDisplay = document.createElement('div');
    timerDisplay.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #FF0000, #CC0000);
        color: white;
        padding: 40px 60px;
        font-family: 'Oswald', sans-serif;
        font-size: 4rem;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.8);
        border: 5px solid #FFC107;
    `;
    
    document.body.appendChild(timerDisplay);
    
    const timer = setInterval(() => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timerDisplay.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
        
        if (seconds <= 0) {
            clearInterval(timer);
            timerDisplay.textContent = 'DONE! 💪';
            setTimeout(() => timerDisplay.remove(), 3000);
        }
        
        seconds--;
    }, 1000);
}

// Uncomment and call to enable timer
// startWorkoutTimer(5); // 5 minute timer

// ==================== PROGRESS TRACKER (OPTIONAL) ====================
function trackProgress(weight, goalWeight) {
    const progress = ((goalWeight - weight) / goalWeight) * 100;
    console.log(`%c🎯 Progress: ${progress.toFixed(1)}% to your goal!`, 'color: #FFC107; font-size: 16px; font-weight: bold;');
}

// ==================== CALORIE COUNTER (OPTIONAL) ====================
function calculateBMR(weight, height, age, gender) {
    // BMR calculation using Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
    return Math.round(bmr);
}

// ==================== WORKOUT REMINDER (OPTIONAL) ====================
function setWorkoutReminder(time) {
    const now = new Date();
    const reminderTime = new Date(time);
    const timeUntilReminder = reminderTime - now;
    
    if (timeUntilReminder > 0) {
        setTimeout(() => {
            showNotification('🔥 Time to hit the gym! Your body is waiting!', 'success');
        }, timeUntilReminder);
    }
}

// ==================== MUSCLE GROUP TRACKER (OPTIONAL) ====================
const muscleGroups = {
    chest: 0,
    back: 0,
    legs: 0,
    shoulders: 0,
    arms: 0,
    core: 0
};

function logWorkout(muscleGroup) {
    if (muscleGroups.hasOwnProperty(muscleGroup)) {
        muscleGroups[muscleGroup]++;
        console.log(`%c✅ ${muscleGroup.toUpperCase()} workout logged! Total: ${muscleGroups[muscleGroup]}`, 'color: #4CAF50; font-weight: bold;');
    }
}

// ==================== REP COUNTER (OPTIONAL) ====================
let repCount = 0;

function countRep() {
    repCount++;
    console.log(`%cRep ${repCount} 💪`, 'color: #FF0000; font-size: 18px; font-weight: bold;');
    
    if (repCount % 10 === 0) {
        console.log(`%c🔥 ${repCount} REPS! KEEP PUSHING!`, 'color: #FFC107; font-size: 20px; font-weight: bold;');
    }
}

function resetReps() {
    console.log(`%c✅ Set Complete! ${repCount} reps done!`, 'color: #4CAF50; font-size: 18px; font-weight: bold;');
    repCount = 0;
}

// ==================== BACK TO TOP BUTTON ====================
function initBackToTop() {
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Back to Top');
    document.body.appendChild(backToTop);
    
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 110px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #FF0000, #CC0000);
            color: white;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 998;
            box-shadow: 0 4px 15px rgba(255, 0, 0, 0.4);
        }
        
        .back-to-top.visible {
            opacity: 1;
            visibility: visible;
        }
        
        .back-to-top:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 20px rgba(255, 0, 0, 0.6);
        }
    `;
    document.head.appendChild(style);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

document.addEventListener('DOMContentLoaded', initBackToTop);

// ==================== END OF SCRIPT ====================

console.log('✅ All JavaScript initialized successfully!');
console.log('💪 Iron Forge Fitness is ready to transform lives!');
console.log('🔥 NO EXCUSES, JUST RESULTS!');
