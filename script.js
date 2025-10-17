// script.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Thibitisha kuwa fields zimejazwa
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !message) {
      alert("Tafadhali jaza sehemu zote kabla ya kutuma.");
      return;
    }

    // Onyesha ujumbe wa mafanikio
    alert(`Asante ${name}! Ujumbe wako umetumwa kwa mafanikio.\nTutawasiliana kupitia ${email}.`);

    // Weka form tupu tena
    form.reset();
  });
});
