document.getElementById('pendaftaranForm').addEventListener('submit', function (e) {
  e.preventDefault();

  // Ambil nilai dari form
  const siswaBaru = {
    namaLengkap: document.getElementById('namaLengkap').value,
    namaPanggilan: document.getElementById('namaPanggilan').value,
    jenisKelamin: document.getElementById('jenisKelamin').value,
    nik: document.getElementById('nik').value,
    namaWali: document.getElementById('namaWali').value,
    noTelepon: document.getElementById('noTelepon').value,
    programKeahlian: document.getElementById('programKeahlian').value
  };

  // Ambil data yang sudah ada dari localStorage
  let daftarSiswa = JSON.parse(localStorage.getItem('dataSiswaList')) || [];

  // Tambahkan data baru
  daftarSiswa.push(siswaBaru);

  // Simpan kembali ke localStorage
  localStorage.setItem('dataSiswaList', JSON.stringify(daftarSiswa));

  alert('Pendaftaran Berhasil! Data otomatis tersimpan.');
  
  // Direct otomatis ke halaman data siswa
  window.location.href = 'datasiswa.html';
});