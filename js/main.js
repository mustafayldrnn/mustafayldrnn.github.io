// Mustafa Yıldırım - Portfolyo
// Tüm sayfalarda ortak arayüz kodu. Kütüphane yok, satır içi olay yok;
// her şey addEventListener ile bağlanır.
//
// Bölümler:
//  0) Ortak ayarlar (hareket azaltma, dokunmatik ekran)
//  1) Tema (dairesel geçişli)        5) Spotlight ışığı
//  2) Mobil menü                     6) JSON kartlarına efekt bağlama
//  3) Yazdırma                       7) Cam başlık
//  4) Kaydırınca çizgi + içerik      8) Sayfa geçişi yedeği

// ---------- 0) Ortak ayarlar ----------
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
const supportsViewTransition = typeof document.startViewTransition === "function";

// ---------- 1) Açık / koyu tema ----------
const themeToggle = document.getElementById("themeToggle");
const THEME_KEY = "tema"; // localStorage anahtarı

function isLightTheme() {
  return document.body.classList.contains("light");
}

function updateThemeButton() {
  themeToggle.textContent = isLightTheme() ? "Koyu tema" : "Açık tema";
}

// Temayı hem <html> (tema.js ile uyumlu) hem <body> üzerinde uygular
function setTheme(light) {
  document.documentElement.classList.toggle("light", light);
  document.body.classList.toggle("light", light);
  localStorage.setItem(THEME_KEY, light ? "light" : "dark");
  updateThemeButton();
}

// Sayfa açılışında kayıtlı tercih (tema.js html'e uygulamıştı, body'ye de geçir)
setTheme(localStorage.getItem(THEME_KEY) === "light");

themeToggle.addEventListener("click", function () {
  const nextLight = !isLightTheme();

  // Hareket azaltma açıksa: anında değiştir
  if (reduceMotion) {
    setTheme(nextLight);
    return;
  }

  // Destek yoksa: bütün renkler aynı anda, aynı sürede geçsin
  if (!supportsViewTransition) {
    document.documentElement.classList.add("theme-fading");
    setTheme(nextLight);
    setTimeout(function () {
      document.documentElement.classList.remove("theme-fading");
    }, 450);
    return;
  }

  // Destek varsa: butonun merkezinden dairesel dalga
  const rect = themeToggle.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document.documentElement.classList.add("theme-switching");
  const transition = document.startViewTransition(function () {
    setTheme(nextLight);
  });

  transition.ready.then(function () {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  });

  transition.finished.finally(function () {
    document.documentElement.classList.remove("theme-switching");
  });
});

// ---------- 2) Mobil menü ----------
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function setMenu(open) {
  mainNav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", function () {
  setMenu(!mainNav.classList.contains("open"));
});

