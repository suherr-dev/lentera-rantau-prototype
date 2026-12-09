(() => {
  const groups = [
    [
      'Sebelum Berangkat',
      'Riset tujuan dan biaya hidup',
      'Siapkan dana darurat',
      'Lengkapi dokumen dan kebutuhan penting',
      'Bangun kontak atau komunitas di daerah tujuan',
    ],
    [
      'Saat Sudah Merantau',
      'Kenali lingkungan secara perlahan',
      'Jaga komunikasi dengan keluarga',
      'Hormati budaya dan kebiasaan setempat',
      'Cari dukungan saat menghadapi kesulitan',
    ],
  ];

  groups.forEach((group, groupIndex) => {
    const heading = document.createElement('h3');
    heading.className = 'group-title' + (groupIndex ? ' green-bg' : '');
    heading.textContent = group[0];

    const grid = document.createElement('div');
    grid.className = 'tip-grid';
    group.slice(1).forEach((text, tipIndex) => {
      const card = document.createElement('article');
      card.className = 'tip-card';
      card.innerHTML =
        `<span class="number">${groupIndex * 4 + tipIndex + 1}</span>` +
        '<div class="placeholder" aria-label="Tempat ilustrasi"></div><b></b>';
      card.querySelector('b').textContent = text;
      grid.append(card);
    });

    document.getElementById('tipGroups').append(heading, grid);
  });
})();
