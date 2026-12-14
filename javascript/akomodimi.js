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

const formaRezervimit = document.querySelector(".forma-rezervimit");
const emriInput = document.getElementById("emri-plote");
const telefoniInput = document.getElementById("numri-telefonit");
const checkInInput = document.getElementById("check-in");
const checkOutInput = document.getElementById("check-out");
const dhomaRadios = document.querySelectorAll('input[name="dhoma-type"]');
const dhomaZgjedhurInput = document.getElementById("dhoma-zgjedhur");
const dhomaFieldset = document.querySelector(".kalendari-seksioni .oraret-grupi");
const rezervoLinks = document.querySelectorAll(".rezervo-dhome");

const emratEDhomave = {
    "suita": "Suitë",
    "dhome-vecante": "Dhomë e veçantë",
    "dhome": "Dhomë"
};

const vleratEDhomave = ["suita", "dhome-vecante", "dhome"];
rezervoLinks.forEach((link, index) => {
    link.addEventListener("click", function () {
        const vlera = vleratEDhomave[index];
        if (vlera) {
            const radio = document.querySelector(`input[name="dhoma-type"][value="${vlera}"]`);
            if (radio) {
                radio.checked = true;
                if (dhomaZgjedhurInput) {
                    dhomaZgjedhurInput.value = emratEDhomave[vlera] || vlera;
                }
                if (gabimDhoma) gabimDhoma.textContent = "";
            }
        }
    });
});

dhomaRadios.forEach((radio) => {
    radio.addEventListener("change", function () {
        if (radio.checked) {
            if (dhomaZgjedhurInput) {
                dhomaZgjedhurInput.value = emratEDhomave[radio.value] || radio.value;
            }
            if (gabimDhoma) gabimDhoma.textContent = "";
        }
    });
});

function krijoGabimElement(pasElementit, id) {
    let el = document.getElementById(id);
    if (!el && pasElementit) {
        el = document.createElement("small");
        el.className = "gabim";
        el.id = id;
        pasElementit.insertAdjacentElement("afterend", el);
    }
    return el;
}

const gabimEmri = krijoGabimElement(emriInput, "gabim-emri");
const gabimTelefoni = krijoGabimElement(telefoniInput, "gabim-telefoni");
const gabimDatat = krijoGabimElement(checkOutInput, "gabim-datat");
const gabimDhoma = krijoGabimElement(dhomaFieldset, "gabim-dhoma");

let suksesEl = document.getElementById("sukses");
if (!suksesEl && formaRezervimit) {
    const submitBtn = formaRezervimit.querySelector('button[type="submit"]');
    suksesEl = document.createElement("p");
    suksesEl.id = "sukses";
    submitBtn.insertAdjacentElement("afterend", suksesEl);
}

if (formaRezervimit) {
    formaRezervimit.noValidate = true;
}

const rezervimetEMuajve = {};

let dataCheckIn = new Date(2026, 11, 5);
let dataCheckOut = new Date(2026, 11, 6);

function merrDitetEZena(viti, muaji) {
    const celesi = `${viti}-${muaji}`;

    if (!rezervimetEMuajve[celesi]) {
        const diteNeMuaj = new Date(viti, muaji + 1, 0).getDate();
        const ditet = [];

        while (ditet.length < 5) {
            const ditaRastesishme = Math.floor(Math.random() * diteNeMuaj) + 1;
            const eshteFillestare = viti === 2026 && muaji === 11 && (ditaRastesishme === 5 || ditaRastesishme === 6);

            if (!ditet.includes(ditaRastesishme) && !eshteFillestare) {
                ditet.push(ditaRastesishme);
            }
        }
        rezervimetEMuajve[celesi] = ditet;
    }

    return rezervimetEMuajve[celesi];
}

function formatoDaten(data) {
    const dita = String(data.getDate()).padStart(2, "0");
    const muaji = String(data.getMonth() + 1).padStart(2, "0");
    const viti = data.getFullYear();
    return `${dita}/${muaji}/${viti}`;
}

