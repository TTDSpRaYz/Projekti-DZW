document.addEventListener("DOMContentLoaded", function () {
    
    const kartat = document.querySelectorAll(".seksioni-menuve .karta-menu");
    const butonat = document.querySelectorAll(".seksioni-menuve .butonat-navigimit button");

    const btnMbrapa = butonat[0];
    const btnPara = butonat[1];

    let indeksiFillestar = 0;
    const kartaPerFaqe = 3;

    function shfaqKartat() {
        for (let i = 0; i < kartat.length; i++) {
            if (i >= indeksiFillestar && i < indeksiFillestar + kartaPerFaqe) {
                kartat[i].style.display = "block";
            } else {
                kartat[i].style.display = "none";
            }
        }

        btnMbrapa.disabled = indeksiFillestar === 0;
        btnPara.disabled = indeksiFillestar + kartaPerFaqe >= kartat.length;
    }

    btnPara.addEventListener("click", function () {
        if (indeksiFillestar + kartaPerFaqe < kartat.length) {
            indeksiFillestar = indeksiFillestar + kartaPerFaqe;
            shfaqKartat();
        }
    });

   
    btnMbrapa.addEventListener("click", function () {
        if (indeksiFillestar - kartaPerFaqe >= 0) {
            indeksiFillestar = indeksiFillestar - kartaPerFaqe;
            shfaqKartat();
        }
    });

  
    shfaqKartat();
});

//pjesa rezervimit

document.addEventListener("DOMContentLoaded", function (ngjarja) {
    const shigjetaPara = document.querySelector('.muaji-kalendarit button[aria-label="Muaji i mëparshëm"]');
    const shigjetaPas = document.querySelector('.muaji-kalendarit button[aria-label="Muaji i ardhshëm"]');
    const titulliMuajit = document.querySelector(".muaji-kalendarit h3");

    const qelizatTd = document.querySelectorAll(".kalendari-tabela tbody td");
    const butonatOre = document.querySelectorAll(".oraret-grupi button");
    const inputData = document.getElementById("data-zgjedhur");
    const inputOra = document.getElementById("ora-zgjedhur");
    const forma = document.querySelector(".forma-rezervimit");

    const muajt = [
        "Janar", "Shkurt", "Mars", "Prill", "Maj", "Qershor",
        "Korrik", "Gusht", "Shtator", "Tetor", "Nëntor", "Dhjetor"
    ];

    let muajiAktual = 11;
    let vitiAktual = 2026;

    const minViti = 2026;
    const minMuaji = 11;
    const maxViti = 2027;
    const maxMuaji = 5;  

    const perditesoButonatMuajit = () => {
        const eshteMinimumi = (vitiAktual === minViti && muajiAktual === minMuaji);
        const eshteMaksimumi = (vitiAktual === maxViti && muajiAktual === maxMuaji);

        shigjetaPara.disabled = eshteMinimumi;
        shigjetaPara.style.opacity = eshteMinimumi ? "0.4" : "1";

        shigjetaPas.disabled = eshteMaksimumi;
        shigjetaPas.style.opacity = eshteMaksimumi ? "0.4" : "1";
    };

    const perditesoKalendarin = () => {
        titulliMuajit.textContent = muajt[muajiAktual] + " " + vitiAktual;

        const diteNeMuaj = new Date(vitiAktual, muajiAktual + 1, 0).getDate();
        const ditaJaves1 = new Date(vitiAktual, muajiAktual, 1).getDay();
        const offset = ditaJaves1 === 0 ? 6 : ditaJaves1 - 1;

        let dita = 1;

        for (let i = 0; i < qelizatTd.length; i++) {
            const butoni = qelizatTd[i].querySelector("button");

            if (i >= offset && dita <= diteNeMuaj) {
                if (butoni) {
                    butoni.textContent = dita;
                    butoni.classList.remove("dita-zgjedhur");
                    butoni.disabled = false;
                    butoni.style.visibility = "visible";
                } else {
                    qelizatTd[i].textContent = dita;
                    qelizatTd[i].style.visibility = "visible";
                }
                dita++;
            } else {
                if (butoni) {
                    butoni.textContent = "";
                    butoni.classList.remove("dita-zgjedhur");
                    butoni.disabled = true;
                    butoni.style.visibility = "hidden";
                } else {
                    qelizatTd[i].textContent = "";
                    qelizatTd[i].style.visibility = "hidden";
                }
            }
        }

        perditesoButonatMuajit();
    };

    shigjetaPara.addEventListener("click", function () {
        if (vitiAktual === minViti && muajiAktual === minMuaji) {
            return;
        }

        muajiAktual--;
        if (muajiAktual < 0) {
            muajiAktual = 11;
            vitiAktual--;
        }
        perditesoKalendarin();
    });

    shigjetaPas.addEventListener("click", function () {
        if (vitiAktual === maxViti && muajiAktual === maxMuaji) {
            return;
        }

        muajiAktual++;
        if (muajiAktual > 11) {
            muajiAktual = 0;
            vitiAktual++;
        }
        perditesoKalendarin();
    });

    const butonatDite = document.querySelectorAll(".kalendari-tabela tbody td button");
    for (let i = 0; i < butonatDite.length; i++) {
        butonatDite[i].addEventListener("click", function () {
            if (this.textContent.trim() === "") {
                return;
            }

            for (let j = 0; j < butonatDite.length; j++) {
                butonatDite[j].classList.remove("dita-zgjedhur");
            }
            this.classList.add("dita-zgjedhur");

            let ditaZgjedhur = this.textContent.trim();
            if (ditaZgjedhur.length === 1) {
                ditaZgjedhur = "0" + ditaZgjedhur;
            }

            let muajiNumer = muajiAktual + 1;
            if (muajiNumer < 10) {
                muajiNumer = "0" + muajiNumer;
            }

            inputData.value = ditaZgjedhur + "/" + muajiNumer + "/" + vitiAktual;
        });
    }

    for (let i = 0; i < butonatOre.length; i++) {
        butonatOre[i].addEventListener("click", function () {
            for (let j = 0; j < butonatOre.length; j++) {
                butonatOre[j].classList.remove("ora-zgjedhur");
            }
            this.classList.add("ora-zgjedhur");
            inputOra.value = this.textContent.trim();
        });
    }
    //validimi i fushave të formës së rezervimit

if (forma) {
        forma.addEventListener("submit", function (e) {
            e.preventDefault();

            const emri = document.getElementById("emri-plote").value.trim();
            const telefoni = document.getElementById("numri-telefonit").value.trim().replace(/\s+/g, "");

            document.getElementById("gabim-emri").textContent = "";
            document.getElementById("gabim-telefoni").textContent = "";
            document.getElementById("sukses").textContent = "";

            let kaGabime = false;

            if (!/^[A-Za-zËëÇç ]{3,}$/.test(emri)) {
                document.getElementById("gabim-emri").textContent = "Emri duhet të ketë të paktën 3 shkronja.";
                kaGabime = true;
            }

            if (!/^(\+383|0)4[3-9]\d{6}$/.test(telefoni)) {
                document.getElementById("gabim-telefoni").textContent =
                    "Numri i telefonit nuk është i vlefshëm (p.sh. 044123456 ose +38344123456).";
                kaGabime = true;
            }

            if (!kaGabime) {
                document.getElementById("sukses").textContent = "Rezervimi u krye me sukses!";
                forma.reset();
            }
        });
    }
    perditesoKalendarin();
});
