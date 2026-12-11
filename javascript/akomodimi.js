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
const muajt = [
    "Janar", 
    "Shkurt", 
    "Mars", 
    "Prill", 
    "Maj", 
    "Qershor", 
    "Korrik", 
    "Gusht", 
    "Shtator",
    "Tetor", 
    "Nëntor", 
    "Dhjetor"
];

let muajiIndex = 11;
let vitiAktual = 2026;

const muajiPara = document.querySelector('button[aria-label="Muaji i ardhshëm"]');
const muajiPrapa = document.querySelector('button[aria-label="Muaji i mëparshëm"]');
const titulliMuaji = document.querySelector(".muaji-kalendarit h3");

function ndryshoTitullin() {
    titulliMuaji.textContent = muajt[muajiIndex] + " " + vitiAktual;
}

function ndryshoKalendarin() {
    const kalendari = document.querySelector(".kalendari-tabela tbody");
    kalendari.innerHTML = "";

    let ditaEPare = new Date(vitiAktual, muajiIndex, 0).getDay();
    ditaEPare = (ditaEPare === 0) ? 6 : ditaEPare - 1;

    const diteNeMuaj = new Date(vitiAktual, muajiIndex + 1, 0).getDate();

    let rreshti = document.createElement("tr");

    for (let i = 0; i < ditaEPare; i++) {
        rreshti.appendChild(document.createElement("td"));
    }

    for (let i = 1; i <= diteNeMuaj; i++) {
        const data = document.createElement("td");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = i;
        data.appendChild(btn);
        rreshti.appendChild(data);
        if (rreshti.children.length === 7) {
            kalendari.appendChild(rreshti);
            rreshti = document.createElement("tr");
        }

        if (rreshti.children.length > 0) {
            kalendari.appendChild(rreshti);
        }
    }
}

muajiPara.addEventListener("click", function() {
    if (muajiIndex === muajt.length - 1) {
        muajiIndex = 0;
        vitiAktual++;
    } else {
        muajiIndex++;
    }

    ndryshoTitullin();
    ndryshoKalendarin()
});

muajiPrapa.addEventListener("click", function() {
    if (muajiIndex === 0) {
        muajiIndex = muajt.length - 1;
        vitiAktual--;
    } else {
        muajiIndex--;
    }

    ndryshoTitullin();
    ndryshoKalendarin()
});

ndryshoKalendarin();