/* =====================================================
   PSYKOLOG SOFIE LUND: JAVASCRIPT
   ===================================================== */

/* ---------- MENU ---------- */
const linje = document.querySelector(".linje");
const menuKnap = document.querySelector(".menu-knap");
const menu = document.querySelector("#hovedmenu");

function saetMenu(aaben) {
  linje.classList.toggle("aaben", aaben);
  menuKnap.setAttribute("aria-expanded", aaben);
  menuKnap.setAttribute("aria-label", aaben ? "Luk menu" : "Åbn menu");
  document.documentElement.style.overflow = aaben ? "hidden" : "";   // siden bagved må ikke rulle
}
const erAaben = () => linje.classList.contains("aaben");

menuKnap.addEventListener("click", () => saetMenu(!erAaben()));

// Luk menuen, når man vælger et punkt eller trykker på Kontakt
linje.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => saetMenu(false)));

// Escape lukker. Tab bliver inde i menulinjen, så længe menuen er åben
document.addEventListener("keydown", (e) => {
  if (!erAaben()) return;
  if (e.key === "Escape") { saetMenu(false); menuKnap.focus(); }
  if (e.key === "Tab") {
    const punkter = [...linje.querySelectorAll("a, button")];
    const foerste = punkter[0], sidste = punkter.at(-1);
    if (e.shiftKey && document.activeElement === foerste) { e.preventDefault(); sidste.focus(); }
    else if (!e.shiftKey && document.activeElement === sidste) { e.preventDefault(); foerste.focus(); }
  }
});
// Bliver vinduet bredt nok til den vandrette menu, lukkes mobilmenuen
matchMedia("(min-width: 1000px)").addEventListener("change", () => saetMenu(false));

/* ---------- FORMULAR (findes kun på forsiden) ---------- */
const booking = document.querySelector(".booking");
if (booking) {
  const valgEmail = document.querySelector("#valg-email");
  const valgTel = document.querySelector("#valg-tel");
  const status = booking.querySelector("[role=status]");

  // Vis kun det felt, klienten har valgt
  function visKontaktfelt() {
    document.querySelector("#felt-mail").hidden = !valgEmail.checked;
    document.querySelector("#felt-telefon").hidden = !valgTel.checked;
    document.querySelector("#email").required = valgEmail.checked;
    document.querySelector("#telefon").required = valgTel.checked;
  }
  visKontaktfelt();
  valgEmail.addEventListener("change", visKontaktfelt);
  valgTel.addEventListener("change", visKontaktfelt);

  // Øveside: sig ærligt, at intet bliver sendt
  booking.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "Det her er en øveside, så din besked er ikke sendt eller gemt.";
  });
}

/* ---------- LYSET: de skrå felter glider, når man ruller ---------- */
const lysFelter = document.querySelectorAll(".lys");
if (lysFelter.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let venter = false;
  function flytLys() {
    venter = false;
    lysFelter.forEach((felt) => {
      const r = felt.getBoundingClientRect();
      const vej = (innerHeight - r.top) / (innerHeight + r.height);      // 0 = på vej ind, 1 = ude igen
      felt.style.setProperty("--flyt", Math.max(0, Math.min(1, vej)) * 46 - 24 + "%");
    });
  }
  addEventListener("scroll", () => { if (!venter) { venter = true; requestAnimationFrame(flytLys); } }, { passive: true });
  addEventListener("resize", flytLys);
  flytLys();
}
