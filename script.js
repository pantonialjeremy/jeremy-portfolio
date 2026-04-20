// Smooth scrolling for navigation links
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

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Modal functionality
const aboutCards = document.querySelectorAll('.about-card button');
const projectButtons = document.querySelectorAll('button[data-modal]');

aboutCards.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card click
        const card = button.closest('.about-card');
        const modalId = card.getAttribute('data-modal') + '-modal';
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    });
});

projectButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const modalId = this.getAttribute('data-modal') + '-modal';
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    });
});

const modals = document.querySelectorAll('.modal');
const closeButtons = document.querySelectorAll('.close');

closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        button.closest('.modal').style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    });
});

// Close modal when clicking outside
modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});

// Contact form handling with EmailJS
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Initialize EmailJS with your public key
        emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
        
        // Get form data
        const formData = {
            from_name: this.name.value,
            from_email: this.email.value,
            message: this.message.value,
            to_email: "your-gmail@gmail.com" // Replace with your Gmail address
        };
        
        // Simple validation
        if (formData.from_name && formData.from_email && formData.message) {
            // Send email using EmailJS
            emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", formData) // Replace with your service and template IDs
                .then(function(response) {
                    alert('Thank you for your message! I will get back to you soon.');
                    contactForm.reset();
                }, function(error) {
                    alert('Sorry, there was an error sending your message. Please try again later.');
                    console.error('EmailJS error:', error);
                });
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// Add some animation on scroll (optional)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Profile picture editing functionality
const profilePic = document.getElementById('profile-pic');
const profileImg = document.getElementById('profile-img');
const profileInput = document.getElementById('profile-input');

function updateProfileImage(src) {
    if (profileImg) {
        profileImg.src = src;
        localStorage.setItem('profile_image', src);
        alert('Profile picture updated!');
    } else {
        alert('Error: Could not find profile image element');
    }
}

if (profilePic && profileInput) {
    profilePic.addEventListener('click', () => {
        profileInput.click();
    });

    profileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                updateProfileImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    });
} else if (!profilePic) {
    console.error('Profile picture element not found!');
} else if (!profileInput) {
    console.error('Profile input element not found!');
}

// Load saved profile image on page load
window.addEventListener('load', () => {
    const savedImage = localStorage.getItem('profile_image');
    if (savedImage && profileImg) {
        profileImg.src = savedImage;
    }
});

// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.className = 'fas fa-sun';
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'light';

    if (currentTheme === 'dark') {
        // Switch to light mode
        document.documentElement.removeAttribute('data-theme');
        themeIcon.className = 'fas fa-moon';
        newTheme = 'light';
    } else {
        // Switch to dark mode
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.className = 'fas fa-sun';
        newTheme = 'dark';
    }

    localStorage.setItem('theme', newTheme);
});