function perditesoFushatEDatave() {
    checkInInput.value = dataCheckIn ? formatoDaten(dataCheckIn) : "";
    checkOutInput.value = dataCheckOut ? formatoDaten(dataCheckOut) : "";
}

function kaDiteTeZenaNeMes(fillimi, mbarimi) {
    const ditaKontroll = new Date(fillimi);
    ditaKontroll.setDate(ditaKontroll.getDate() + 1);

    while (ditaKontroll < mbarimi) {
        const ditetEZena = merrDitetEZena(
            ditaKontroll.getFullYear(),
            ditaKontroll.getMonth()
        );

        if (ditetEZena.includes(ditaKontroll.getDate())) {
            return true;
        }
        ditaKontroll.setDate(ditaKontroll.getDate() + 1);
    }

    return false;
}

function zgjidhDaten(dita) {
    const dataKlikuar = new Date(vitiAktual, muajiIndex, dita);
    if (gabimDatat) gabimDatat.textContent = "";
    if (suksesEl) suksesEl.textContent = "";

    if (!dataCheckIn || (dataCheckIn && dataCheckOut)) {
        dataCheckIn = dataKlikuar;
        dataCheckOut = null;
    } else {
        if (dataKlikuar.getTime() === dataCheckIn.getTime()) {
            dataCheckIn = null;
            dataCheckOut = null;
        } else if (dataKlikuar < dataCheckIn) {
            dataCheckIn = dataKlikuar;
            dataCheckOut = null;
        } else {
            if (kaDiteTeZenaNeMes(dataCheckIn, dataKlikuar)) {
                if (gabimDatat) {
                    gabimDatat.textContent =
                        "Intervali i zgjedhur përmban data të zëna! Zgjidhni një datë tjetër për Check-Out.";
                }
                return;
            }
            dataCheckOut = dataKlikuar;
        }
    }

    perditesoFushatEDatave();
    ndryshoKalendarin();
}

function ndryshoTitullin() {
    titulliMuaji.textContent = muajt[muajiIndex] + " " + vitiAktual;
}

function ndryshoKalendarin() {
    const kalendari = document.querySelector(".kalendari-tabela tbody");
    kalendari.innerHTML = "";

    let ditaEPare = new Date(vitiAktual, muajiIndex, 1).getDay();
    ditaEPare = ditaEPare === 0 ? 6 : ditaEPare - 1;

    const diteNeMuaj = new Date(vitiAktual, muajiIndex + 1, 0).getDate();
    const ditetEZena = merrDitetEZena(vitiAktual, muajiIndex);

    let rreshti = document.createElement("tr");

    for (let i = 0; i < ditaEPare; i++) {
        rreshti.appendChild(document.createElement("td"));
    }

    for (let i = 1; i <= diteNeMuaj; i++) {
        const data = document.createElement("td");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = i;

        const dataAktuale = new Date(vitiAktual, muajiIndex, i);

        if (ditetEZena.includes(i)) {
            btn.classList.add("dita-zene");
            btn.disabled = true;
        } else {
            const eshteCheckIn = dataCheckIn && dataAktuale.getTime() === dataCheckIn.getTime();
            const eshteCheckOut = dataCheckOut && dataAktuale.getTime() === dataCheckOut.getTime();
            const eshteNeMes =
                dataCheckIn &&
                dataCheckOut &&
                dataAktuale > dataCheckIn &&
                dataAktuale < dataCheckOut;

            if (eshteCheckIn || eshteCheckOut || eshteNeMes) {
                btn.classList.add("dita-zgjedhur");
            }

            btn.addEventListener("click", function () {
                zgjidhDaten(i);
            });
        }

        data.appendChild(btn);
        rreshti.appendChild(data);

        if (rreshti.children.length === 7) {
            kalendari.appendChild(rreshti);
            rreshti = document.createElement("tr");
        }
    }

    if (rreshti.children.length > 0) {
        kalendari.appendChild(rreshti);
    }
}

