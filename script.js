const $ = id => document.getElementById(id);
const rupiah = n => "Rp " + n.toLocaleString("id-ID");

// Isi hotel otomatis jika datang dari halaman Hotel
const pilih = new URLSearchParams(location.search).get("hotel");
if (pilih !== null && $("hotel").options[pilih]) $("hotel").selectedIndex = pilih;

// Tanggal minimal = hari ini
const lokal = d => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$("masuk").min = lokal(new Date());
$("keluar").min = $("masuk").min;

const instruksi = {
  "Transfer Bank": "Transfer ke Bank Contoh, rekening 000-000-0000 a.n. Indonesian Tourism (rekening fiktif).",
  "Kartu Kredit": "Kartu contoh **** **** **** 0000 akan digunakan. Tidak perlu memasukkan data kartu asli.",
  "E-Wallet": "Kirim ke nomor e-wallet contoh 0800-0000-0000 (nomor fiktif)."
};

function hitungMalam() {
  const selisih = new Date($("keluar").value) - new Date($("masuk").value);
  return selisih > 0 ? selisih / 86400000 : 0;
}

function hitungTotal() {
  const malam = hitungMalam();
  const hotel = Number($("hotel").value) * Number($("kamar").value) * malam;
  const tur = Number($("tur").value) * Number($("orang").value);
  const total = hotel + tur;
  $("total").textContent = rupiah(total);
  return { malam, hotel, tur, total };
}

function prosesTransaksi(event) {
  event.preventDefault();
  const data = hitungTotal();
  if (data.malam === 0) {
    alert("Tanggal check-out harus setelah check-in.");
    return;
  }
  $("tagihan").textContent = rupiah(data.total);
  $("instruksi").textContent = instruksi[$("bayar").value];
  $("detail").hidden = false;
  $("proses").hidden = true;
  $("layar").hidden = false;
}

function konfirmasiBayar() {
  $("detail").hidden = true;
  $("proses").hidden = false;
  setTimeout(tampilkanStruk, 2000); // pura-pura memproses selama 2 detik
}

function tampilkanStruk() {
  const data = hitungTotal();
  $("layar").hidden = true;
  const baris = [
    ["Kode booking", "IT-" + Date.now().toString().slice(-6)],
    ["Nama", $("nama").value],
    ["Email", $("email").value],
    ["Hotel", $("hotel").selectedOptions[0].text],
    ["Lama menginap", data.malam + " malam, " + $("kamar").value + " kamar"],
    ["Biaya hotel", rupiah(data.hotel)],
    ["Biaya tur", rupiah(data.tur)],
    ["Pembayaran", $("bayar").value],
    ["Total", rupiah(data.total)]
  ];
  $("struk").replaceChildren();
  const judul = document.createElement("h3");
  judul.textContent = "Pembayaran Berhasil (Simulasi)";
  $("struk").append(judul);
  for (const [label, isi] of baris) {
    const p = document.createElement("p");
    p.textContent = label + ": " + isi;
    $("struk").append(p);
  }
  $("struk").hidden = false;
  $("struk").scrollIntoView({ behavior: "smooth" });
}

$("form").addEventListener("input", () => { $("struk").hidden = true; hitungTotal(); });
$("form").addEventListener("submit", prosesTransaksi);
hitungTotal();
$("konfirmasi").addEventListener("click", konfirmasiBayar);
$("batal").addEventListener("click", () => { $("layar").hidden = true; });
