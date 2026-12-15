(() => {
  const groups = [
    {
      title: 'Sebelum Berangkat',
      tips: [
        {
          title: 'Riset tujuan dan biaya hidup',
          description:
            'Sebelum memutuskan untuk merantau, penting bagi calon perantau untuk mencari informasi mengenai daerah tujuan. Pelajari kondisi lingkungan, peluang pendidikan atau pekerjaan, biaya tempat tinggal, transportasi, serta kebutuhan sehari-hari. Dengan informasi yang cukup, perantau dapat mempersiapkan diri dan menghindari kesulitan saat tiba di daerah baru.',
          image: '01_riset_tujuan.png',
          alt: 'Perantau mencari informasi tujuan dengan peta',
        },
        {
          title: 'Siapkan dana darurat',
          description:
            'Persiapan keuangan menjadi salah satu hal penting sebelum memulai kehidupan di rantau. Selain menyiapkan biaya keberangkatan dan kebutuhan sehari-hari, calon perantau sebaiknya memiliki dana darurat untuk menghadapi kebutuhan mendadak. Pengelolaan keuangan yang baik dapat membantu perantau menjalani kehidupan dengan lebih tenang dan mandiri.',
          image: '02_dana_darurat.png',
          alt: 'Celengan, uang, dan perisai sebagai dana darurat',
        },
        {
          title: 'Lengkapi dokumen dan kebutuhan penting',
          description:
            'Pastikan seluruh dokumen penting sudah dipersiapkan sebelum berangkat merantau, seperti kartu identitas, kartu keluarga, ijazah, dokumen pendidikan, serta dokumen pendukung lainnya. Simpan dokumen tersebut dengan aman, baik dalam bentuk fisik maupun salinan digital. Persiapan ini akan mempermudah berbagai keperluan administrasi di daerah tujuan.',
          image: '03_lengkapi_dokumen.png',
          alt: 'Dokumen identitas dan pendidikan yang perlu disiapkan',
        },
        {
          title: 'Bangun kontak atau komunitas di daerah tujuan',
          description:
            'Sebelum berangkat, usahakan untuk mencari kenalan, saudara, atau komunitas yang berada di daerah tujuan. Keberadaan orang yang dikenal dapat membantu memberikan informasi mengenai lingkungan sekitar, tempat tinggal, maupun kebiasaan masyarakat setempat. Bagi masyarakat Minangkabau, komunitas perantau juga dapat menjadi tempat untuk saling mengenal dan menjaga hubungan kekeluargaan.',
          image: '04_kontak_komunitas.png',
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
            'Ketika tiba di daerah rantau, jangan terburu-buru dalam menyesuaikan diri. Mulailah dengan mengenali lingkungan tempat tinggal, fasilitas umum, jalur transportasi, serta lokasi penting di sekitar. Amati kebiasaan masyarakat dan pelajari kondisi lingkungan agar kamu lebih mudah beradaptasi. Berikan waktu kepada diri sendiri untuk mengenal tempat baru dan membangun rasa nyaman.',
          image: '05_kenali_lingkungan.png',
          alt: 'Perantau mengenali lingkungan baru dengan peta',
        },
        {
          title: 'Jaga komunikasi dengan keluarga',
          description:
            'Jarak yang jauh bukan alasan untuk melupakan keluarga di kampung halaman. Usahakan tetap meluangkan waktu untuk menghubungi orang tua, saudara, dan kerabat melalui telepon atau pesan. Ceritakan pengalaman selama berada di rantau dan kabarkan keadaanmu secara berkala. Komunikasi yang terjaga dapat mempererat hubungan kekeluargaan meskipun terpisah oleh jarak.',
          image: '06_komunikasi_keluarga.png',
          alt: 'Perantau menghubungi keluarga melalui telepon',
        },
        {
          title: 'Hormati budaya dan kebiasaan setempat',
          description:
            'Setiap daerah memiliki budaya, adat istiadat, bahasa, dan kebiasaan yang berbeda. Sebagai perantau, penting untuk menghormati perbedaan tersebut dan tidak memaksakan kebiasaan dari daerah asal kepada masyarakat setempat. Tetaplah menjaga sopan santun, menghargai aturan lingkungan, serta memperkenalkan budaya Minangkabau melalui sikap dan perilaku yang baik.',
          image: '07_hormati_budaya.png',
          alt: 'Perantau menghormati budaya dan masyarakat setempat',
        },
        {
          title: 'Cari dukungan saat menghadapi kesulitan',
          description:
            'Kehidupan di rantau tidak selalu berjalan sesuai harapan. Terkadang perantau menghadapi kesulitan dalam beradaptasi, mengatur keuangan, pendidikan, pekerjaan, maupun kehidupan sosial. Jangan ragu untuk meminta bantuan kepada teman, keluarga, saudara sesama perantau, atau komunitas Minangkabau. Saling mendukung dan berbagi pengalaman dapat membantu menghadapi tantangan selama berada di rantau.',
          image: '08_cari_dukungan.png',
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