muajiPara.addEventListener("click", function () {
    if (muajiIndex === muajt.length - 1) {
        muajiIndex = 0;
        vitiAktual++;
    } else {
        muajiIndex++;
    }

    ndryshoTitullin();
    ndryshoKalendarin();
});

muajiPrapa.addEventListener("click", function () {
    if (muajiIndex === 0) {
        muajiIndex = muajt.length - 1;
        vitiAktual--;
    } else {
        muajiIndex--;
    }

    ndryshoTitullin();
    ndryshoKalendarin();
});

if (formaRezervimit) {
    formaRezervimit.addEventListener("submit", function (e) {
        e.preventDefault();

        const emri = emriInput.value.trim();
        const telefoni = telefoniInput.value.trim();
        const dhomaZgjedhur = document.querySelector('input[name="dhoma-type"]:checked');

        if (gabimEmri) gabimEmri.textContent = "";
        if (gabimTelefoni) gabimTelefoni.textContent = "";
        if (gabimDatat) gabimDatat.textContent = "";
        if (gabimDhoma) gabimDhoma.textContent = "";
        if (suksesEl) suksesEl.textContent = "";

        let kaGabime = false;

        if (!/^[A-Za-zÇçËë]{2,}(\s+[A-Za-zÇçËë]{2,})+$/.test(emri)) {
            if (gabimEmri) {
                gabimEmri.textContent = "Shkruani emrin dhe mbiemrin e plotë (vetëm shkronja).";
            }
            kaGabime = true;
        }

        if (!/^\+?[0-9\s-]{8,15}$/.test(telefoni)) {
            if (gabimTelefoni) {
                gabimTelefoni.textContent = "Numri i telefonit nuk është i vlefshëm (p.sh. +383 44 123 456).";
            }
            kaGabime = true;
        }

        if (!dataCheckIn || !dataCheckOut || dataCheckOut <= dataCheckIn) {
            if (gabimDatat) {
                gabimDatat.textContent = "Zgjidhni datën e Check-In dhe Check-Out në kalendar.";
            }
            kaGabime = true;
        } else if (kaDiteTeZenaNeMes(dataCheckIn, dataCheckOut)) {
            if (gabimDatat) {
                gabimDatat.textContent = "Intervali i zgjedhur përmban data të zëna.";
            }
            kaGabime = true;
        }

        if (!dhomaZgjedhur) {
            if (gabimDhoma) {
                gabimDhoma.textContent = "Ju lutem zgjidhni njërin nga llojet e dhomave.";
            }
            kaGabime = true;
        }

        if (!kaGabime) {
            const ditaRezervuar = new Date(dataCheckIn);
            while (ditaRezervuar <= dataCheckOut) {
                const ditetEZena = merrDitetEZena(
                    ditaRezervuar.getFullYear(),
                    ditaRezervuar.getMonth()
                );
                const ditaNum = ditaRezervuar.getDate();

                if (!ditetEZena.includes(ditaNum)) {
                    ditetEZena.push(ditaNum);
                }
                ditaRezervuar.setDate(ditaRezervuar.getDate() + 1);
            }

            const emriDhomes = emratEDhomave[dhomaZgjedhur.value] || dhomaZgjedhur.value;
            if (suksesEl) {
                suksesEl.textContent = `Rezervimi për ${emriDhomes} (${formatoDaten(dataCheckIn)} – ${formatoDaten(dataCheckOut)}) u krye me sukses!`;
            }

            dataCheckIn = null;
            dataCheckOut = null;
            formaRezervimit.reset();
            if (dhomaZgjedhurInput) {
                dhomaZgjedhurInput.value = "";
            }
            dhomaRadios.forEach((radio) => {
                radio.checked = false;
            });
            perditesoFushatEDatave();
            ndryshoKalendarin();
        }
    });
}

ndryshoTitullin();
ndryshoKalendarin();
perditesoFushatEDatave();