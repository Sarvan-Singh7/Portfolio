// Global variables
let currentTheme = 'light';
const typedTextElement = document.querySelector('.typed-text');
const cursorElement = document.querySelector('.cursor');
const roles = ['Front End Developer', 'JavaScript Enthusiast', 'Problem Solver', 'Tech Enthusiast'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

// Project data
const projectData = {
    1: {
        title: 'E-Commerce Platform',
        description: 'A comprehensive full-stack e-commerce solution built with modern technologies. Features include user authentication, product management, shopping cart functionality, payment integration with Stripe, order tracking, and an intuitive admin dashboard for inventory management.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Express', 'JWT'],
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop',
        demo: '#',
        github: '#'
    },
    2: {
        title: 'Task Management App',
        description: 'A collaborative task management tool designed for teams. Features real-time updates using WebSockets, drag-and-drop functionality, team collaboration tools, progress tracking, deadline notifications, and comprehensive project analytics.',
        technologies: ['Vue.js', 'Express', 'Socket.io', 'PostgreSQL', 'Node.js', 'JWT'],
        image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop',
        demo: '#',
        github: '#'
    },
    3: {
        title: 'Social Media Dashboard',
        description: 'An advanced analytics dashboard for social media management. Includes data visualization with interactive charts, automated reporting, social media scheduling, engagement analytics, and multi-platform integration.',
        technologies: ['React', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop',
        demo: '#',
        github: '#'
    },
    4: {
        title: 'Weather Forecast App',
        description: 'A real-time weather application with location-based forecasts, interactive weather maps, severe weather alerts, 7-day forecasts, and offline functionality. Built as a Progressive Web App (PWA) for mobile and desktop.',
        technologies: ['JavaScript', 'OpenWeather API', 'Chart.js', 'PWA', 'Service Workers', 'IndexedDB'],
        image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500&h=300&fit=crop',
        demo: '#',
        github: '#'
    },
    5: {
        title: 'Learning Management System',
        description: 'A complete Learning Management System with course creation tools, progress tracking, interactive assessments, video streaming, student-teacher messaging, gradebook, and comprehensive analytics for educators.',
        technologies: ['Angular', 'Spring Boot', 'MySQL', 'Docker', 'AWS S3', 'WebRTC'],
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=300&fit=crop',
        demo: '#',
        github: '#'
    },
    6: {
        title: 'AI Chat Assistant',
        description: 'An intelligent chatbot with natural language processing capabilities, context awareness, multi-language support, sentiment analysis, and integration with various APIs. Built using modern AI technologies.',
        technologies: ['Python', 'TensorFlow', 'React', 'WebSocket', 'NLTK', 'OpenAI API'],
        image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=500&h=300&fit=crop',
        demo: '#',
        github: '#'
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);

    // Initialize all features
    initializeNavigation();
    initializeThemeToggle();
    initializeTypingAnimation();
    initializeScrollAnimations();
    initializeSkillBars();
    initializeModal();
    initializeContactForm();
    initializeScrollEffects();
});

// Navigation functionality
function initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update active navigation link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Theme toggle functionality
function initializeThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-color-scheme', currentTheme);
    updateThemeIcon(themeIcon);

    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-color-scheme', currentTheme);
        localStorage.setItem('theme', currentTheme);
        updateThemeIcon(themeIcon);
    });
}

function updateThemeIcon(icon) {
    icon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Typing animation
function initializeTypingAnimation() {
    if (!typedTextElement) return;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typedTextElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500; // Pause before starting new word
        }

        setTimeout(typeEffect, typeSpeed);
    }

    typeEffect();
}

// Scroll animations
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

    // Add fade-in class to elements
    const elementsToAnimate = document.querySelectorAll('.skill-item, .project-card, .timeline-item, .cert-item, .contact-item');
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Skill bars animation
function initializeSkillBars() {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillFills = entry.target.querySelectorAll('.skill-fill');
                skillFills.forEach(fill => {
                    const width = fill.getAttribute('data-width');
                    setTimeout(() => {
                        fill.style.width = width + '%';
                    }, 200);
                });
            }
        });
    }, { threshold: 0.5 });

    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }
}

// Modal functionality
function initializeModal() {
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const projectViewBtns = document.querySelectorAll('.project-view-btn');

    // Open modal
    projectViewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectCard = btn.closest('.project-card');
            const projectId = projectCard.getAttribute('data-project');
            openModal(projectId);
        });
    });

    // Close modal
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
}

function openModal(projectId) {
    const modal = document.getElementById('project-modal');
    const project = projectData[projectId];
    
    if (!project) return;

    // Populate modal content
    document.getElementById('modal-image').src = project.image;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-description').textContent = project.description;
    document.getElementById('modal-demo').href = project.demo;
    document.getElementById('modal-github').href = project.github;

    // Populate technologies
    const modalTech = document.getElementById('modal-tech');
    modalTech.innerHTML = '';
    project.technologies.forEach(tech => {
        const techSpan = document.createElement('span');
        techSpan.textContent = tech;
        modalTech.appendChild(techSpan);
    });

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors
        clearFormErrors();

        // Validate form
        const formData = new FormData(contactForm);
        const errors = validateForm(formData);

        if (Object.keys(errors).length === 0) {
            // Simulate form submission
            showFormSuccess();
            contactForm.reset();
        } else {
            showFormErrors(errors);
        }
    });

    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            clearFieldError(input);
        });
    });
}

