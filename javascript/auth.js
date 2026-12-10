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
