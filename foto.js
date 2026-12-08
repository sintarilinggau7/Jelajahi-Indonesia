// Otomatis memakai foto di folder img. Tidak perlu diubah.
// Contoh: img/borobudur.jpg (boleh juga .jpeg, .png, .webp)
const FORMAT = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];

function cariFoto(nama, pasang, i = 0) {
  if (i >= FORMAT.length) return; // tidak ada foto: tetap ilustrasi
  const alamat = "img/" + nama + "." + FORMAT[i];
  const coba = new Image();
  coba.onload = () => pasang(alamat);
  coba.onerror = () => cariFoto(nama, pasang, i + 1);
  coba.src = alamat;
}

document.querySelectorAll("img.foto").forEach(img => {
  cariFoto(img.dataset.foto, alamat => img.src = alamat);
});

const hero = document.querySelector(".hero");
if (hero) {
  cariFoto("hero", alamat => {
    hero.style.backgroundImage = `linear-gradient(#0006, #0006), url("${alamat}")`;
  });
}
