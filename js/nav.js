// Handle smooth scrolling and active section highlighting
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section.section');
    const navLinks = document.querySelectorAll('.main-nav a');
    
    // Update active section based on scroll position
    function updateActiveSection() {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight/3)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === currentSection) {
                link.classList.add('active');
            }
        });
    }
    
    // Add smooth scroll behavior to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Listen for scroll events
    window.addEventListener('scroll', updateActiveSection);
    updateActiveSection(); // Initial check
});