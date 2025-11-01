// Carousel functionality
const carouselLines = [
    'vestibulum mollis, tortor ac congue commodo',
    'quis vulputate dolor augue ut mauris',
    'nisi neque bibendum elit, quis vulputate'
];

let currentIndex = 0;
const carouselText = document.getElementById('carousel-text');

function showNextLine() {
    carouselText.textContent = carouselLines[currentIndex];
    currentIndex = (currentIndex + 1) % carouselLines.length;
}

// Start carousel
showNextLine();
setInterval(showNextLine, 2000);

// MD Menu functionality
const menuToggle = document.querySelector('.md-menu-toggle');
const mdMenu = document.querySelector('.md-menu');
const mdNavLabel = document.querySelector('.md-nav-label');
const mdOptions = document.querySelector('.md-options');

if (menuToggle && mdMenu) {
    menuToggle.addEventListener('click', () => {
        mdMenu.classList.toggle('show');
        mdOptions.classList.remove('show');
    });
}

if (mdNavLabel) {
    mdNavLabel.addEventListener('click', () => {
        mdOptions.classList.toggle('show');
    });
}
