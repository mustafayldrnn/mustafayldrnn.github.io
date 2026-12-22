// GitHub depoları: GitHub REST API'den anahtarsız (API key yok) fetch ile çekilir.
// Sadece projeler.html'de çalışır. Dış veriler ekrana textContent ile yazılır.

const GITHUB_USER = "mustafayldrnn";
const REPOS_URL = "https://api.github.com/users/" + GITHUB_USER + "/repos?sort=updated&per_page=100";

const repoList = document.getElementById("repoList");
const repoStatus = document.getElementById("repoStatus");

async function loadRepos() {
  repoStatus.textContent = "Depolar yükleniyor…";

  try {
    const response = await fetch(REPOS_URL);

    // Anahtarsız istekte saatlik sınır (60 istek) dolarsa GitHub 403 döner
    if (response.status === 403) {
      throw new Error("Saatlik istek sınırı doldu. Biraz sonra tekrar dene.");
    }
    if (!response.ok) {
      throw new Error("GitHub yanıtı: " + response.status);
    }

    const repos = await response.json();

    // Çatallanmış (fork) depoları gösterme
    const ownRepos = repos.filter(function (repo) {
      return !repo.fork;
    });

    if (ownRepos.length === 0) {
      repoStatus.textContent = "Şu an herkese açık depom yok; projelerimin çoğu gizli depolarda.";
      return;
    }

    ownRepos.forEach(function (repo) {
      repoList.append(createRepoCard(repo));
    });

    repoStatus.textContent = ownRepos.length + " herkese açık depo. Diğer projelerim gizli depolarda tutuluyor.";
  } catch (error) {
    console.error("Depolar yüklenemedi:", error);
    repoStatus.textContent = "Depolar yüklenemedi: " + error.message;
    repoStatus.classList.add("is-error");
  }
}

function createRepoCard(repo) {
  const item = document.createElement("li");
  item.className = "repo-card";

  const link = document.createElement("a");
  link.className = "repo-name";
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = repo.name;

  const description = document.createElement("p");
  description.className = "repo-description";
  description.textContent = repo.description || "Açıklama eklenmemiş.";

  const meta = document.createElement("p");
  meta.className = "repo-meta";

  const language = document.createElement("span");
  language.textContent = repo.language || "Dil belirtilmemiş";

  const updated = document.createElement("span");
  const date = new Date(repo.updated_at);
  updated.textContent = "Güncelleme: " + date.toLocaleDateString("tr-TR");

  meta.append(language, updated);
  item.append(link, description, meta);
  return item;
}

if (repoList && repoStatus) {
  loadRepos();
}
