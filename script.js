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

// Button click event handler
const contactBtn = document.getElementById('contactBtn');
const buttonMessage = document.getElementById('buttonMessage');

contactBtn.addEventListener('click', function() {
    // Change button text temporarily
    const originalText = contactBtn.textContent;
    contactBtn.textContent = 'Opening...';
    contactBtn.disabled = true;
    
    // Show message
    buttonMessage.textContent = 'Thank you for your interest! Please check the contact section below.';
    buttonMessage.style.opacity = '1';
    
    // Scroll to contact section
    setTimeout(() => {
        document.getElementById('contact').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 300);
    
    // Reset button after 2 seconds
    setTimeout(() => {
        contactBtn.textContent = originalText;
        contactBtn.disabled = false;
    }, 2000);
    
    // Fade out message after 3 seconds
    setTimeout(() => {
        buttonMessage.style.transition = 'opacity 1s ease';
        buttonMessage.style.opacity = '0';
        setTimeout(() => {
            buttonMessage.textContent = '';
        }, 1000);
    }, 3000);
});

// Project details function
function showProjectDetails(projectId) {
    const projectNames = {
        'project1': 'E-Commerce Platform',
        'project2': 'Task Management System',
        'project3': 'Data Analytics Dashboard'
    };
    
    const projectDetails = {
        'project1': {
            name: 'E-Commerce Platform',
            description: 'A comprehensive e-commerce solution with features including user authentication, product catalog, shopping cart, order management, and secure payment processing. The platform supports multiple payment gateways and includes an admin dashboard for managing products and orders.',
            technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe API'],
            features: ['User Authentication', 'Product Management', 'Shopping Cart', 'Payment Integration', 'Order Tracking']
        },
        'project2': {
            name: 'Task Management System',
            description: 'A collaborative project management tool that enables teams to organize tasks, track progress, and collaborate in real-time. Features include drag-and-drop task organization, team member assignment, progress tracking, and notification system.',
            technologies: ['JavaScript', 'Express', 'PostgreSQL', 'Socket.io', 'React'],
            features: ['Real-time Updates', 'Drag & Drop', 'Team Collaboration', 'Progress Tracking', 'Notifications']
        },
        'project3': {
            name: 'Data Analytics Dashboard',
            description: 'An interactive data visualization platform that processes and analyzes large datasets to provide actionable insights. The dashboard includes various chart types, data filtering capabilities, export functionality, and responsive design for all devices.',
            technologies: ['Python', 'D3.js', 'Flask', 'Pandas', 'Chart.js'],
            features: ['Data Visualization', 'Interactive Charts', 'Data Filtering', 'Export Functionality', 'Responsive Design']
        }
    };
    
    const project = projectDetails[projectId];
    if (project) {
        alert(`${project.name}\n\n${project.description}\n\nTechnologies: ${project.technologies.join(', ')}\n\nKey Features:\n${project.features.map(f => '• ' + f).join('\n')}`);
    }
}

// Add scroll animation for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Initialize - show hero section immediately
document.querySelector('.hero').style.opacity = '1';
document.querySelector('.hero').style.transform = 'translateY(0)';

// Dark Mode Toggle Functionality
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
}

// Toggle dark mode
darkModeToggle.addEventListener('click', function() {
    body.classList.toggle('dark-mode');
    
    // Save theme preference
    const theme = body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    
    // Add a smooth transition effect
    body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
});

