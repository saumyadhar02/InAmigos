/* ============================================================
   INAMIGOS FOUNDATION - Main JavaScript
   ============================================================ */

'use strict';

// ============================================================
// PRELOADER
// ============================================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1200);
    }
});

// ============================================================
// NAVBAR
// ============================================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('show');
    document.body.style.overflow = navLinks.classList.contains('show') ? 'hidden' : '';
});

// Close menu on link click
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('show');
        document.body.style.overflow = '';
    });
});

// Active link on scroll
const sections = document.querySelectorAll('section[id]');
function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ============================================================
// HERO BACKGROUND SLIDESHOW
// ============================================================
const slides = document.querySelectorAll('.hero-bg-slideshow .slide');
let currentSlide = 0;

function nextSlide() {
    if (slides.length === 0) return;
    slides.forEach(s => s.classList.remove('active'));
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

if (slides.length > 1) {
    setInterval(nextSlide, 5000);
}

// ============================================================
// COUNTER ANIMATION
// ============================================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const startTime = performance.now();

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    }

    requestAnimationFrame(updateCounter);
}

// ============================================================
// INTERSECTION OBSERVER FOR COUNTERS
// ============================================================
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.impact-number, .stat-number.hero-stat .stat-number');
            entry.target.querySelectorAll('.impact-number, .hero-stat .stat-number').forEach(counter => {
                const target = parseInt(counter.dataset.count) || 0;
                animateCounter(counter, target);
            });

            // Also animate hero stats if they're visible
            const heroCounters = document.querySelectorAll('.hero-stat .stat-number');
            heroCounters.forEach(counter => {
                if (isElementInViewport(counter)) {
                    const target = parseInt(counter.dataset.count) || 0;
                    animateCounter(counter, target);
                }
            });

            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

// Observe impact section for counters
const impactSection = document.querySelector('.impact');
if (impactSection) {
    counterObserver.observe(impactSection);
}

// Also observe hero stats when they first appear
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ============================================================
// AOS - ANIMATE ON SCROLL (Custom Implementation)
// ============================================================
const aosElements = document.querySelectorAll('[data-aos]');

const aosObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            aosObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

aosElements.forEach(el => aosObserver.observe(el));

// ============================================================
// DONATE BUTTON SELECTION
// ============================================================
const donateBtns = document.querySelectorAll('.donate-btn');
const customAmountInput = document.querySelector('.custom-amount-input');

donateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        donateBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (btn.dataset.amount === 'custom') {
            customAmountInput.style.display = 'block';
        } else {
            customAmountInput.style.display = 'none';
        }
    });
});

// ============================================================
// DONATE SUBMIT
// ============================================================
const donateSubmit = document.querySelector('.donate-submit');
if (donateSubmit) {
    donateSubmit.addEventListener('click', () => {
        let amount = 2000; // default
        const activeBtn = document.querySelector('.donate-btn.active');
        if (activeBtn) {
            if (activeBtn.dataset.amount === 'custom') {
                const customVal = document.getElementById('customAmount').value;
                amount = parseInt(customVal) || 0;
            } else {
                amount = parseInt(activeBtn.dataset.amount);
            }
        }

        if (amount <= 0) {
            alert('Please enter a valid donation amount.');
            return;
        }

        alert(`Thank you for your generous donation of ₹${amount.toLocaleString()}!\n\nOur team will reach out to you shortly with payment details.\n\nTogether, we can make a difference! 🤝`);
    });
}

// ============================================================
// LIGHTBOX GALLERY
// ============================================================
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxCaption = document.querySelector('.lightbox-caption');
const lightboxIcon = document.querySelector('.lightbox-icon i');
const lightboxClose = document.querySelector('.lightbox-close');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const caption = item.dataset.caption || 'InAmigos Foundation';
        const iconClass = item.querySelector('.gallery-img i')?.className || 'fa fa-image';

        lightboxIcon.className = iconClass;
        lightboxCaption.textContent = caption;
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
});

function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
        closeModal();
    }
});

// ============================================================
// MODAL (Get Involved)
// ============================================================
const modal = document.getElementById('modal');
const modalClose = document.querySelector('.modal-close');
const modalTitle = document.getElementById('modalTitle');
const modalForm = document.getElementById('modalForm');
const modalType = document.getElementById('modalType');

