/* Validimi i fushave të formës së login-it */

const loginForma = document.getElementById("login-forma");

if (loginForma) {
  loginForma.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value.trim();

    document.getElementById("gabim-email").textContent = "";
    document.getElementById("gabim-password").textContent = "";
    document.getElementById("sukses").textContent = "";

    let kaGabime = false;

    if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) {
      document.getElementById("gabim-email").textContent = "Email-i nuk është i vlefshëm.";
      kaGabime = true;
    }

    if (!/^[A-Za-z0-9.]{8,}$/.test(password)) {
      document.getElementById("gabim-password").textContent =
        "Password-i duhet të ketë të paktën 8 karaktere (shkronja, numra ose pikë).";
      kaGabime = true;
    }

    if (!kaGabime) {
      document.getElementById("sukses").textContent = "Kyçja u krye me sukses!";
      loginForma.reset();
    }
  });
}



// REGJISTRIMI 

const registerForma = document.getElementById("register-forma");

if (registerForma) {
    registerForma.addEventListener("submit", function (e) {
    e.preventDefault();

    const emri = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const phone = document.getElementById("phone").value.trim();

    document.getElementById("gabim-name").textContent = "";
    document.getElementById("gabim-reg-email").textContent = "";
    document.getElementById("gabim-reg-password").textContent = "";
    document.getElementById("gabim-confirm").textContent = "";
    document.getElementById("gabim-phone").textContent = "";
    document.getElementById("sukses").textContent = "";

    let kaGabime = false;

    if (!/^[A-Za-zÇçËë]{2,}(\s+[A-Za-zÇçËë]{2,})+$/.test(emri)) {
      document.getElementById("gabim-name").textContent = "Shkruani emrin dhe mbiemrin e plotë.";
      kaGabime = true;
    }

    if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) {
      document.getElementById("gabim-reg-email").textContent = "Email-i nuk është i vlefshëm.";
      kaGabime = true;
    }

    if (!/^[A-Za-z0-9.]{8,}$/.test(password)) {
      document.getElementById("gabim-reg-password").textContent =
        "Password-i duhet të ketë të paktën 8 karaktere (shkronja, numra ose pikë).";
      kaGabime = true;
    }

    if (confirmPassword === "" || confirmPassword !== password) {
      document.getElementById("gabim-confirm").textContent = "Password-et nuk përputhen.";
      kaGabime = true;
    }

    if (!/^\+?[0-9\s-]{8,15}$/.test(phone)) {
      document.getElementById("gabim-phone").textContent = "Numri i telefonit nuk është i vlefshëm.";
      kaGabime = true;
    }

    if (!kaGabime) {
      document.getElementById("sukses").textContent = "Regjistrimi u krye me sukses!";
      registerForma.reset();
    }
  });
}