/*=============== MOBILE MENU TOGGLE ===============*/
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

// Show mobile menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Hide mobile menu
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Close menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

/*=============== SMOOTH SCROLL FOR NAVIGATION LINKS ===============*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/*=============== ACTIVE SECTION HIGHLIGHTING ===============*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href*="${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', scrollActive);

/*=============== PORTFOLIO LIGHTBOX ===============*/
const portfolioItems = document.querySelectorAll('.portfolio__item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCategory = document.getElementById('lightbox-category');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentImageIndex = 0;
const images = [];

// Populate images array from portfolio items
portfolioItems.forEach((item, index) => {
    const img = item.querySelector('img');
    const title = item.querySelector('.portfolio__title').textContent;
    const category = item.querySelector('.portfolio__category').textContent;
    
    images.push({
        src: img.src,
        title: title,
        category: category
    });
    
    // Open lightbox on click
    item.addEventListener('click', () => {
        openLightbox(index);
    });
});

function openLightbox(index) {
    currentImageIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

function updateLightbox() {
    const currentImage = images[currentImageIndex];
    lightboxImage.src = currentImage.src;
    lightboxTitle.textContent = currentImage.title;
    lightboxCategory.textContent = currentImage.category;
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    updateLightbox();
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    updateLightbox();
}

// Event listeners for lightbox controls
lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', showNextImage);
lightboxPrev.addEventListener('click', showPrevImage);

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
});

/*=============== TESTIMONIALS CAROUSEL ===============*/
const testimonials = document.querySelectorAll('.testimonial');
const testimonialDots = document.querySelectorAll('.testimonial__dot');
let currentTestimonial = 0;
let testimonialInterval;

function showTestimonial(index) {
    // Remove active class from all testimonials and dots
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    testimonialDots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Add active class to current testimonial and dot
    testimonials[index].classList.add('active');
    testimonialDots[index].classList.add('active');
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Auto-rotate testimonials every 5 seconds
function startTestimonialAutoplay() {
    testimonialInterval = setInterval(nextTestimonial, 5000);
}

// Stop auto-rotation
function stopTestimonialAutoplay() {
    clearInterval(testimonialInterval);
}

// Manual navigation with dots
testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        stopTestimonialAutoplay();
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
        startTestimonialAutoplay();
    });
});

// Start autoplay
startTestimonialAutoplay();

// Pause on hover
const testimonialContainer = document.querySelector('.testimonials__container');
testimonialContainer?.addEventListener('mouseenter', stopTestimonialAutoplay);
testimonialContainer?.addEventListener('mouseleave', startTestimonialAutoplay);

/*=============== CONTACT FORM VALIDATION ===============*/
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(formData) {
    let isValid = true;
    const errors = {};
    
    // Name validation
    const name = formData.get('name').trim();
    if (!name) {
        errors.name = 'Name is required';
        isValid = false;
    } else if (name.length < 2) {
        errors.name = 'Name must be at least 2 characters';
        isValid = false;
    }
    
    // Email validation
    const email = formData.get('email').trim();
    if (!email) {
        errors.email = 'Email is required';
        isValid = false;
    } else if (!emailRegex.test(email)) {
        errors.email = 'Please enter a valid email address';
        isValid = false;
    }
    
    // Message validation
    const message = formData.get('message').trim();
    if (!message) {
        errors.message = 'Message is required';
        isValid = false;
    } else if (message.length < 10) {
        errors.message = 'Message must be at least 10 characters';
        isValid = false;
    }
    
    return { isValid, errors };
}

function showFormErrors(errors) {
    // Clear all previous errors
    document.querySelectorAll('.form__error').forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
    
    // Show new errors
    Object.keys(errors).forEach(field => {
        const errorElement = document.getElementById(`${field}-error`);
        if (errorElement) {
            errorElement.textContent = errors[field];
            errorElement.classList.add('show');
        }
    });
}

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form__message ${type}`;
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form__message';
    }, 5000);
}

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const validation = validateForm(formData);
        
        // Clear previous errors
        showFormErrors({});
        
        if (!validation.isValid) {
            showFormErrors(validation.errors);
            return;
        }
        
        // If validation passes, submit the form
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                showFormMessage('Thank you! Your message has been sent successfully.', 'success');
                contactForm.reset();
            } else {
                showFormMessage('Oops! There was a problem submitting your form. Please try again.', 'error');
            }
        } catch (error) {
            showFormMessage('Oops! There was a problem submitting your form. Please try again.', 'error');
        }
    });
    
    // Real-time validation on input
    const formInputs = contactForm.querySelectorAll('.form__input, .form__textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            const formData = new FormData(contactForm);
            const validation = validateForm(formData);
            
            // Only show error for the current field
            const fieldName = input.getAttribute('name');
            const errorElement = document.getElementById(`${fieldName}-error`);
            
            if (errorElement) {
                if (validation.errors[fieldName]) {
                    errorElement.textContent = validation.errors[fieldName];
                    errorElement.classList.add('show');
                } else {
                    errorElement.classList.remove('show');
                    errorElement.textContent = '';
                }
            }
        });
    });
}

/*=============== SCROLL TO TOP BUTTON ===============*/
const scrollTopBtn = document.getElementById('scroll-top');

function toggleScrollTopButton() {
    if (window.scrollY >= 400) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
}

window.addEventListener('scroll', toggleScrollTopButton);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/*=============== SCROLL ANIMATIONS (Intersection Observer) ===============*/
const animatedElements = document.querySelectorAll('[data-aos]');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

animatedElements.forEach(element => {
    observer.observe(element);
});

/*=============== HEADER BACKGROUND ON SCROLL ===============*/
const header = document.getElementById('header');

function changeHeaderBackground() {
    if (window.scrollY >= 80) {
        header.style.backgroundColor = 'rgba(26, 26, 26, 0.98)';
    } else {
        header.style.backgroundColor = 'rgba(26, 26, 26, 0.95)';
    }
}

window.addEventListener('scroll', changeHeaderBackground);

/*=============== CONSOLE MESSAGE ===============*/
console.log('%cLensCraft Photography', 'font-size: 20px; font-weight: bold; color: #d4af37;');
console.log('%cWebsite by Antigravity AI', 'font-size: 12px; color: #b8b8b8;');
