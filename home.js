(() => {
  const { openModal, closeModal, makeButton } = window.LenteraCommon;
  const exampleReviews = [
    {
      id: 1,
      name: 'MUHAMMAD ABDUL ROUF',
      photo: 'assets/profil/rouf.jpg',
      origin: 'Padang',
      destination: 'Jakarta',
      duration: '3 tahun',
      text: 'Awalnya sulit beradaptasi, tetapi pengalaman kerja membuat saya lebih mandiri.',
      rating: 4,
    },
    {
      id: 2,
      name: 'MUHAMMAD MUKHLIS DZIKRULLAH',
      photo: 'assets/profil/muklis.jpg',
      origin: 'Bukittinggi',
      destination: 'Pekanbaru',
      duration: '2 tahun',
      text: 'Sempat rindu keluarga, namun teman kos membantu saya beradaptasi dan mengatur keuangan.',
      rating: 5,
    },
    {
      id: 3,
      name: 'MUKTI',
      photo: 'assets/profil/mukti.jpg',
      origin: 'Payakumbuh',
      destination: 'Bandung',
      duration: '1 tahun',
      text: 'Biaya hidup menjadi tantangan; saya belajar mengatur pengeluaran dan lebih mandiri.',
      rating: 4,
    },
    {
      id: 4,
      name: 'ROZAN ALBAYQI.S',
      origin: 'Pariaman',
      destination: 'Yogyakarta',
      duration: '4 tahun',
      text: 'Merantau memberi kesempatan mengenal budaya dan kebiasaan baru.',
      rating: 5,
    },
    {
      id: 5,
      name: 'NABILLA YUSNITA',
      origin: 'Solok',
      destination: 'Jakarta',
      duration: '5 tahun',
      text: 'Persaingan kerja cukup ketat, tetapi pengalaman ini meningkatkan kepercayaan diri.',
      rating: 3,
    },
    {
      id: 6,
      name: 'M. HAIKAL HADIAN',
      origin: 'Padang Panjang',
      destination: 'Medan',
      duration: '2 tahun',
      text: 'Saya belajar mengurus kebutuhan sehari-hari tanpa bergantung pada keluarga.',
      rating: 4,
    },
    {
      id: 7,
      name: 'RAUF MUHAMMAD AKBAR',
      origin: 'Pesisir Selatan',
      destination: 'Batam',
      duration: '3 tahun',
      text: 'Mencari tempat tinggal yang nyaman menjadi tantangan pada awal kedatangan.',
      rating: 5,
    },
    {
      id: 8,
      name: 'OLIVIA MARDIVA',
      origin: 'Agam',
      destination: 'Malang',
      duration: '1 tahun',
      text: 'Lingkungan kampus yang ramah membuat proses merantau terasa lebih mudah.',
      rating: 4,
    },
    {
      id: 9,
      name: 'MAIKEL MASRI',
      origin: 'Dharmasraya',
      destination: 'Jambi',
      duration: '2 tahun',
      text: 'Saya belajar menyesuaikan diri dengan bahasa dan kebiasaan masyarakat setempat.',
      rating: 5,
    },
    {
      id: 10,
      name: 'SANTI OLIVIA',
      origin: 'Tanah Datar',
      destination: 'Jakarta',
      duration: '3 tahun',
      text: 'Kemacetan membuat aktivitas harian perlu direncanakan dengan baik.',
      rating: 3,
    },
    {
      id: 11,
      name: 'VIRLY FERANI',
      origin: 'Pasaman',
      destination: 'Pekanbaru',
      duration: '6 tahun',
      text: 'Merantau mengajarkan saya disiplin, tanggung jawab, dan menghargai waktu.',
      rating: 4,
    },
    {
      id: 12,
      name: 'SYAM DZAKI RAHMAN',
      origin: 'Sawahlunto',
      destination: 'Padang',
      duration: '1 tahun',
      text: 'Walau tidak terlalu jauh, saya tetap belajar hidup lebih mandiri.',
      rating: 5,
    },
    {
      id: 13,
      name: 'SUHERLI TRININGSIH',
      origin: 'Solok Selatan',
      destination: 'Bandung',
      duration: '2 tahun',
      text: 'Perbedaan cuaca dan makanan membuat saya perlu waktu untuk beradaptasi.',
      rating: 4,
    },
    {
      id: 14,
      name: 'MUHAMMAD RADITYA YOSVIANSYAH',
      origin: 'Lima Puluh Kota',
      destination: 'Yogyakarta',
      duration: '3 tahun',
      text: 'Saya mendapat teman dari berbagai daerah dan belajar menghargai perbedaan.',
      rating: 5,
    },
    {
      id: 15,
      name: 'FRISKY MEHENDRA',
      origin: 'Mentawai',
      destination: 'Padang',
      duration: '2 tahun',
      text: 'Biaya perjalanan pulang ke kampung halaman terkadang cukup besar.',
      rating: 3,
    },
    {
      id: 16,
      name: 'ALYA ZHAFIRA',
      origin: 'Padang',
      destination: 'Surabaya',
      duration: '4 tahun',
      text: 'Bekerja sambil belajar membuat saya lebih terampil mengatur waktu.',
      rating: 4,
    },
    {
      id: 17,
      name: 'YURNALIS',
      origin: 'Bukittinggi',
      destination: 'Medan',
      duration: '3 tahun',
      text: 'Kegiatan sosial membantu saya menemukan teman dan komunitas baru.',
      rating: 5,
    },
    {
      id: 18,
      name: 'MUHAMMAD ASYRAFI HIDAYATULLAH',
      origin: 'Pariaman',
      destination: 'Jakarta',
      duration: '2 tahun',
      text: 'Tinggal jauh dari keluarga membuat saya lebih menghargai waktu bersama mereka.',
      rating: 4,
    },
    {
      id: 19,
      name: 'SILVA CLAUDYA PARAMITHA',
      origin: 'Payakumbuh',
      destination: 'Batam',
      duration: '1 tahun',
      text: 'Mencari pekerjaan pertama cukup menantang, tetapi memberi pengalaman berharga.',
      rating: 5,
    },
    {
      id: 20,
      name: 'SOFI KAMELIA PUTRI',
      origin: 'Agam',
      destination: 'Pekanbaru',
      duration: '5 tahun',
      text: 'Saya berkembang karena terbiasa menghadapi masalah dan mengambil keputusan sendiri.',
      rating: 3,
    },
    {
      id: 21,
      name: 'KEISHA AULIA AHMAD',
      origin: 'Padang Panjang',
      destination: 'Yogyakarta',
      duration: '2 tahun',
      text: 'Harga makanan dan kebutuhan harian perlu diperhitungkan dengan baik.',
      rating: 4,
    },
    {
      id: 22,
      name: 'RAFIF FEBRIAN',
      origin: 'Tanah Datar',
      destination: 'Malang',
      duration: '3 tahun',
      text: 'Suasana kota yang nyaman membantu saya lebih fokus pada pendidikan.',
      rating: 5,
    },
    {
      id: 23,
      name: 'CINDY AZZAHRA NAFISA',
      origin: 'Pesisir Selatan',
      destination: 'Jakarta',
      duration: '7 tahun',
      text: 'Merantau membuka peluang karier, meskipun ritme kerja cukup melelahkan.',
      rating: 4,
    },
    {
      id: 24,
      name: 'AHMAD RISKI YUSRA',
      origin: 'Pasaman Barat',
      destination: 'Medan',
      duration: '1 tahun',
      text: 'Saya sempat kesulitan memahami rute transportasi umum di kota tujuan.',
      rating: 5,
    },
    {
      id: 25,
      name: 'MELANI AMELIA PUTRI',
      origin: 'Dharmasraya',
      destination: 'Palembang',
      duration: '2 tahun',
      text: 'Bertemu orang dari latar berbeda membantu memperluas wawasan saya.',
      rating: 3,
    },
    {
      id: 26,
      name: 'RISMA CITRA LESTARI',
      origin: 'Solok Selatan',
      destination: 'Bandung',
      duration: '4 tahun',
      text: 'Saya belajar menjaga kesehatan dan mengatur jadwal di tengah kesibukan.',
      rating: 4,
    },
    {
      id: 27,
      name: 'AIDHIL SOPIAN PULUNGAN',
      origin: 'Sawahlunto',
      destination: 'Pekanbaru',
      duration: '3 tahun',
      text: 'Saya belajar mengelola penghasilan agar cukup untuk kebutuhan dan tabungan.',
      rating: 5,
    },
    {
      id: 28,
      name: 'CHAMELIA PUTRI',
      origin: 'Lima Puluh Kota',
      destination: 'Jakarta',
      duration: '1 tahun',
      text: 'Rekan kerja membantu saya mengenal lingkungan baru dengan lebih cepat.',
      rating: 4,
    },
    {
      id: 29,
      name: 'MUHAMMAD ARROFIQ',
      origin: 'Padang',
      destination: 'Makassar',
      duration: '2 tahun',
      text: 'Jarak dari keluarga menjadi tantangan, terutama saat hari besar.',
      rating: 5,
    },
    {
      id: 30,
      name: 'SAYYID AL MATIN',
      origin: 'Bukittinggi',
      destination: 'Surabaya',
      duration: '3 tahun',
      text: 'Saya menikmati kesempatan mencoba hal baru dan mengenal kuliner daerah lain.',
      rating: 3,
    },
    {
      id: 31,
      name: 'LEVRY ENDI',
      origin: 'Pariaman',
      destination: 'Batam',
      duration: '5 tahun',
      text: 'Kedisiplinan dan ketekunan membantu saya bertahan di perantauan.',
      rating: 4,
    },
  ];
  let realReviews = [];

function getAllReviews() {
  return [...exampleReviews, ...realReviews];
}
  const avatar = `
    <span class="avatar">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="14" r="10"></circle>
        <path d="M5 43v-5c0-10 8-15 19-15s19 5 19 15v5z"></path>
      </svg>
    </span>
  `;

  function fictionNote() {
    const note = document.createElement('p');
    note.className = 'review-note';
    note.textContent =
      'Berikut adalah beberapa pengalaman merantau dan ulasan';
    return note;
  }
function profile(review) {
  const element = document.createElement('div');
  element.className = 'profile';

<<<<<<< HEAD
 function profile(review) {
  const element = document.createElement('div');
  element.className = 'profile';

const colors = [
  '#6485A5',
  '#A4779B',
  '#6D9B83',
  '#C18B62',
  '#7889B8',
  '#B47777',
];

const colorIndex = (review.name || '')
  .split('')
  .reduce((total, char) => total + char.charCodeAt(0), 0) % colors.length;

  element.innerHTML = `
  ${review.isExample ? avatar : `<span class="avatar avatar-initial">${(review.name || '?').trim().charAt(0).toUpperCase()}</span>`}
  <div>
    <div class="name"></div>
    <div class="address"></div>
    <div class="stars"></div>
  </div>
`;

if (!review.isExample) {
  element.querySelector('.avatar-initial').style.setProperty(
    '--avatar-color',
    colors[colorIndex]
  );
}

  element.querySelector('.name').textContent = review.name;

  element.querySelector('.address').textContent =
    'Asal: ' + review.origin + ' · Tujuan: ' + review.destination;

  const stars = element.querySelector('.stars');

  if (Number.isFinite(Number(review.rating)) && review.rating !== null) {
    const rating = Number(review.rating);

    stars.textContent =
      '★'.repeat(rating) + '☆'.repeat(5 - rating);

    stars.setAttribute('aria-label', 'Rating ' + rating + ' dari 5');
  } else {
    stars.remove();
  }

  return element;
}

  function reviewCard(review, back = null) {
=======
  const avatarElement = document.createElement('span');
  avatarElement.className = 'avatar';

  if (review.photo) {
    const img = document.createElement('img');
    img.src = review.photo;
    img.alt = 'Foto profil ' + review.name;

    img.onerror = function () {
      this.style.display = 'none';
    };

    avatarElement.appendChild(img);
  } else {
    avatarElement.textContent = '👤';
  }

  const info = document.createElement('div');

  const name = document.createElement('div');
  name.className = 'name';
  name.textContent = review.name;

  const address = document.createElement('div');
  address.className = 'address';
  address.textContent =
    'Asal: ' + review.origin +
    ' · Tujuan: ' + review.destination;

  const stars = document.createElement('div');
  stars.className = 'stars';
  stars.textContent =
    '★'.repeat(review.rating) +
    '☆'.repeat(5 - review.rating);

  info.append(name, address, stars);
  element.append(avatarElement, info);

  return element;
}
    function reviewCard(review, back = null) {
>>>>>>> 6c0390961d154bcf8fa2e42246e52ae55191f19c
    const button = document.createElement('button');
    button.className = 'review';
    button.setAttribute(
      'aria-label',
      'Buka ulasan ' + review.id + ' dari ' + review.name,
    );
    button.append(profile(review));

    const duration = document.createElement('span');
    duration.className = 'tag review-duration';
    duration.textContent = 'Merantau ' + review.duration;
    button.append(duration);

    const paragraph = document.createElement('p');
    paragraph.textContent =
      review.text.length > 130
        ? review.text.slice(0, 130) + '…'
        : review.text;
    button.append(paragraph);

    button.insertAdjacentHTML(
      'beforeend',
      '<span class="read">Baca selengkapnya…</span>',
    );
    button.onclick = () => showReview(review, back);
    return button;
  }

  function showReview(review, back) {
    openModal(
      'Ulasan Pengalaman Merantau',
      (element) => {
        const card = document.createElement('div');
        card.className = 'review full-review';
        card.append(profile(review));

        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = 'Merantau ' + review.duration;
        card.append(tag);

        const paragraph = document.createElement('p');
        paragraph.textContent = review.text;
        paragraph.style.whiteSpace = 'pre-wrap';
        paragraph.style.overflowWrap = 'anywhere';
        card.append(paragraph);

        if (review.isExample) {
  element.append(fictionNote());
}

if (review.culture) {
  const culture = document.createElement('p');
  culture.textContent = 'Nilai Minangkabau yang diterapkan: ' + review.culture;
  card.append(culture);
}

element.append(
  card,
  makeButton('Kembali', closeModal),
);
      },
      back,
    );
  }

  function showAll() {
  const allReviews = getAllReviews().map((review) => ({
  ...review,
  isExample: review.isExample || exampleReviews.includes(review),
}));

  openModal('Semua Review Perantau', (element) => {
    const paragraph = document.createElement('p');
    paragraph.className = 'center';

    paragraph.textContent =
      'Menampilkan ' + allReviews.length +
      ' pengalaman merantau.';

    const list = document.createElement('div');
    list.className = 'review-list';

    allReviews.forEach((review) => {
      list.append(reviewCard(review, showAll));
    });

    element.append(paragraph);

    if (exampleReviews.length > 0) {
      element.append(fictionNote());
    }

    element.append(list);
  });
}

  document
  .getElementById('homeReviews')
  .append(
    ...exampleReviews.slice(0, 3).map((review) => ({
      ...review,
      isExample: true,
    })).map((review) => reviewCard(review))
  );
  document.getElementById('allReviews').onclick = showAll;
  document.getElementById('play').onclick = () => {
    openModal('Video Lentera Rantau', (element) => {
      const video = document.createElement('iframe');
      video.className = 'merantau-animation-frame';
      video.src = 'assets/vid_merantau_v3.mp4';
      video.title = 'Video animasi Merantau: sebelum berangkat';
      video.setAttribute('sandbox', 'allow-scripts');
      video.setAttribute('allow', 'autoplay');
      element.append(video);
    });
  };
  // Mengambil review dari Google Sheets melalui Apps Script
function loadGoogleReviews() {
  const scriptUrl =
    'https://script.google.com/macros/s/AKfycbxAnuFfNkuGCHt3pJ_sZzdLyLas1Hj76UF2nEDdRac9fgGQs8ccYeL9961bSrFMxT7v/exec';

  const callbackName = 'handleLenteraReviews';

  window[callbackName] = function (data) {
    if (!data || !data.success || !Array.isArray(data.reviews)) {
      console.error('Data review tidak dapat dimuat.');
      return;
    }

    realReviews = data.reviews.map((item, index) => ({
      id: 'google-' + index,
      name: item.name || 'Anonim',
      origin: item.origin || '-',
      destination: item.destination || '-',
      duration: item.duration || '-',
      text: item.experience || '',
      culture: item.culture || '',
      rating: null,
      isExample: false,
    }));

    // Tampilkan ulang tiga review pertama
    const container = document.getElementById('homeReviews');
    const allReviews = getAllReviews();

    container.replaceChildren(
      ...allReviews.slice(0, 3).map((review) => reviewCard(review))
    );
  };

  const script = document.createElement('script');
  script.src =
    scriptUrl + '?callback=' + callbackName;

  script.onerror = function () {
    console.error('Gagal menghubungkan website dengan Google Sheets.');
  };

  document.body.appendChild(script);
}

// Jalankan koneksi
loadGoogleReviews();
})();
