const butonatRezervo = document.querySelectorAll(".rezervo-tani");
const selectTrajtimi = document.getElementById("trajtimi-zgjedhur");
const seksioniRezervimit = document.getElementById("rezervimi");

butonatRezervo.forEach(function (buton) {
  buton.addEventListener("click", function (e) {
    e.preventDefault();

    const vleraTrajtimit = buton.getAttribute("data-trajtim");
    if (selectTrajtimi && vleraTrajtimit) {
      selectTrajtimi.value = vleraTrajtimit;
    }

    if (seksioniRezervimit) {
      seksioniRezervimit.scrollIntoView({ behavior: "smooth" });
    }
  });
});

const spaForma = document.querySelector(".forma-rezervimit.spa");

if (spaForma) {
  spaForma.addEventListener("submit", function (e) {
    e.preventDefault();

    const emri = document.getElementById("emri-plote").value.trim();
    const telefoni = document.getElementById("numri-telefonit").value.trim();
    const data = document.getElementById("data-zgjedhur").value.trim();
    const ora = document.getElementById("ora-zgjedhur").value.trim();
    const trajtimiSelect = document.getElementById("trajtimi-zgjedhur");
    const trajtimi = trajtimiSelect.options[trajtimiSelect.selectedIndex].text;

    document.getElementById("gabim-emri").textContent = "";
    document.getElementById("gabim-telefoni").textContent = "";
    document.getElementById("gabim-data").textContent = "";
    document.getElementById("gabim-ora").textContent = "";
    document.getElementById("sukses").textContent = "";

    let kaGabime = false;

    if (!/^[A-Za-zËëÇç]+(?:\s+[A-Za-zËëÇç]+)+$/.test(emri)) {
      document.getElementById("gabim-emri").textContent =
        "Shkruani emrin dhe mbiemrin e plotë (vetëm shkronja).";
      kaGabime = true;
    }

    if (!/^\+?[0-9\s]{8,15}$/.test(telefoni) || telefoni.replace(/\D/g, "").length < 8) {
      document.getElementById("gabim-telefoni").textContent =
        "Numri i telefonit nuk është i vlefshëm (p.sh. +383 44 123 456).";
      kaGabime = true;
    }

    if (!/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/.test(data)) {
      document.getElementById("gabim-data").textContent =
        "Shkruani datën në formatin DD/MM/VVVV (p.sh. 05/12/2026).";
      kaGabime = true;
    }

    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(ora)) {
      document.getElementById("gabim-ora").textContent =
        "Shkruani orën në formatin HH:MM (p.sh. 19:30).";
      kaGabime = true;
    }

    if (!kaGabime) {
     document.getElementById("sukses").textContent = "Rezervimi u krye me sukses!";
     spaForma.reset();
    }
  });
}