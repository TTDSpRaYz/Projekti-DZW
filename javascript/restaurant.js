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