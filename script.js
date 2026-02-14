// ===================================
// Treatment Data
// ===================================
const treatments = [
    { id: 1, name: 'Shirodhara', category: 'Therapy', benefits: ['Reduces stress and anxiety', 'Improves sleep quality', 'Enhances mental clarity'] },
    { id: 2, name: 'Abhyangam', category: 'Massage', benefits: ['Improves circulation', 'Nourishes skin', 'Promotes deep relaxation'] },
    { id: 3, name: 'Basti', category: 'Panchakarma', benefits: ['Cleanses colon', 'Balances Vata dosha', 'Relieves constipation'] },
    { id: 4, name: 'Nasya', category: 'Panchakarma', benefits: ['Clears sinuses', 'Improves breathing', 'Relieves headaches'] },
    { id: 5, name: 'Virechana', category: 'Panchakarma', benefits: ['Detoxifies liver', 'Balances Pitta dosha', 'Improves digestion'] },
    { id: 6, name: 'Vamana', category: 'Panchakarma', benefits: ['Removes excess Kapha', 'Treats respiratory issues', 'Clears congestion'] },
    { id: 7, name: 'Raktamokshana', category: 'Panchakarma', benefits: ['Purifies blood', 'Treats skin disorders', 'Reduces inflammation'] },
    { id: 8, name: 'Swedana', category: 'Therapy', benefits: ['Opens pores', 'Eliminates toxins', 'Relieves stiffness'] },
    { id: 9, name: 'Snehana', category: 'Therapy', benefits: ['Lubricates tissues', 'Prepares for detox', 'Nourishes body'] },
    { id: 10, name: 'Pizhichil', category: 'Therapy', benefits: ['Rejuvenates body', 'Relieves pain', 'Improves flexibility'] },
    { id: 11, name: 'Njavarakizhi', category: 'Therapy', benefits: ['Strengthens muscles', 'Nourishes joints', 'Improves skin tone'] },
    { id: 12, name: 'Kativasti', category: 'Specialized', benefits: ['Relieves back pain', 'Strengthens spine', 'Reduces inflammation'] },
    { id: 13, name: 'Greeva Vasti', category: 'Specialized', benefits: ['Relieves neck pain', 'Reduces stiffness', 'Improves mobility'] },
    { id: 14, name: 'Janu Vasti', category: 'Specialized', benefits: ['Treats knee pain', 'Lubricates joints', 'Improves flexibility'] },
    { id: 15, name: 'Netra Tarpana', category: 'Specialized', benefits: ['Improves vision', 'Relieves eye strain', 'Nourishes eyes'] },
    { id: 16, name: 'Karnapoorana', category: 'Specialized', benefits: ['Improves hearing', 'Relieves ear pain', 'Clears blockages'] },
    { id: 17, name: 'Udvartana', category: 'Massage', benefits: ['Reduces cellulite', 'Exfoliates skin', 'Promotes weight loss'] },
    { id: 18, name: 'Padabhyanga', category: 'Massage', benefits: ['Relieves foot pain', 'Improves sleep', 'Reduces stress'] },
    { id: 19, name: 'Mukha Lepam', category: 'Therapy', benefits: ['Improves complexion', 'Reduces wrinkles', 'Nourishes facial skin'] },
    { id: 20, name: 'Ksheeradhara', category: 'Therapy', benefits: ['Cools body', 'Relieves stress', 'Improves skin health'] },
    { id: 21, name: 'Thalam', category: 'Therapy', benefits: ['Calms mind', 'Improves concentration', 'Relieves headaches'] },
    { id: 22, name: 'Lepanam', category: 'Therapy', benefits: ['Reduces inflammation', 'Treats skin conditions', 'Relieves pain'] },
    { id: 23, name: 'Kizhi', category: 'Therapy', benefits: ['Relieves joint pain', 'Reduces swelling', 'Improves circulation'] },
    { id: 24, name: 'Elakizhi', category: 'Therapy', benefits: ['Treats arthritis', 'Reduces stiffness', 'Improves mobility'] },
    { id: 25, name: 'Podikizhi', category: 'Therapy', benefits: ['Relieves muscle pain', 'Reduces inflammation', 'Improves flexibility'] },
    { id: 26, name: 'Navarakizhi', category: 'Therapy', benefits: ['Nourishes tissues', 'Improves strength', 'Enhances skin glow'] },
    { id: 27, name: 'Sarvangadhara', category: 'Therapy', benefits: ['Full body relaxation', 'Improves circulation', 'Reduces stress'] },
    { id: 28, name: 'Takradhara', category: 'Therapy', benefits: ['Cools mind', 'Treats insomnia', 'Relieves migraines'] },
    { id: 29, name: 'Kashaya Vasti', category: 'Panchakarma', benefits: ['Cleanses colon', 'Balances doshas', 'Improves digestion'] },
    { id: 30, name: 'Sneha Vasti', category: 'Panchakarma', benefits: ['Nourishes tissues', 'Lubricates joints', 'Relieves constipation'] },
    { id: 31, name: 'Anuvasana Vasti', category: 'Panchakarma', benefits: ['Strengthens body', 'Improves vitality', 'Balances Vata'] },
    { id: 32, name: 'Uttara Vasti', category: 'Specialized', benefits: ['Treats reproductive issues', 'Improves fertility', 'Balances hormones'] },
    { id: 33, name: 'Yoni Prakshalanam', category: 'Specialized', benefits: ['Cleanses reproductive system', 'Treats infections', 'Improves health'] },
    { id: 34, name: 'Avagaha', category: 'Therapy', benefits: ['Relieves pelvic pain', 'Treats hemorrhoids', 'Improves circulation'] },
    { id: 35, name: 'Dhanyamla Dhara', category: 'Therapy', benefits: ['Treats paralysis', 'Reduces inflammation', 'Improves mobility'] },
    { id: 36, name: 'Marma Chikitsa', category: 'Specialized', benefits: ['Balances energy', 'Relieves pain', 'Improves vitality'] },
    { id: 37, name: 'Agnikarma', category: 'Specialized', benefits: ['Treats chronic pain', 'Reduces inflammation', 'Improves healing'] },
    { id: 38, name: 'Jalaukavacharana', category: 'Specialized', benefits: ['Purifies blood', 'Treats skin diseases', 'Reduces toxins'] },
    { id: 39, name: 'Shashti Shali Pinda Sweda', category: 'Therapy', benefits: ['Nourishes muscles', 'Improves strength', 'Enhances skin'] },
    { id: 40, name: 'Patra Pinda Sweda', category: 'Therapy', benefits: ['Relieves pain', 'Reduces stiffness', 'Improves circulation'] },
    { id: 41, name: 'Choorna Pinda Sweda', category: 'Therapy', benefits: ['Treats arthritis', 'Reduces swelling', 'Improves mobility'] },
    { id: 42, name: 'Upanaha Sweda', category: 'Therapy', benefits: ['Deep tissue healing', 'Reduces inflammation', 'Relieves chronic pain'] },
    { id: 43, name: 'Akshi Tarpana', category: 'Specialized', benefits: ['Strengthens eyes', 'Improves vision', 'Prevents eye diseases'] },
    { id: 44, name: 'Shiro Abhyanga', category: 'Massage', benefits: ['Relieves headaches', 'Improves hair health', 'Reduces stress'] },
    { id: 45, name: 'Mukha Abhyanga', category: 'Massage', benefits: ['Improves facial glow', 'Reduces wrinkles', 'Relaxes facial muscles'] }
];

