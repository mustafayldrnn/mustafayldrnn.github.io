// Mustafa Yıldırım - Portfolyo
// Tüm sayfalarda ortak arayüz kodu: tema, mobil menü, yazdırma.
// Satır içi olay kullanılmaz, her şey addEventListener ile bağlanır.

// ---------- 1) Açık / koyu tema ----------
const themeToggle = document.getElementById("themeToggle");
const THEME_KEY = "tema"; // localStorage anahtarı

// Düğmenin yazısını o anki temaya göre günceller
function updateThemeButton() {
  const isLight = document.body.classList.contains("light");
  themeToggle.textContent = isLight ? "Koyu tema" : "Açık tema";
}

// Sayfa açılırken kayıtlı tercihi uygula
if (localStorage.getItem(THEME_KEY) === "light") {
  document.body.classList.add("light");
}
updateThemeButton();

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
  updateThemeButton();
});

// ---------- 2) Mobil menü ----------
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function setMenu(open) {
  mainNav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.contains("open");
  setMenu(!isOpen);
});

// Menüdeki bir bağlantıya tıklanınca menü kapanır
mainNav.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    setMenu(false);
  }
});

// Escape tuşu menüyü kapatır
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && mainNav.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

// ---------- 3) Özgeçmişi yazdır (sadece ozgecmis.html'de var) ----------
const printButton = document.getElementById("printCv");

if (printButton) {
  printButton.addEventListener("click", function () {
    window.print();
  });
}
