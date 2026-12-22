// Projeler: data/projects.json dosyasından fetch ile okunur ve kartlar
// JavaScript ile (createElement + textContent) oluşturulur.
// index.html  -> sadece öne çıkan projeler (#featuredProjects)
// projeler.html -> tüm projeler + arama, sıralama, kategori filtresi, favoriler
//
// Not: fetch, dosyayı çift tıklayarak (file://) açınca çalışmaz;
// yerelde VS Code Live Server ile açılmalıdır.

const PROJECTS_URL = "data/projects.json";
const FAVORITES_KEY = "favoriler"; // localStorage anahtarı
const projeHareketAzalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Sayfadaki öğeler (bulunmayanlar null olur)
const featuredGrid = document.getElementById("featuredProjects");
const featuredStatus = document.getElementById("featuredStatus");
const allProjectsLink = document.getElementById("allProjectsLink");
const projectGrid = document.getElementById("projectList");
const projectStatus = document.getElementById("projectStatus");
const searchInput = document.getElementById("projectSearch");
const sortSelect = document.getElementById("projectSort");
const filterBox = document.getElementById("filterButtons");
const favoritesButton = document.getElementById("favoritesToggle");
const favCount = document.getElementById("favCount");
const emptyState = document.getElementById("emptyState");

// Sayfanın o anki durumu
const state = {
  projects: [],       // JSON'dan gelen dizi
  cards: new Map(),   // proje id -> kart öğesi
  category: "all",    // seçili kategori
  search: "",         // arama metni
  sort: "featured",   // sıralama türü
  onlyFavorites: false,
  favorites: loadFavorites(),
  ready: false,       // ilk çizim bitti mi (sonraki güncellemelerde animasyon beklenmez)
};

// ---------- Veriyi çek ----------
async function loadProjects() {
  showStatus("Projeler yükleniyor…");

  try {
    const response = await fetch(PROJECTS_URL);
    if (!response.ok) {
      throw new Error("Sunucu yanıtı: " + response.status);
    }
    const projects = await response.json();
    state.projects = projects;

    if (featuredGrid) renderFeatured(projects);
    if (projectGrid) renderCatalog(projects);
  } catch (error) {
    console.error("Projeler yüklenemedi:", error);
    showStatus("Projeler yüklenemedi. Sayfayı yenilemeyi dene.", true);
  }
}

// Yükleniyor / hata mesajını sayfadaki durum alanına yazar
function showStatus(message, isError) {
  const target = projectStatus || featuredStatus;
  if (!target) return;
  target.textContent = message;
  target.classList.toggle("is-error", Boolean(isError));
  target.hidden = false;
}

// ---------- Kart oluşturma ----------
function createCard(project, number, linkType) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.id = project.id;
  card.dataset.category = project.kategori;

  // Üstteki açık renkli kapak
  const poster = document.createElement("div");
  poster.className = "card-poster";
  poster.setAttribute("aria-hidden", "true");

  const frame = document.createElement("div");
  frame.className = "poster-frame";

  const meta = document.createElement("p");
  meta.className = "poster-meta";
  meta.append(
    createText("span", String(number).padStart(2, "0") + " / " + project.tur),
    createText("span", String(project.yil))
  );

  frame.append(
    meta,
    createText("p", project.kapakBaslik, "poster-title"),
    createText("p", project.kapakAlt, "poster-foot")
  );
  poster.append(frame);

  // Koyu gövde
  const body = document.createElement("div");
  body.className = "card-body";

  const cardMeta = document.createElement("p");
  cardMeta.className = "card-meta";
  cardMeta.append(
    createText("span", project.kategoriAdi, "card-category"),
    createText("span", String(project.yil))
  );

  const tags = document.createElement("ul");
  tags.className = "tag-list";
  tags.setAttribute("aria-label", "Kullanılan teknolojiler");
  project.teknolojiler.forEach(function (tech) {
    tags.append(createText("li", tech, "tag"));
  });

  const footer = document.createElement("div");
  footer.className = "card-footer";
  footer.append(createFavoriteButton(project.id), createCardLink(project, linkType));

  body.append(
    cardMeta,
    createText("h3", project.baslik),
    createText("p", project.aciklama),
    tags,
    footer
  );

  card.append(poster, body);
  return card;
}

