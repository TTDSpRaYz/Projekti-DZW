// FOTOT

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


// VLERESIMET

const vleresimet = document.querySelectorAll(".vleresimi");
const butonPrev = document.querySelector(".vleresimet-controls .prev");
const butonNext = document.querySelector(".vleresimet-controls .next");

if (vleresimet.length > 0 && butonPrev && butonNext) {
    let vleresimiIndex = 0;

    function shfaqVleresimin(index) {
        // Largo klasen aktive nga te gjitha vleresimet
        vleresimet.forEach((vleresim) => { vleresim.classList.remove("active"); })

        // Vendos klasen aktive te index
        vleresimet[index].classList.add("active");
    }

    // Shfaq vleresimin e ardhshem
    function nextVleresim() {
        vleresimiIndex++;
        if (vleresimiIndex >= vleresimet.length) {
            vleresimiIndex = 0;
        }
        shfaqVleresimin(vleresimiIndex);
    }

    // Shfaq vleresimin e kaluar
    function prevVleresim() {
        vleresimiIndex--;
        if (vleresimiIndex < 0) {
            vleresimiIndex = vleresimet.length - 1;
        }
        shfaqVleresimin(vleresimiIndex);
    }

    let vleresimiTimer = setInterval(nextVleresim, 5000);

    // Reseto timer-in per vleresim
    function resetVleresimiTimer() {
        clearInterval(vleresimiTimer);
        vleresimiTimer = setInterval(nextVleresim, 5000);
    }

    // Butoni per shfaqjen e vleresimit te ardhshem
    butonNext.addEventListener("click", function () {
        nextVleresim();
        resetVleresimiTimer();
    });

    // Butoni per shfaqjen e vleresimit te kaluar
    butonPrev.addEventListener("click", function () {
        prevVleresim();
        resetVleresimiTimer();
    });
}