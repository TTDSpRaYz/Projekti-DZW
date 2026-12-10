// Merr te gjitha kartat per ndihma dhe butonat
const kartat = document.querySelectorAll(".ndihma-dhoma");
const butonPrev = document.querySelector(".prev-ndihma");
const butonNext = document.querySelector(".next-ndihma")

// Butonat per ndihma
// Kontrollo nese nuk ka karta dhe qe butonat jane bo load
if (kartat.length > 0 && butonPrev && butonNext) {
    let kartaIndex = 0;

    // Shfaq karten e caktuar
    function shfaqKarten(index) {
        kartat.forEach((karte) => { karte.classList.remove("active"); });
        kartat[index].classList.add("active");
    }

    // Shfaqe karten e ardhshme
    function nextKarta() {
        kartaIndex++;
        if (kartaIndex >= kartat.length) {
            kartaIndex = 0;
        }
        shfaqKarten(kartaIndex);
    }

    // Shfaq karten e kaluar
    function prevKarta() {
        kartaIndex--;
        if (kartaIndex < 0) {
            kartaIndex = kartat.length - 1;
        }
        shfaqKarten(kartaIndex);
    }

    // Funksionalizimi i butonave per shfaqjen e kartave
    butonPrev.addEventListener("click", function () { prevKarta(); });
    butonNext.addEventListener("click", function () { nextKarta(); });
}

// PJESA E REZERVIMIT
