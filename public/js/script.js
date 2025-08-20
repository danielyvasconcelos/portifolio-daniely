document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    if (!track) return;
    
    const projects = document.querySelectorAll('.project-card');
    
    projects.forEach(project => {
      const clone = project.cloneNode(true);
      track.appendChild(clone);
    });

    const projectWidth = projects[0].offsetWidth;
    const gap = 30;
    const carouselStep = projectWidth + gap;

    let currentIndex = 0;

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * carouselStep}px)`;
    }

    setInterval(() => {
        currentIndex = (currentIndex + 1) % projects.length;
        updateCarousel();
    }, 5000);
});