function openModal(type) {
    const titles = {
        'volunteer': 'Become a Volunteer',
        'partner': 'Partner With Us',
        'fundraise': 'Start Fundraising'
    };

    modalTitle.textContent = titles[type] || 'Get Involved';
    modalType.value = type;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Make openModal globally accessible
window.openModal = openModal;

function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Modal form submission
modalForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('modalName').value.trim();
    const email = document.getElementById('modalEmail').value.trim();
    const message = document.getElementById('modalMessage').value.trim();

    if (!name || !email || !message) {
        modalForm.classList.add('shake');
        setTimeout(() => modalForm.classList.remove('shake'), 500);
        return;
    }

    const type = modalType.value;
    const typeLabels = {
        'volunteer': 'Volunteer Application',
        'partner': 'Partnership Inquiry',
        'fundraise': 'Fundraising Request'
    };

    alert(`✅ Thank you, ${name}!\n\nYour ${typeLabels[type] || 'inquiry'} has been submitted successfully.\n\nWe will get back to you at ${email} within 48 hours.\n\nWarm regards,\nInAmigos Foundation Team 🤝`);

    modalForm.reset();
    closeModal();
});

// ============================================================
// CONTACT FORM
// ============================================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const subject = document.getElementById('contactSubject').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        // Validation
        if (!name || !email || !message) {
            alert('Please fill in all required fields (Name, Email, and Message).');
            return;
        }

        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        alert(`✅ Message Sent Successfully!\n\nHi ${name},\n\nThank you for reaching out to InAmigos Foundation. We have received your ${subject ? `message regarding "${subject}"` : 'message'} and our team will respond to you within 24-48 hours.\n\nTogether, we can create lasting impact! 🚀`);

        contactForm.reset();
    });
}

// Email validation helper
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ============================================================
// NEWSLETTER FORM
// ============================================================
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        const email = input.value.trim();

        if (!email || !isValidEmail(email)) {
            alert('Please enter a valid email address to subscribe.');
            return;
        }

        alert(`🎉 You're subscribed!\n\nThank you for subscribing to the InAmigos Foundation newsletter. You'll receive updates on our projects, impact stories, and ways to get involved.\n\nCheck your inbox at ${email} for a confirmation email.`);
        input.value = '';
    });
}

// ============================================================
// BACK TO TOP BUTTON
// ============================================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================================
// SMOOTH SCROLL FOR ANCHOR LINKS (Fallback)
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ============================================================
// PARALLAX LIKE EFFECT (Mouse move on hero)
// ============================================================
const hero = document.querySelector('.hero');
if (hero) {
    hero.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = hero.getBoundingClientRect();

        const x = (clientX - left) / width - 0.5;
        const y = (clientY - top) / height - 0.5;

        const title = hero.querySelector('.hero-title');
        const subtitle = hero.querySelector('.hero-subtitle');

        if (title) {
            title.style.transform = `translate(${x * 20}px, ${y * 15}px)`;
        }
        if (subtitle) {
            subtitle.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
        }
    });

    hero.addEventListener('mouseleave', () => {
        const title = hero.querySelector('.hero-title');
        const subtitle = hero.querySelector('.hero-subtitle');
        if (title) title.style.transform = '';
        if (subtitle) subtitle.style.transform = '';
    });
}

// ============================================================
// FORM SHAKE ANIMATION (Error feedback)
// ============================================================
const style = document.createElement('style');
style.textContent = `
    @keyframes shakeAnim {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    .shake {
        animation: shakeAnim 0.5s ease-in-out;
    }
`;
document.head.appendChild(style);

// ============================================================
// CONSOLE BRANDING
// ============================================================
console.log('%c🤝 InAmigos Foundation', 'font-size: 24px; font-weight: bold;');
console.log('%cCreating lasting social impact across India.', 'font-size: 14px; color: #FF6B35;');
console.log('%c🌐 www.inamigos.org', 'font-size: 12px;');

// ============================================================
// DYNAMIC YEAR IN FOOTER
// ============================================================
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    const year = new Date().getFullYear();
    footerYear.innerHTML = footerYear.innerHTML.replace('2025', year);
}

// ============================================================
// INTERSECTION OBSERVER FOR PROJECT CARDS (Stagger)
// ============================================================
const projectCards = document.querySelectorAll('.project-card');
const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    projectObserver.observe(card);
});

console.log('✅ InAmigos Foundation website initialized successfully!');

