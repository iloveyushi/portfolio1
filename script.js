document.addEventListener('DOMContentLoaded', () => {
    const appCards = document.querySelectorAll('.app-card');
    appCards.forEach(card => {
        card.addEventListener('click', () => {
            const appName = card.querySelector('h3').textContent;
            alert(`点击了 ${appName} 应用卡片`);
        });
    });
});