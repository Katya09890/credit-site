
function startGame(gameType) {
    // Скрываем меню игр
    document.querySelector('.quick-games-section').style.display = 'none';
    document.querySelector('.games-details-section').style.display = 'none';
    
    // Показываем выбранную игру
    const gameElement = document.getElementById(`${gameType}-game`);
    if (gameElement) {
        gameElement.style.display = 'block';
    }
    
    currentGame = gameType;
    
    // Инициализируем выбранную игру
switch(gameType) {
    case 'quiz':
        if (typeof initQuiz === 'function') initQuiz();
        break;
    case 'terms':
        if (typeof initTermsGame === 'function') initTermsGame();
        break;
    case 'simulator':
        if (typeof initSimulator === 'function') initSimulator();
        break;
    case 'planner':
        if (typeof initPlanner === 'function') initPlanner();
        break;
    case 'crossword':
        if (typeof initCrossword === 'function') initCrossword();
        break;
    }
}

function backToGames() {
    // Скрываем все игры
    const gameContainers = document.querySelectorAll('.game-container');
    gameContainers.forEach(container => {
        container.style.display = 'none';
    });
    
    // Показываем меню игр
    const quickSection = document.querySelector('.quick-games-section');
    const detailsSection = document.querySelector('.games-details-section');
    if (quickSection) quickSection.style.display = 'block';
    if (detailsSection) detailsSection.style.display = 'block';
    
    currentGame = null;
}

// Функции перезапуска
function restartQuiz() {
    if (typeof initQuiz === 'function') initQuiz();
}
function restartTermsGame() {
    if (typeof initTermsGame === 'function') initTermsGame();
}
function restartSimulator() {
    if (typeof initSimulator === 'function') initSimulator();
}
function restartPlanner() {
    if (typeof initPlanner === 'function') initPlanner();
}

// Мобильное меню
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuBtn.classList.toggle('active');
            
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Закрытие при клике на ссылку
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuBtn.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Скрываем игровые контейнеры
    const gameContainers = document.querySelectorAll('.game-container');
    gameContainers.forEach(container => {
        container.style.display = 'none';
    });
    
    initMobileMenu();
});
