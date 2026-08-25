document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const clickCountSpan = document.getElementById('click-count');
    const linkCards = document.querySelectorAll('.link-card');

    // 1. Управління темами (Темна / Світла)
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        let currentTheme = document.documentElement.getAttribute('data-theme');
        
        if (currentTheme === 'light') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
    });

    // 2. Лічильник кліків по посиланнях з збереженням у localStorage
    let totalClicks = parseInt(localStorage.getItem('totalClicks')) || 0;
    clickCountSpan.textContent = totalClicks;

    linkCards.forEach(card => {
        card.addEventListener('click', () => {
            totalClicks++;
            localStorage.setItem('totalClicks', totalClicks);
            clickCountSpan.textContent = totalClicks;
        });
    });
});