// Küçük yardımcı: etiket + metin (+ sınıf) ile öğe üretir; metin hep textContent ile yazılır
function createText(tagName, text, className) {
  const element = document.createElement(tagName);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function createCardLink(project, linkType) {
  const link = document.createElement("a");
  link.className = "card-link";
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");

  if (linkType === "detail") {
    link.href = "projeler.html";
    link.textContent = "Detaylar ";
    arrow.className = "arrow";
    arrow.textContent = "→";
  } else {
    // Depo herkese açık değilse GitHub profiline gider
    link.href = project.githubUrl || "https://github.com/mustafayldrnn";
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "GitHub ";
    arrow.className = "arrow arrow-diag";
    arrow.textContent = "↗";
  }

  link.append(arrow);
  return link;
}

// ---------- Favoriler (localStorage) ----------
function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
}

function createFavoriteButton(projectId) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "fav-btn";
  button.dataset.id = projectId;
  updateFavoriteButton(button);
  return button;
}

function updateFavoriteButton(button) {
  const isFavorite = state.favorites.includes(Number(button.dataset.id));
  button.setAttribute("aria-pressed", String(isFavorite));
  button.textContent = isFavorite ? "★ Favorilerde" : "☆ Favorilere ekle";
}

function toggleFavorite(projectId) {
  if (state.favorites.includes(projectId)) {
    state.favorites = state.favorites.filter(function (id) {
      return id !== projectId;
    });
  } else {
    state.favorites.push(projectId);
  }
  saveFavorites();

  document.querySelectorAll(".fav-btn").forEach(updateFavoriteButton);
  updateFavoriteCount();
}

function updateFavoriteCount() {
  if (favCount) favCount.textContent = state.favorites.length;
}

// Favori düğmeleri için tek dinleyici (olay delegasyonu)
document.addEventListener("click", function (event) {
  const button = event.target.closest(".fav-btn");
  if (!button) return;
  toggleFavorite(Number(button.dataset.id));

  // "Sadece favoriler" açıkken favoriden çıkarılan kart listeden düşsün
  if (state.onlyFavorites) updateCatalog();
});

// ---------- Ana sayfa: öne çıkan projeler ----------
function renderFeatured(projects) {
  const featured = projects.filter(function (project) {
    return project.oneCikan;
  });

  featured.forEach(function (project, index) {
    featuredGrid.append(createCard(project, index + 1, "detail"));
  });

  featuredStatus.hidden = true;
  if (allProjectsLink) {
    allProjectsLink.textContent = "Tüm projeleri gör (" + projects.length + ")";
  }
  announceCards(featuredGrid);
}

// ---------- Projeler sayfası: katalog ----------
function renderCatalog(projects) {
  projects.forEach(function (project, index) {
    const card = createCard(project, index + 1, "github");
    state.cards.set(project.id, card);
    projectGrid.append(card);
  });

  createCategoryButtons(projects);
  updateFavoriteCount();
  updateCatalog();
  state.ready = true;
  announceCards(projectGrid);
}

// Kategori düğmelerini JSON'daki kategorilerden üretir ("Tümü" HTML'de hazır)
function createCategoryButtons(projects) {
  const seen = [];
  projects.forEach(function (project) {
    if (seen.includes(project.kategori)) return;
    seen.push(project.kategori);

    const chip = createText("button", project.kategoriAdi, "chip");
    chip.type = "button";
    chip.dataset.filter = project.kategori;
    chip.setAttribute("aria-pressed", "false");
    filterBox.append(chip);
  });
}