function validateForm(formData) {
    const errors = {};
    
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const subject = formData.get('subject').trim();
    const message = formData.get('message').trim();

    if (!name || name.length < 2) {
        errors.name = 'Name must be at least 2 characters long';
    }

    if (!email || !isValidEmail(email)) {
        errors.email = 'Please enter a valid email address';
    }

    if (!subject || subject.length < 3) {
        errors.subject = 'Subject must be at least 3 characters long';
    }

    if (!message || message.length < 10) {
        errors.message = 'Message must be at least 10 characters long';
    }

    return errors;
}

function validateField(input) {
    const value = input.value.trim();
    const fieldName = input.name;
    let error = '';

    switch (fieldName) {
        case 'name':
            if (!value || value.length < 2) {
                error = 'Name must be at least 2 characters long';
            }
            break;
        case 'email':
            if (!value || !isValidEmail(value)) {
                error = 'Please enter a valid email address';
            }
            break;
        case 'subject':
            if (!value || value.length < 3) {
                error = 'Subject must be at least 3 characters long';
            }
            break;
        case 'message':
            if (!value || value.length < 10) {
                error = 'Message must be at least 10 characters long';
            }
            break;
    }

    if (error) {
        showFieldError(input, error);
    } else {
        clearFieldError(input);
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormErrors(errors) {
    Object.keys(errors).forEach(field => {
        const input = document.getElementById(field);
        showFieldError(input, errors[field]);
    });
}

function showFieldError(input, message) {
    const errorElement = document.getElementById(input.name + '-error');
    if (errorElement) {
        errorElement.textContent = message;
        input.classList.add('error');
    }
}

function clearFieldError(input) {
    const errorElement = document.getElementById(input.name + '-error');
    if (errorElement) {
        errorElement.textContent = '';
        input.classList.remove('error');
    }
}

function clearFormErrors() {
    const errorElements = document.querySelectorAll('.form-error');
    const inputs = document.querySelectorAll('.form-control');
    
    errorElements.forEach(error => error.textContent = '');
    inputs.forEach(input => input.classList.remove('error'));
}

function showFormSuccess() {
    const formSuccess = document.getElementById('form-success');
    formSuccess.classList.add('show');
    
    setTimeout(() => {
        formSuccess.classList.remove('show');
    }, 5000);
}

// Scroll effects
function initializeScrollEffects() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Hero buttons smooth scrolling
document.addEventListener('DOMContentLoaded', () => {
    const heroButtons = document.querySelectorAll('.hero-buttons a');
    
    heroButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const href = button.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 70;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// Scroll indicator in hero section
document.addEventListener('DOMContentLoaded', () => {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                const offsetTop = aboutSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (heroSection && heroContent) {
        const rate = scrolled * -0.5;
        heroContent.style.transform = `translateY(${rate}px)`;
    }
});

// Add hover effects to project cards
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Smooth reveal animations for timeline items
document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
        item.style.transition = 'all 0.6s ease';
        timelineObserver.observe(item);
    });
});

// Add loading states to buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.type === 'submit') {
                this.style.position = 'relative';
                this.style.pointerEvents = 'none';
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                
                setTimeout(() => {
                    this.style.pointerEvents = 'auto';
                    this.innerHTML = 'Send Message';
                }, 2000);
            }
        });
    });
});

// Add custom cursor effect (optional)
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Add cursor styles
    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
        .custom-cursor {
            position: fixed;
            width: 20px;
            height: 20px;
            background: var(--color-primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: 0.7;
            transition: transform 0.1s ease;
        }
        
        .custom-cursor.hover {
            transform: scale(1.5);
        }
    `;
    document.head.appendChild(cursorStyle);
    
    // Add hover effects
    const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-item');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
});

// Performance optimization: Debounce scroll events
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

// Apply debounce to scroll events
const debouncedScrollHandler = debounce(() => {
    updateActiveNavLink();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Add error handling for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.style.display = 'none';
            
            // Create placeholder
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%;
                height: 200px;
                background: var(--color-secondary);
                display: flex;
                align-items: center;
                justify-content: center;
                color: var(--color-text-secondary);
                font-size: var(--font-size-md);
                border-radius: var(--radius-base);
            `;
            placeholder.textContent = 'Image not available';
            
            this.parentNode.insertBefore(placeholder, this);
        });
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Add focus styles for keyboard navigation
const keyboardStyle = document.createElement('style');
keyboardStyle.textContent = `
    .keyboard-navigation *:focus {
        outline: 2px solid var(--color-primary) !important;
        outline-offset: 2px !important;
    }
`;
document.head.appendChild(keyboardStyle);