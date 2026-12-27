// Menerima permintaan dari halaman GitHub Pages (absen QR dan aplikasi admin)
const FUNGSI_API = {
  // Anggota (tanpa PIN, dijaga kode pertemuan)
  namaAbsen: a => namaAbsen(a[0]),
  absenMandiri: a => absenMandiri(a[0], a[1]),
  // Admin (semuanya memeriksa PIN di dalam fungsinya)
  ambil: a => ambil(a[0]),
  kirim: a => kirim(a[0], a[1], a[2]),
  hapus: a => hapus(a[0], a[1], a[2], a[3]),
  ubah: a => ubah(a[0], a[1], a[2], a[3], a[4]),
  ubahProfil: a => ubahProfil(a[0], a[1], a[2], a[3]),
  daftarFoto: a => daftarFoto(a[0]),
  unggahFoto: a => unggahFoto(a[0], a[1], a[2]),
  bukaAbsen: a => bukaAbsen(a[0])
};

function doPost(e) {
  let hasil;
  try {
    const d = JSON.parse(e.postData.contents);
    if (!Object.prototype.hasOwnProperty.call(FUNGSI_API, d.fn)) throw new Error('Permintaan tidak dikenal.');
    const data = FUNGSI_API[d.fn](d.args || []);
    hasil = {data: data === undefined ? null : data};
  } catch (err) {
    hasil = {error: err.message};
  }
  return ContentService.createTextOutput(JSON.stringify(hasil))
    .setMimeType(ContentService.MimeType.JSON);
}