// ===================================
// Testimonials Data
// ===================================
const testimonials = [
    {
        id: 1,
        name: 'Priya Sharma',
        treatment: 'Panchakarma Therapy',
        quote: 'Dr. Lilima Dash\'s expertise in Panchakarma transformed my health. The clinic environment is peaceful and the treatments are authentic. I feel rejuvenated!',
        rating: 5
    },
    {
        id: 2,
        name: 'Rajesh Kumar',
        treatment: 'Shirodhara',
        quote: 'After years of stress and insomnia, Shirodhara treatment at Dynamic Ayur Care brought me peace. Dr. Dash\'s personalized approach made all the difference.',
        rating: 5
    },
    {
        id: 3,
        name: 'Anita Patel',
        treatment: 'Kativasti',
        quote: 'My chronic back pain is finally manageable thanks to the Kativasti treatment. The care and attention I received here is unmatched. Highly recommended!',
        rating: 5
    },
    {
        id: 4,
        name: 'Suresh Reddy',
        treatment: 'Abhyangam',
        quote: 'The Abhyangam massage therapy improved my circulation and overall well-being. Dr. Lilima Dash truly understands Ayurvedic healing principles.',
        rating: 5
    },
    {
        id: 5,
        name: 'Meera Singh',
        treatment: 'Nasya',
        quote: 'I suffered from chronic sinusitis for years. After Nasya treatment at Dynamic Ayur Care, I can breathe freely again. Thank you, Dr. Dash!',
        rating: 5
    }
];

// ===================================
// Initialize Page
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    initializeTreatments();
    initializeTestimonials();
    initializeScrollAnimations();
    initializeMobileMenu();
    initializeStickyNav();
    initializeTimelineInteraction();
});

