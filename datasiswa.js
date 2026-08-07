document.addEventListener('DOMContentLoaded', tampilkanDataSiswa);

function tampilkanDataSiswa() {
  const tabelBody = document.getElementById('tabelSiswaBody');
  const daftarSiswa = JSON.parse(localStorage.getItem('dataSiswaList')) || [];

  tabelBody.innerHTML = '';

  if (daftarSiswa.length === 0) {
    tabelBody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align: center; color: #bfa8d4; padding: 20px;">
          Belum ada data siswa yang mendaftar.
        </td>
      </tr>
    `;
    return;
  }

  daftarSiswa.forEach((siswa, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${index + 1}</td>
      <td><strong>${siswa.namaLengkap}</strong></td>
      <td>${siswa.namaPanggilan}</td>
      <td>${siswa.jenisKelamin}</td>
      <td>${siswa.nik}</td>
      <td>${siswa.namaWali}</td>
      <td>${siswa.noTelepon}</td>
      <td><span style="color: #d4af37; font-weight: 600;">${siswa.programKeahlian}</span></td>
      <td>
        <button class="btn-delete-item" onclick="hapusSiswa(${index})">
          <i class="fas fa-trash-alt"></i>
        </button>
      </td>
    `;
    tabelBody.appendChild(row);
  });
}

// Fungsi menghapus 1 baris siswa
function hapusSiswa(index) {
  if (confirm('Yakin ingin menghapus data siswa ini?')) {
    let daftarSiswa = JSON.parse(localStorage.getItem('dataSiswaList')) || [];
    daftarSiswa.splice(index, 1);
    localStorage.setItem('dataSiswaList', JSON.stringify(daftarSiswa));
    tampilkanDataSiswa();
  }
}

// Tombol hapus semua data
document.getElementById('btnClear').addEventListener('click', function() {
  if (confirm('Apakah Anda yakin ingin menghapus SELURUH data siswa?')) {
    localStorage.removeItem('dataSiswaList');
    tampilkanDataSiswa();
  }
});