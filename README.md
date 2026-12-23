# Mustafa Yıldırım – Kişisel Portfolyo Sitesi

**CEN303 Web Mobil Programlama – Final Projesi**
Mustafa Yıldırım · 221401037

- **Canlı site:** https://mustafayldrnn.github.io
- **GitHub deposu:** https://github.com/mustafayldrnn/mustafayldrnn.github.io

Hiçbir framework, kütüphane ya da derleme aracı kullanılmadan, yalnızca **HTML5, CSS3 ve JavaScript (ES6)** ile yazılmış, çok sayfalı kişisel CV ve portfolyo sitesi.

---

## Sitenin amacı

Bilgisayar mühendisliği eğitimim, staj ve araştırma deneyimim ile geliştirdiğim projeleri tek bir yerde, hem masaüstünde hem telefonda rahat okunacak şekilde sunmak. Site; staj, proje veya iş birliği için benimle iletişime geçmek isteyenlere bir iletişim formu da sunar.

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana Sayfa | `index.html` | Kısa tanıtım, fotoğraf ve özet bilgiler, çalışma alanları, öne çıkan projeler (JSON'dan) |
| Özgeçmiş | `ozgecmis.html` | İletişim bilgileri, eğitim, yetenekler, diller, deneyim ve araştırma, referanslar; "Özgeçmişi yazdır" düğmesi |
| Projeler | `projeler.html` | Tüm projeler (JSON'dan), arama, sıralama, kategori filtresi, favoriler; GitHub REST API'den depo listesi |
| İletişim | `iletisim.html` | JavaScript ile doğrulanan iletişim formu, taslak kaydı, karakter sayacı |

## Özellikler

- **Projeler JSON'dan:** `data/projects.json` dosyası `fetch` + `async/await` ile okunur, kartlar `createElement` + `textContent` ile oluşturulur. Yüklenirken ve hata olursa ekranda mesaj gösterilir.
- **Arama, sıralama, filtre, favoriler:** Arama kutusu yazdıkça filtreler; sıralama (seçilmiş önce / en yeni / A-Z); kategori düğmeleri JSON'daki kategorilerden otomatik üretilir; favoriler `localStorage`'da saklanır ve "Favoriler" düğmesiyle yalnızca favoriler gösterilir.
- **GitHub API:** Herkese açık depolar GitHub REST API'den API anahtarı olmadan çekilir; istek sınırı (403) ve diğer hatalar ekranda gösterilir.
- **İletişim formu:** `preventDefault` ile sayfa yenilenmeden JavaScript doğrulaması; her hata ilgili alanın altında; alan düzeltilince hata kaybolur; ilk hatalı alana odaklanılır; başarılı gönderimde teşekkür mesajı. Yazılanlar `localStorage`'a taslak olarak kaydedilir. (Gerçek e-posta gönderimi yoktur; bunun için sunucu gerekir.)
- **Açık / koyu tema:** Tercih `localStorage`'da saklanır; destekleyen tarayıcılarda düğmeden başlayan dairesel geçişle değişir. Açık temada sayfa açılırken koyu renk parlaması `js/tema.js` ile önlenir.
- **Duyarlı tasarım:** Masaüstü, tablet (≤991px) ve telefon (≤767px) düzenleri; telefonda açılıp kapanan hamburger menü (Escape ile de kapanır).
- **Hareket:** Sayfalar arası geçiş (View Transitions API), aktif menü çizgisinin yeni sayfaya kayması, kaydırınca soldan sağa çizilen ayırıcı çizgiler ve sırayla beliren içerik, kartlarda imleci takip eden ışık, filtrelerde kartların yerine kayarak yerleşmesi, kaydırınca cam efektli başlık.
- **Erişilebilirlik:** Anlamsal HTML etiketleri, `aria-*` nitelikleri, "İçeriğe geç" bağlantısı, belirgin klavye odağı; işletim sisteminde "hareketi azalt" açıksa tüm animasyonlar kapanır.
- **Yazdırılabilir özgeçmiş:** `@media print` ile menü ve düğmeler gizlenir, tüm bölümler kâğıtta eksiksiz çıkar.

## Gereksinim tablosu

Satır numaraları teslim sürümündeki dosyalardan alınmıştır.

### HTML

| Gereksinim | Nerede |
|---|---|
| En az 3 sayfa, ortak menü | `index.html`, `ozgecmis.html`, `projeler.html`, `iletisim.html` – her sayfada aynı menü (`index.html` satır 21) |
| Anlamsal etiketler | `index.html`: `header` 18, `nav` 21, `main` 36, `section` 37, `footer` 114 · `ozgecmis.html`: `article` 114 · proje kartları `article` olarak oluşturulur (`js/projeler.js` 69) |
| meta viewport | Tüm sayfalarda, ör. `index.html` satır 5 |
| Doğrulama nitelikli form | `iletisim.html` 45 (`novalidate`, doğrulamayı JS yapar), `required` 49, 55, 62, 73; `minlength`, `maxlength`, `type="email"` |
| Görsellerde alt metin | `index.html` 53, `ozgecmis.html` (profil fotoğrafı) |

### CSS

| Gereksinim | Nerede |
|---|---|
| Tek harici CSS dosyası | `css/style.css` (tüm sayfalarda, ör. `index.html` 12) |
| `:root` değişkenleri | `css/style.css` 10; açık tema değerleri 38-39 |
| Flexbox | `css/style.css` 249 (`.header-inner`), 93 ve diğerleri |
| Grid | `css/style.css` 379 (`.hero`), 493 (`.project-grid`), 677 (`.cv-layout`) |
| En az 2 kırılma noktası | `css/style.css` 1518 (tablet, ≤991px), 1570 (telefon, ≤767px) |
| Mobilde açılıp kapanan menü | `css/style.css` 310 (`.menu-toggle`), 1597 (`.main-nav.open`) |
| Transition / animasyon | `css/style.css` 33 (`transition`), 1155-1188 (`@keyframes`), 1139 (`@view-transition`) |
| `:hover` / `:focus` | `css/style.css` 196 (`.btn-primary:hover`), 280, 509 (`.project-card:hover`), 228 (`:focus-visible`) |
| Hareketi azaltma ve yazdırma | `css/style.css` 1492 (`prefers-reduced-motion`), 1665 (`@media print`) |

### JavaScript

| Gereksinim | Nerede |
|---|---|
| Harici JS dosyaları, satır içi olay / script yok | `js/tema.js`, `js/main.js`, `js/projeler.js`, `js/github.js`, `js/form.js` |
| `addEventListener` ile 3+ farklı olay | `click` (`js/main.js` 40, 91), `keydown` (`js/main.js` 101), `scroll` (`js/main.js` 220), `input` (`js/projeler.js` 361), `change` (`js/projeler.js` 367), `submit` (`js/form.js` 125), `blur`, `pointermove` |
| Dizi/JSON'dan `createElement` ile dinamik öğe | `js/projeler.js` 69 (kart), 253 (kategori düğmeleri); `js/github.js` (depo kartları) |
| Arama / filtre | `js/projeler.js` 268 (`updateCatalog`), 361 (arama), 253 ve 352 (kategori filtresi) |
| `classList` ile görünüm değişimi | `js/main.js` 31 (tema), 86 (menü); `js/projeler.js` 285 (`is-hidden`), 352 (`active`) |

### Veri

| Gereksinim | Nerede |
|---|---|
| `fetch` + `async/await` | `js/projeler.js` 39-43 (`data/projects.json`), `js/github.js` 10-14 (GitHub API) |
| Yükleniyor ve hata durumu ekranda | `js/projeler.js` 40 (yükleniyor), 44 (`response.ok`), 52 (`catch`); `js/github.js` 17 (istek sınırı) |
| `localStorage` | `js/main.js` 33 (tema), `js/projeler.js` 174 (favoriler), `js/form.js` 87 (form taslağı) |

### Form

| Gereksinim | Nerede |
|---|---|
| `preventDefault` | `js/form.js` 126 |
| Alanın yanında hata mesajı | `js/form.js` 60-62 (`validateField`, `.error-message`'a `textContent`) |
| Başarı geri bildirimi | `js/form.js` 143 |
| Karakter sayacı | `js/form.js` 73 |

### Güvenlik ve kod düzeni

| Gereksinim | Nerede |
|---|---|
| Dış veri ve kullanıcı girdisi `textContent` ile | Tüm JS dosyaları; `innerHTML` hiç kullanılmadı (ör. `js/projeler.js` 133) |
| API anahtarı yok | GitHub REST API anahtarsız kullanılır (`js/github.js`) |
| Klasör yapısı ve açıklayıcı adlar | Aşağıdaki klasör yapısı |

## Kullanılan veri ve API

- **`data/projects.json`:** Projelerin başlığı, kategorisi, yılı, açıklaması, teknolojileri ve "öne çıkan" bilgisi. Ana sayfa yalnızca öne çıkanları, projeler sayfası tümünü gösterir.
- **GitHub REST API:** `https://api.github.com/users/mustafayldrnn/repos?sort=updated` – anahtarsız, saatte 60 istek sınırı vardır. Çatallanmış (fork) depolar gösterilmez. Projelerimin çoğu gizli depolarda olduğu için listede yalnızca herkese açık depolar görünür.

## Klasör yapısı

```
mustafayldrnn.github.io/
├── index.html
├── ozgecmis.html
├── projeler.html
├── iletisim.html
├── css/
│   └── style.css        # tek stil dosyası
├── js/
│   ├── tema.js          # temayı sayfa çizilmeden önce uygular
│   ├── main.js          # tüm sayfalar: tema, menü, animasyonlar, yazdırma
│   ├── projeler.js      # JSON'dan projeler, arama, sıralama, filtre, favoriler
│   ├── github.js        # GitHub depoları
│   └── form.js          # iletişim formu doğrulama
├── data/
│   └── projects.json
├── img/
│   ├── profil.jpg
│   └── ekran/           # ekran görüntüleri
└── README.md
```

## Yerelde çalıştırma

Projeler `fetch` ile yüklendiği için sayfaları dosyaya çift tıklayarak (`file://`) açınca proje listesi yüklenmez. Bir yerel sunucu gerekir:

- **VS Code:** "Live Server" eklentisiyle `index.html`'i açın, ya da
- **Terminal:** proje klasöründe `python -m http.server` çalıştırıp `http://localhost:8000` adresine gidin.

## Ekran görüntüleri

| Sayfa | Masaüstü | Telefon |
|---|---|---|
| Ana Sayfa | [anasayfa-masaustu.png](img/ekran/anasayfa-masaustu.png) | [anasayfa-mobil.png](img/ekran/anasayfa-mobil.png) |
| Özgeçmiş | [ozgecmis-masaustu.png](img/ekran/ozgecmis-masaustu.png) | [ozgecmis-mobil.png](img/ekran/ozgecmis-mobil.png) |
| Projeler | [projeler-masaustu.png](img/ekran/projeler-masaustu.png) | [projeler-mobil.png](img/ekran/projeler-mobil.png) |
| İletişim | [iletisim-masaustu.png](img/ekran/iletisim-masaustu.png) | [iletisim-mobil.png](img/ekran/iletisim-mobil.png) |

![Ana sayfa – masaüstü](img/ekran/anasayfa-masaustu.png)

## Yapay Zekâ Kullanım Beyanı

Bu projenin planlanmasında, tasarımın uygulanmasında, HTML/CSS/JavaScript kodunun yazılmasında ve bu README dosyasının hazırlanmasında **Anthropic'in Claude yapay zekâ asistanından** yararlandım.

- Sitenin içeriği (özgeçmiş bilgileri, eğitim ve deneyimler, proje seçimi ve açıklamaları, referanslar) ve tasarımın yönü (renkler, düzen, örnek aldığım arayüz) bana aittir.
- Yapay zekânın ürettiği kodu inceledim, tarayıcıda test ettim ve istediğim değişiklikleri yaptırdım; kodun nasıl çalıştığını açıklayabilirim.
- Hazır bir şablon, framework (Bootstrap, Tailwind, React vb.) ya da JavaScript kütüphanesi kullanılmamıştır; yalnızca yazı tipleri için Google Fonts kullanılmıştır.
- Çalışma, ödev şartına uygun olarak birkaç güne yayılarak yapılmış ve her gün gerçek tarihli commit'lerle GitHub'a gönderilmiştir.
