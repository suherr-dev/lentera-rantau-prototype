(() => {
  const groups = [
    {
      title: 'Sebelum Berangkat',
      tips: [
        {
          title: 'Riset tujuan dan biaya hidup',
          description:
            'Sebelum berangkat, cari informasi mengenai daerah tujuan, seperti biaya tempat tinggal, makanan, transportasi, fasilitas umum, dan peluang pendidikan atau pekerjaan.',
          image: '01_riset_tujuan.jpg',
          alt: 'Perantau mencari informasi tujuan dengan peta',
        },
        {
          title: 'Siapkan dana darurat',
          description:
            'Sisihkan sebagian uang sebagai tabungan khusus untuk menghadapi kebutuhan mendadak, seperti biaya kesehatan, kebutuhan sehari-hari, atau kondisi tidak terduga lainnya.',
          image: '02_dana_darurat.jpg',
          alt: 'Celengan, uang, dan perisai sebagai dana darurat',
        },
        {
          title: 'Lengkapi dokumen dan kebutuhan penting',
          description:
            'Pastikan dokumen penting sudah tersedia dan tersimpan dengan baik, seperti KTP, KK, ijazah, kartu mahasiswa, serta dokumen pendukung lainnya sesuai kebutuhan.',
          image: '03_lengkapi_dokumen.jpg',
          alt: 'Dokumen identitas dan pendidikan yang perlu disiapkan',
        },
        {
          title: 'Bangun kontak atau komunitas di daerah tujuan',
          description:
            'Cobalah mencari kenalan, saudara, teman kampus, atau komunitas di daerah tujuan. Hubungan tersebut dapat membantu mendapatkan informasi dan dukungan ketika mulai merantau.',
          image: '04_kontak_komunitas.jpg',
          alt: 'Perantau berkenalan dengan teman-teman baru',
        },
      ],
    },
    {
      title: 'Saat Sudah Merantau',
      tips: [
        {
          title: 'Kenali lingkungan secara perlahan',
          description:
<<<<<<< HEAD
            'Setelah sampai di daerah tujuan, luangkan waktu untuk mengenali lingkungan sekitar. Pelajari lokasi tempat tinggal, kampus atau tempat kerja, fasilitas kesehatan, tempat ibadah, pusat perbelanjaan, dan transportasi umum. Manfaatkan peta digital untuk mempermudah perjalanan serta membantu menemukan lokasi yang dibutuhkan.',
          image: '05_kenali_lingkungan.png',
=======
            'Mulailah mengenali lingkungan sekitar, seperti lokasi tempat tinggal, kampus, pasar, rumah sakit, tempat ibadah, dan transportasi umum. Tidak perlu terburu-buru, lakukan secara bertahap.',
          image: '05_kenali_lingkungan.jpg',
>>>>>>> 0cecf87e28868cecd78ec6207624f39deef258a4
          alt: 'Perantau mengenali lingkungan baru dengan peta',
        },
        {
          title: 'Jaga komunikasi dengan keluarga',
          description:
            'Luangkan waktu untuk menghubungi keluarga, baik melalui telepon, pesan, maupun video call. Ceritakan kegiatan sehari-hari dan kabarkan keadaan diri secara rutin.',
          image: '06_komunikasi_keluarga.jpg',
          alt: 'Perantau menghubungi keluarga melalui telepon',
        },
        {
          title: 'Hormati budaya dan kebiasaan setempat',
          description:
            'Setiap daerah memiliki adat, bahasa, aturan, dan kebiasaan yang berbeda. Pelajari serta hargai perbedaan tersebut agar dapat hidup berdampingan dengan masyarakat setempat.',
          image: '07_hormati_budaya.jpg',
          alt: 'Perantau menghormati budaya dan masyarakat setempat',
        },
        {
          title: 'Cari dukungan saat menghadapi kesulitan',
          description:
            'Jika mengalami masalah, jangan ragu meminta bantuan kepada teman, keluarga, dosen, komunitas, atau pihak yang dapat dipercaya. Menghadapi masalah bersama dapat membantu menemukan solusi.',
          image: '08_cari_dukungan.jpg',
          alt: 'Teman-teman memberi dukungan kepada perantau',
        },
      ],
    },
  ];

  const tipGroups = document.getElementById('tipGroups');
  groups.forEach((group, groupIndex) => {
    const heading = document.createElement('h3');
    heading.className = 'group-title' + (groupIndex ? ' green-bg' : '');
    heading.textContent = group.title;

    const grid = document.createElement('div');
    grid.className = 'tip-grid';
    group.tips.forEach((tip, tipIndex) => {
      const card = document.createElement('article');
      card.className = 'tip-card';

      const number = document.createElement('span');
      number.className = 'number';
      number.textContent = String(groupIndex * 4 + tipIndex + 1);

      const imageFrame = document.createElement('div');
      imageFrame.className = 'tip-illustration';

      const image = document.createElement('img');
      image.src = 'ilustrasi_merantau_8_gambar_png/' + tip.image;
      image.alt = tip.alt;
      image.loading = 'lazy';
      image.decoding = 'async';
      imageFrame.append(image);

      const title = document.createElement('b');
      title.textContent = tip.title;

      const learnMore = document.createElement('button');
      learnMore.className = 'tip-more';
      learnMore.type = 'button';
      learnMore.textContent = 'Pelajari selengkapnya';
      learnMore.setAttribute('aria-label', 'Pelajari selengkapnya: ' + tip.title);
      learnMore.addEventListener('click', () => {
        window.LenteraCommon.openModal(tip.title, (content) => {
          const description = document.createElement('p');
          description.className = 'tip-detail';
          description.textContent = tip.description;
          content.append(description);
        });
      });

      card.append(number, imageFrame, title, learnMore);
      grid.append(card);
    });

    tipGroups.append(heading, grid);
  });
})();