mainNav.addEventListener("click", function (event) {
  if (event.target.closest("a")) {
    setMenu(false);
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && mainNav.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

// ---------- 3) Özgeçmişi yazdır ----------
const printButton = document.getElementById("printCv");

if (printButton) {
  printButton.addEventListener("click", function () {
    window.print();
  });
}

// ---------- 4) Kaydırınca: önce çizgi çizilir, sonra içerik süzülür ----------
// Çizgisi (üst kenarlığı) olan kapsayıcılar
const lineSelectors = ".band, .area-list li, .side-block, .cv-main section + section, .github-repos, .contact-note";
// Kademeli gelecek içerik grupları: [kapsayıcı, içindeki öğeler]
// (Proje kartları sonradan JSON'dan geldiği için aşağıdaki "projeler:hazir" olayında eklenir)
const staggerGroups = [
  [".section-head-row, .split > div:first-child", ":scope > *"],
  [".area-list", ":scope > li"],
  [".cv-main section", ":scope > h2, :scope > p, :scope > .exp-item"],
  [".cv-side", ":scope > img, :scope > dl, :scope > .side-block"],
  [".contact-layout", ":scope > *"],
  [".github-repos", ":scope > h2, :scope > p"],
];

const canReveal = "IntersectionObserver" in window && !reduceMotion;
let revealObserver = null;

if (canReveal) {
  revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible", "line-drawn");
      revealObserver.unobserve(entry.target); // bir kez çalışsın
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  // Çizgiler
  document.querySelectorAll(lineSelectors).forEach(function (element) {
    element.classList.add("line-reveal");
    revealObserver.observe(element);
  });

  // İçerik: grup içinde 70ms aralıkla, çizgiden biraz sonra
  staggerGroups.forEach(function (group) {
    document.querySelectorAll(group[0]).forEach(function (container) {
      addReveal(container.querySelectorAll(group[1]), 1);
    });
  });
}

// Verilen öğelere sırayla belirme animasyonu ekler (columns: satır başına kaç öğe)
function addReveal(items, columns) {
  if (!canReveal) return;
  items.forEach(function (item, index) {
    const order = index % columns;
    item.style.setProperty("--reveal-delay", 120 + order * 70 + "ms");
    item.classList.add("reveal");
    revealObserver.observe(item);
  });
}

// ---------- 5) Spotlight: imleci takip eden ışık ----------
const canUsePointerEffects = !reduceMotion && !isTouch;

function addSpotlight(items) {
  if (!canUsePointerEffects) return;

  items.forEach(function (item) {
    if (item.classList.contains("spotlight")) return; // iki kez eklenmesin
    item.classList.add("spotlight");

    // Çalışma alanlarında yalnızca üst çizgi parlar: ayrı bir çizgi öğesi ekle
    if (item.matches(".area-list li")) {
      const line = document.createElement("span");
      line.className = "spot-line";
      line.setAttribute("aria-hidden", "true");
      item.prepend(line);
    }

    item.addEventListener("pointermove", function (event) {
      const rect = item.getBoundingClientRect();
      item.style.setProperty("--mouse-x", event.clientX - rect.left + "px");
      item.style.setProperty("--mouse-y", event.clientY - rect.top + "px");
    });

    item.addEventListener("pointerenter", function () {
      item.classList.add("is-lit");
    });

    item.addEventListener("pointerleave", function () {
      item.classList.remove("is-lit");
    });
  });
}

addSpotlight(document.querySelectorAll(".area-list li"));

// ---------- 6) JSON'dan gelen kartlara efektleri bağla ----------
// js/projeler.js kartları oluşturunca "projeler:hazir" olayını gönderir.
document.addEventListener("projeler:hazir", function (event) {
  const cards = event.detail.cards;
  addSpotlight(cards);
  addReveal(cards, 2);
});

// ---------- 7) Cam efektli başlık (20px kaydırınca) ----------
const siteHeader = document.querySelector(".site-header");

function updateHeader() {
  siteHeader.classList.toggle("scrolled", window.scrollY > 20);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// ---------- 8) Sayfa geçişi (eski tarayıcılar için yedek) ----------
// Yeni Chrome/Edge sayfa geçişini CSS ile (@view-transition) yapar.
const supportsPageTransition = "onpagereveal" in window;

if (!supportsPageTransition && !reduceMotion) {
  document.addEventListener("click", function (event) {
    const link = event.target.closest("a");
    if (!link) return;

    const url = new URL(link.href, location.href);
    const isSiteLink = url.origin === location.origin && url.pathname.endsWith(".html");
    const isNewTab = link.target === "_blank" || event.ctrlKey || event.metaKey || event.shiftKey;
    const isSamePage = url.pathname === location.pathname;

    if (isSiteLink && !isNewTab && !isSamePage) {
      event.preventDefault();
      document.body.classList.add("page-leaving");
      setTimeout(function () {
        location.href = url.href;
      }, 160);
    }
  });
}

// Geri tuşuyla dönüldüğünde sayfa solmuş halde kalmasın
window.addEventListener("pageshow", function () {
  document.body.classList.remove("page-leaving");
});