// Arama + kategori + favori filtresi ve sıralamayı birlikte uygular
function updateCatalog() {
  const searchText = state.search.toLocaleLowerCase("tr");

  const visible = state.projects.filter(function (project) {
    const inCategory = state.category === "all" || project.kategori === state.category;
    const inFavorites = !state.onlyFavorites || state.favorites.includes(project.id);
    const haystack = [project.baslik, project.aciklama, project.tur, project.kategoriAdi]
      .concat(project.teknolojiler)
      .join(" ")
      .toLocaleLowerCase("tr");
    return inCategory && inFavorites && haystack.includes(searchText);
  });

  sortProjects(visible);

  // Görünenleri sırasıyla listeye ekle (appendChild var olan kartı taşır), diğerlerini gizle
  state.cards.forEach(function (card) {
    card.classList.add("is-hidden");
  });
  visible.forEach(function (project) {
    const card = state.cards.get(project.id);
    card.classList.remove("is-hidden");
    // İlk açılıştan sonra filtrelenen kart kaydırma animasyonunu beklemesin
    if (state.ready) card.classList.add("visible");
    projectGrid.append(card);
  });

  projectStatus.textContent = visible.length + " / " + state.projects.length + " proje gösteriliyor";
  projectStatus.classList.remove("is-error");

  emptyState.hidden = visible.length > 0;
  if (visible.length === 0) {
    emptyState.textContent = state.onlyFavorites && state.favorites.length === 0
      ? "Henüz favori projen yok. Kartlardaki ☆ düğmesiyle ekleyebilirsin."
      : "Aramana uyan proje bulunamadı. Başka bir kelime ya da kategori dene.";
  }
}

function sortProjects(list) {
  list.sort(function (a, b) {
    if (state.sort === "newest") return b.yil - a.yil || a.id - b.id;
    if (state.sort === "az") return a.baslik.localeCompare(b.baslik, "tr");
    // "featured": öne çıkanlar önce, sonra JSON sırası
    return Number(b.oneCikan) - Number(a.oneCikan) || a.id - b.id;
  });
}

// Liste değişimini animasyonla yapar: destek varsa kartlar yeni yerlerine kayar
function animateCatalogChange() {
  if (projeHareketAzalt || typeof document.startViewTransition !== "function") {
    updateCatalog();
    return;
  }

  // Her karta geçici isim: tarayıcı eski ve yeni yerlerini eşleyip kaydırır
  state.cards.forEach(function (card, id) {
    card.style.viewTransitionName = "proje-" + id;
    card.style.viewTransitionClass = "filter-card";
  });

  const transition = document.startViewTransition(updateCatalog);
  transition.finished.finally(function () {
    state.cards.forEach(function (card) {
      card.style.viewTransitionName = "";
      card.style.viewTransitionClass = "";
    });
  });
}

// Diğer dosyaya (main.js) kartların hazır olduğunu bildir: spotlight ve kaydırma efektleri bağlansın
function announceCards(grid) {
  const cards = Array.from(grid.querySelectorAll(".project-card"));
  document.dispatchEvent(new CustomEvent("projeler:hazir", { detail: { cards: cards } }));
}

// ---------- Projeler sayfası olayları ----------
if (projectGrid) {
  // Kategori düğmeleri (click)
  filterBox.addEventListener("click", function (event) {
    const chip = event.target.closest(".chip");
    if (!chip || chip.classList.contains("active")) return;

    filterBox.querySelectorAll(".chip").forEach(function (button) {
      const isActive = button === chip;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    state.category = chip.dataset.filter;
    animateCatalogChange();
  });

  // Arama: her harfte anında filtrele (input)
  searchInput.addEventListener("input", function () {
    state.search = searchInput.value.trim();
    updateCatalog();
  });

  // Sıralama (change)
  sortSelect.addEventListener("change", function () {
    state.sort = sortSelect.value;
    animateCatalogChange();
  });

  // Sadece favoriler (click)
  favoritesButton.addEventListener("click", function () {
    state.onlyFavorites = !state.onlyFavorites;
    favoritesButton.setAttribute("aria-pressed", String(state.onlyFavorites));
    favoritesButton.classList.toggle("active", state.onlyFavorites);
    animateCatalogChange();
  });
}

// Sayfada proje alanı varsa verileri yükle
if (featuredGrid || projectGrid) {
  loadProjects();
}
