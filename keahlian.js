document.addEventListener('DOMContentLoaded', () => {
  const detailButtons = document.querySelectorAll('.btn-detail');

  detailButtons.forEach(button => {
    button.addEventListener('click', function () {
      const card = this.closest('.program-card');
      const detailFrame = card.querySelector('.detail-frame');

      // Toggle class 'active' pada card
      card.classList.toggle('active');

      // Cek apakah frame sedang terbuka
      if (detailFrame.style.maxHeight) {
        // Jika terbuka, tutup kembali
        detailFrame.style.maxHeight = null;
      } else {
        // Jika tertutup, set maxHeight sesuai tinggi konten
        detailFrame.style.maxHeight = detailFrame.scrollHeight + "px";
      }
    });
  });
});