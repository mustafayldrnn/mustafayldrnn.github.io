// İletişim formu: JavaScript ile doğrulama, karakter sayacı ve taslak kaydı.
// Sadece iletisim.html'de çalışır.
// Not: Gerçek e-posta gönderimi yok (sunucu tarafı gerektirir);
// başarılı gönderimde sadece ekrana teşekkür mesajı yazılır.

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const DRAFT_KEY = "iletisimTaslak"; // localStorage anahtarı
  const MESSAGE_MAX = 1000;
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectSelect = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const charCount = document.getElementById("charCount");
  const formSuccess = document.getElementById("formSuccess");

  // Her alan için: öğe, hata kutusu ve kontrol fonksiyonu
  // (kontrol fonksiyonu hata metni döndürür; hata yoksa boş metin)
  const fields = [
    {
      input: nameInput,
      error: document.getElementById("nameError"),
      check: function (value) {
        if (value === "") return "Adını ve soyadını yaz.";
        if (value.length < 3) return "Ad soyad en az 3 karakter olmalı.";
        return "";
      },
    },
    {
      input: emailInput,
      error: document.getElementById("emailError"),
      check: function (value) {
        if (value === "") return "E-posta adresini yaz.";
        if (!EMAIL_PATTERN.test(value)) return "Geçerli bir e-posta adresi yaz (ör. ad@ornek.com).";
        return "";
      },
    },
    {
      input: subjectSelect,
      error: document.getElementById("subjectError"),
      check: function (value) {
        return value === "" ? "Bir konu seç." : "";
      },
    },
    {
      input: messageInput,
      error: document.getElementById("messageError"),
      check: function (value) {
        if (value === "") return "Mesajını yaz.";
        if (value.length < 20) return "Mesaj en az 20 karakter olmalı (şu an " + value.length + ").";
        return "";
      },
    },
  ];

  // Bir alanı kontrol eder, hatayı alanın yanına yazar; geçerliyse true döner
  function validateField(field) {
    const message = field.check(field.input.value.trim());
    field.error.textContent = message;
    field.input.classList.toggle("invalid", message !== "");
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
    } else {
      field.input.removeAttribute("aria-invalid");
    }
    return message === "";
  }

  // Karakter sayacı: "125 / 1000"
  function updateCharCount() {
    const length = messageInput.value.length;
    charCount.textContent = length + " / " + MESSAGE_MAX;
    charCount.classList.toggle("is-limit", length >= MESSAGE_MAX);
  }

  // ---------- Taslak (localStorage) ----------
  function saveDraft() {
    const draft = {
      name: nameInput.value,
      email: emailInput.value,
      subject: subjectSelect.value,
      message: messageInput.value,
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }

  function loadDraft() {
    try {
      const draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
      if (!draft) return;
      nameInput.value = draft.name || "";
      emailInput.value = draft.email || "";
      subjectSelect.value = draft.subject || "";
      messageInput.value = draft.message || "";
    } catch (error) {
      localStorage.removeItem(DRAFT_KEY); // bozuk kayıt varsa sil
    }
  }

  // ---------- Olaylar ----------
  fields.forEach(function (field) {
    // Yazarken: hata gösterilmişse düzeldiği anda temizlensin; taslağı kaydet
    const eventName = field.input.tagName === "SELECT" ? "change" : "input";
    field.input.addEventListener(eventName, function () {
      if (field.input.classList.contains("invalid")) {
        validateField(field);
      }
      formSuccess.textContent = "";
      saveDraft();
    });

    // Alandan çıkınca (blur) o alanı kontrol et (boşsa uyarı vermeden geç)
    field.input.addEventListener("blur", function () {
      if (field.input.value.trim() !== "") {
        validateField(field);
      }
    });
  });

  messageInput.addEventListener("input", updateCharCount);

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // sayfanın yenilenmesini engelle

    // Tüm alanları kontrol et (every yerine forEach: hepsinin hatası görünsün)
    let firstInvalid = null;
    fields.forEach(function (field) {
      const isValid = validateField(field);
      if (!isValid && !firstInvalid) firstInvalid = field.input;
    });

    if (firstInvalid) {
      formSuccess.textContent = "";
      firstInvalid.focus(); // kullanıcıyı ilk hatalı alana götür
      return;
    }

    // Başarılı: teşekkür mesajı (kullanıcının adı textContent ile yazılır)
    const firstName = nameInput.value.trim().split(" ")[0];
    formSuccess.textContent = "Teşekkürler " + firstName + ", mesajın alındı. En kısa sürede dönüş yapacağım.";
    formSuccess.classList.remove("is-shown");
    void formSuccess.offsetWidth; // animasyonu yeniden başlat
    formSuccess.classList.add("is-shown");

    contactForm.reset();
    localStorage.removeItem(DRAFT_KEY);
    updateCharCount();
  });

  // Sayfa açılışında taslağı geri yükle ve sayacı güncelle
  loadDraft();
  updateCharCount();
}
