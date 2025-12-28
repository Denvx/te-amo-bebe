const sections = document.querySelectorAll('section');
const timelineItems = document.querySelectorAll('.timeline-item');

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

timelineItems.forEach(item => {
    observer.observe(item);
});

const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');

document.querySelectorAll('.image-container, .gallery-item, .polaroid').forEach(container => {
    container.addEventListener('click', function () {

        let img = this.querySelector('img');
        let src = this.getAttribute('data-src');

        if (!src && img) {
            src = img.src;
        }

        if (!src) return; // evita erro total

        modal.style.display = 'flex';
        modalImg.src = src;
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

document.querySelectorAll('.letter').forEach(letter => {
    letter.addEventListener('click', function () {
        this.classList.toggle('open');
    });
});

document.querySelectorAll('.expandable-card').forEach(card => {
    card.addEventListener('click', function () {
        this.classList.toggle('open');
    });
});

const musicToggle = document.getElementById('musicToggle');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    isPlaying = !isPlaying;
    musicToggle.textContent = isPlaying ? '⏸' : '▶';
});

const startDate = new Date('2024-02-27T12:00:00');

function updateCounter() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
}

updateCounter();
setInterval(updateCounter, 60000);

document.documentElement.style.scrollBehavior = 'smooth';

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    document.querySelectorAll('.image-container img').forEach((img, index) => {
        const speed = 0.5;
        img.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
    });
});

