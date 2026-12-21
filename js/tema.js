// Sayfa çizilmeden ÖNCE kayıtlı temayı uygular (açık temada koyu parlamayı önler).
// Bu dosya <head> içinde defer OLMADAN yüklenir; body henüz yok, o yüzden <html>'e sınıf eklenir.
try {
  if (localStorage.getItem("tema") === "light") {
    document.documentElement.classList.add("light");
  }
} catch (hata) {
  // localStorage kapalıysa varsayılan koyu tema kalır
}