// ===================================
// Treatment Cards Generation
// ===================================
function initializeTreatments() {
    const grid = document.getElementById('treatments-grid');
    
    treatments.forEach((treatment, index) => {
        const card = document.createElement('div');
        card.className = 'treatment-card fade-in';
        card.setAttribute('data-testid', 'treatment-card');
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `${treatment.name} - ${treatment.category} treatment`);
        
        // Add staggered animation delay
        card.style.animationDelay = `${index * 0.05}s`;
        
        card.innerHTML = `
            <div class="treatment-card-front">
                <h3 class="treatment-name">${treatment.name}</h3>
                <p class="treatment-category">${treatment.category}</p>
            </div>
            <div class="treatment-card-back">
                <h3 class="treatment-name">${treatment.name}</h3>
                <ul class="treatment-benefits">
                    ${treatment.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                </ul>
                <a href="#contact" class="learn-more">Book Now</a>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// ===================================
// Testimonial Slider
// ===================================
let currentTestimonial = 0;
let testimonialInterval;

function initializeTestimonials() {
    const track = document.getElementById('testimonial-track');
    const dotsContainer = document.getElementById('slider-dots');
    
    testimonials.forEach((testimonial, index) => {
        // Create testimonial item
        const item = document.createElement('div');
        item.className = `testimonial-item ${index === 0 ? 'active' : ''}`;
        item.innerHTML = `
            <p class="testimonial-quote">${testimonial.quote}</p>
            <p class="testimonial-author">${testimonial.name}</p>
            <p class="testimonial-treatment">${testimonial.treatment}</p>
            <div class="testimonial-rating">${'★'.repeat(testimonial.rating)}</div>
        `;
        track.appendChild(item);
        
        // Create dot
        const dot = document.createElement('span');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('role', 'button');
        dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
        dot.addEventListener('click', () => goToTestimonial(index));
        dotsContainer.appendChild(dot);
    });
    
    // Auto-play
    startTestimonialAutoPlay();
    
    // Pause on hover
    track.addEventListener('mouseenter', stopTestimonialAutoPlay);
    track.addEventListener('mouseleave', startTestimonialAutoPlay);
}

function goToTestimonial(index) {
    const items = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.dot');
    
    items[currentTestimonial].classList.remove('active');
    dots[currentTestimonial].classList.remove('active');
    
    currentTestimonial = index;
    
    items[currentTestimonial].classList.add('active');
    dots[currentTestimonial].classList.add('active');
}

function nextTestimonial() {
    const next = (currentTestimonial + 1) % testimonials.length;
    goToTestimonial(next);
}

function prevTestimonial() {
    const prev = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    goToTestimonial(prev);
}

function startTestimonialAutoPlay() {
    testimonialInterval = setInterval(nextTestimonial, 5000);
}

function stopTestimonialAutoPlay() {
    clearInterval(testimonialInterval);
}

// Slider controls
document.querySelector('.slider-control.next').addEventListener('click', () => {
    stopTestimonialAutoPlay();
    nextTestimonial();
    startTestimonialAutoPlay();
});

document.querySelector('.slider-control.prev').addEventListener('click', () => {
    stopTestimonialAutoPlay();
    prevTestimonial();
    startTestimonialAutoPlay();
});

// ===================================
// Scroll Animations
// ===================================
function initializeScrollAnimations() {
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
    
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// ===================================
// Mobile Menu
// ===================================
function initializeMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const isExpanded = navLinks.classList.contains('active');
        toggle.setAttribute('aria-expanded', isExpanded);
    });
    
    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// ===================================
// Sticky Navigation
// ===================================
function initializeStickyNav() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
}

// ===================================
// Timeline Interaction
// ===================================
function initializeTimelineInteraction() {
    const steps = document.querySelectorAll('.timeline-step');
    
    steps.forEach(step => {
        step.addEventListener('click', () => {
            steps.forEach(s => s.classList.remove('active'));
            step.classList.add('active');
        });
        
        step.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                steps.forEach(s => s.classList.remove('active'));
                step.classList.add('active');
            }
        });
    });
    
    // Arrow key navigation
    document.addEventListener('keydown', (e) => {
        const activeStep = document.querySelector('.timeline-step:focus');
        if (!activeStep) return;
        
        const currentIndex = Array.from(steps).indexOf(activeStep);
        
        if (e.key === 'ArrowRight' && currentIndex < steps.length - 1) {
            steps[currentIndex + 1].focus();
        } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
            steps[currentIndex - 1].focus();
        }
    });
}

// ===================================
// Booking Modal
// ===================================
function openBookingModal() {
    const modal = document.getElementById('booking-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus trap
    const focusableElements = modal.querySelectorAll('button, a');
    if (focusableElements.length > 0) {
        focusableElements[0].focus();
    }
}

function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBookingModal();
    }
});

// Close modal on backdrop click
document.getElementById('booking-modal').addEventListener('click', (e) => {
    if (e.target.id === 'booking-modal') {
        closeBookingModal();
    }
});

// ===================================
// Smooth Scroll
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Parallax Effect (Simple)
// ===================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});
