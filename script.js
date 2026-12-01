const langToggle = document.getElementById("langToggle");
let currentLang = "en";
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.body.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
    el.innerHTML = el.dataset[lang];
  });
  langToggle.textContent = lang === "en" ? "ع" : "EN";
}
langToggle.addEventListener("click", () => setLanguage(currentLang === "en" ? "ar" : "en"));
document.getElementById("year").textContent = new Date().getFullYear();
