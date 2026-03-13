document.addEventListener('DOMContentLoaded', function() {
    initScrollSpy();
    initReadingProgress();
});

// Отслеживание прокрутки
function initScrollSpy() {
    const sections = document.querySelectorAll('.theory-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
}

// Прогресс чтения
function initReadingProgress() {
    const content = document.querySelector('.theory-content');
    const progressFill = document.getElementById('reading-progress');
    
    if (!content || !progressFill) return;
    
    function updateProgress() {
        const contentHeight = content.scrollHeight - window.innerHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / contentHeight) * 100;
        progressFill.style.width = Math.min(progress, 100) + '%';
    }
    
    window.addEventListener('scroll', updateProgress);
    updateProgress();
}

// Плавная прокрутка для навигации
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});