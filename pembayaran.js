// Fungsi Pindah Tab
function openTab(evt, tabName) {
  const tabContents = document.getElementsByClassName("tab-content");
  for (let i = 0; i < tabContents.length; i++) {
    tabContents[i].classList.remove("active");
  }

  const tabBtns = document.getElementsByClassName("tab-btn");
  for (let i = 0; i < tabBtns.length; i++) {
    tabBtns[i].classList.remove("active");
  }

  document.getElementById(tabName).classList.add("active");
  evt.currentTarget.classList.add("active");
}

document.addEventListener('DOMContentLoaded', updateUI);

const form = document.getElementById('pembayaranForm');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const hariIni = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const transaksiBaru = {
    tanggal: hariIni,
    namaSiswa: document.getElementById('namaSiswa').value,
    nikSiswa: document.getElementById('nikSiswa').value,
    jenisPembayaran: document.getElementById('jenisPembayaran').value,
    nominal: parseInt(document.getElementById('nominal').value),
    metodeBayar: document.getElementById('metodeBayar').value
  };

  let riwayat = JSON.parse(localStorage.getItem('riwayatBayarAlt')) || [];
  riwayat.unshift(transaksiBaru);
  localStorage.setItem('riwayatBayarAlt', JSON.stringify(riwayat));

  alert('Pembayaran Berhasil Disimpan!');
  form.reset();
  updateUI();

  // Buka tab riwayat otomatis setelah submit
  document.querySelectorAll('.tab-btn')[1].click();
});

function updateUI() {
  const tabelBody = document.getElementById('tabelBayarBody');
  const riwayat = JSON.parse(localStorage.getItem('riwayatBayarAlt')) || [];

  tabelBody.innerHTML = '';
  let totalNominal = 0;

  if (riwayat.length === 0) {
    tabelBody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; color: #bfa8d4; padding: 20px;">
          Belum ada riwayat transaksi.
        </td>
      </tr>
    `;
  } else {
    riwayat.forEach((item, index) => {
      totalNominal += item.nominal;
      const nominalRp = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
      }).format(item.nominal);

      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${item.tanggal}</td>
        <td><strong>${item.namaSiswa}</strong></td>
        <td>${item.jenisPembayaran}</td>
        <td style="color: #d4af37; font-weight: 600;">${nominalRp}</td>
        <td>${item.metodeBayar}</td>
        <td>
          <button class="btn-del" onclick="hapusSatu(${index})">
            <i class="fas fa-trash-alt"></i>
          </button>
        </td>
      `;
      tabelBody.appendChild(row);
    });
  }

  // Update statistik di bagian atas
  document.getElementById('statTotalNominal').textContent = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(totalNominal);

  document.getElementById('statTotalCount').textContent = `${riwayat.length} Transaksi`;
}

function hapusSatu(index) {
  if (confirm('Hapus catatan transaksi ini?')) {
    let riwayat = JSON.parse(localStorage.getItem('riwayatBayarAlt')) || [];
    riwayat.splice(index, 1);
    localStorage.setItem('riwayatBayarAlt', JSON.stringify(riwayat));
    updateUI();
  }
}

document.getElementById('btnClearBayar').addEventListener('click', function () {
  if (confirm('Hapus seluruh riwayat transaksi?')) {
    localStorage.removeItem('riwayatBayarAlt');
    updateUI();
  }
});