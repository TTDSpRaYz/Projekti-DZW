const track = document.querySelector(".slider-track");
const originalSlides = document.querySelectorAll(".slide");

if (track && originalSlides.length > 0) {
    originalSlides.forEach((slide) => {
        const clone = slide.cloneNode(true);
        track.appendChild(clone);
    });

    const allSlides = document.querySelectorAll(".slide");
    let currentIndex = 0;

    function slideNext() {
        currentIndex++;

        const offset = allSlides[currentIndex].offsetLeft - allSlides[0].offsetLeft;
        track.style.transition = "transform 0.8s ease-in-out";
        track.style.transform = `translateX(-${offset}px)`;

        if (currentIndex === originalSlides.length) {
            setTimeout(() => {
                track.style.transition = "none";
                currentIndex = 0;
                track.style.transform = "translateX(0px)";
            }, 850);
        }
    }

    setInterval(slideNext, 3500);
}