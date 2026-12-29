/* =====================================================
   PSYKOLOG SOFIE LUND: JAVASCRIPT
   Mobilmenuen er den samme, som du skrev til Klinik Smil.
   ===================================================== */

document.documentElement.classList.add("js");

const menuKnap = document.querySelector(".menu-knap");
const menu = document.querySelector("#hovedmenu");

menuKnap.addEventListener("click", function () {
  const erAaben = menu.classList.toggle("aaben");
  menuKnap.setAttribute("aria-expanded", erAaben);
});

/* ---------- KONTAKTMÅDE: vis kun det felt, klienten har valgt ---------- */

// Find de to radioknapper, de to kasser og de to inputfelter (dine id'er fra HTML'en)
const valgEmail = document.querySelector("#valg-email");
const valgTel = document.querySelector("#valg-tel");
const feltMail = document.querySelector("#felt-mail");
const feltTelefon = document.querySelector("#felt-telefon");
const inputEmail = document.querySelector("#email");
const inputTelefon = document.querySelector("#telefon");

// Når siden indlæses: skjul begge felter.
// .hidden = true svarer til at skrive hidden i HTML'en, men kun hvis JS kører.
// Kun index.html har formularen. På privatliv.html er feltMail null (ingenting),
// og så skal vi springe over, ellers går resten af scriptet i stå.
if (feltMail) {
  feltMail.hidden = true;
  feltTelefon.hidden = true;
}

// Denne funktion kører, hver gang klienten vælger E-mail eller Telefon
function visKontaktfelt() {
  if (valgEmail.checked) {
  feltMail.hidden = false;
  inputEmail.required = true;
  feltTelefon.hidden = true;
  inputTelefon.required = false;
} else 
 {
  if (valgTel.checked) {
  feltMail.hidden = true;
  inputEmail.required = false;
  feltTelefon.hidden = false;
  inputTelefon.required = true;
}
}
}
// "change" = når en radioknap bliver valgt (med mus, finger eller tastatur)
if (valgEmail) {
  valgEmail.addEventListener("change", visKontaktfelt);
  valgTel.addEventListener("change", visKontaktfelt);
}


// One-page: når man klikker på et menupunkt på mobil, skal menuen lukke igen,
// ellers dækker den for sektionen, man lige har hoppet ned til.
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("aaben");
    menuKnap.setAttribute("aria-expanded", false);
  });
});
/* ---------- ØVEFORMULAR: vis takkesiden uden at sende noget ---------- */
const booking = document.querySelector(".booking");   // formularens klasse, med punktum foran

if (booking) {
  booking.addEventListener("submit", function () {
    window.location.href = "tak.html";                // filen med takkesiden
  });
}
/* ---------- TEKSTEN TONER FREM ---------- */
const dele = document.querySelectorAll(".hero ~ section > *");   // hver del af afsnittene efter velkomsten

const vagt = new IntersectionObserver(function (maalinger) {
  maalinger.forEach(function (maaling) {
    if (!maaling.isIntersecting) return;                        // ikke på skærmen endnu
    maaling.target.classList.replace("venter", "vises");
    vagt.unobserve(maaling.target);                             // kun første gang
  });
}, { rootMargin: "0px 0px -10% 0px" });

dele.forEach(function (del) {
  del.classList.add("venter");
  vagt.observe(del);
});
