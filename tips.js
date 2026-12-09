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
  const illustrations = [
    [
      {
        alt: 'Wisatawan merencanakan perjalanan dengan peta',
        src: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=85',
      },
      {
        alt: 'Menyusun anggaran dan menghitung tabungan',
        src: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=85',
      },
      {
        alt: 'Menyiapkan dokumen penting di atas meja',
        src: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=85',
      },
      {
        alt: 'Sekelompok teman membangun koneksi bersama',
        src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=85',
      },
    ],
    [
      {
        alt: 'Pemandangan kota yang menjadi lingkungan baru perantau',
        src: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=85',
      },
      {
        alt: 'Seseorang menjaga komunikasi melalui panggilan video',
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=85',
      },
      {
        alt: 'Rumah Gadang Minangkabau di Padang Panjang',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Rumah_Gadang_Minangkabau_PDIKM%2C_Padang_Panjang.jpg/960px-Rumah_Gadang_Minangkabau_PDIKM%2C_Padang_Panjang.jpg',
      },
      {
        alt: 'Teman-teman bekerja sama dan saling mendukung',
        src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85',
      },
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

      const number = document.createElement('span');
      number.className = 'number';
      number.textContent = String(groupIndex * 4 + tipIndex + 1);

      const illustration = illustrations[groupIndex][tipIndex];
      const imageFrame = document.createElement('div');
      imageFrame.className = 'tip-illustration';

      const image = document.createElement('img');
      image.src = illustration.src;
      image.alt = illustration.alt;
      image.loading = 'lazy';
      image.decoding = 'async';
      imageFrame.append(image);

      const title = document.createElement('b');
      title.textContent = text;

      card.append(number, imageFrame, title);
      grid.append(card);
    });

    document.getElementById('tipGroups').append(heading, grid);
  });
})();
