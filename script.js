// URL Google Form kuesioner.
const FORM_URL = 'https://forms.gle/C4ENimVNGsUhXQ8D6';
// Ganti placeholder dengan data survei dan video asli nanti.
const reviews = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  name: 'Nama',
  address: 'Alamat',
  rating: null,
  category: 'Kategori',
  text: '',
}));
const capitals = [
  { city: 'Banda Aceh', province: 'Aceh', lat: 5.55, lon: 95.32 },
  { city: 'Medan', province: 'Sumatera Utara', lat: 3.59, lon: 98.67 },
  { city: 'Padang', province: 'Sumatera Barat', lat: -0.95, lon: 100.35 },
  { city: 'Pekanbaru', province: 'Riau', lat: 0.51, lon: 101.45 },
  { city: 'Tanjungpinang', province: 'Kepulauan Riau', lat: 0.92, lon: 104.45 },
  { city: 'Jambi', province: 'Jambi', lat: -1.61, lon: 103.61 },
  { city: 'Palembang', province: 'Sumatera Selatan', lat: -2.99, lon: 104.76 },
  { city: 'Pangkalpinang', province: 'Kepulauan Bangka Belitung', lat: -2.13, lon: 106.11 },
  { city: 'Bengkulu', province: 'Bengkulu', lat: -3.8, lon: 102.27 },
  { city: 'Bandar Lampung', province: 'Lampung', lat: -5.43, lon: 105.26 },
  { city: 'Jakarta', province: 'DKI Jakarta', lat: -6.2, lon: 106.82 },
  { city: 'Serang', province: 'Banten', lat: -6.12, lon: 106.15 },
  { city: 'Bandung', province: 'Jawa Barat', lat: -6.91, lon: 107.61 },
  { city: 'Semarang', province: 'Jawa Tengah', lat: -6.97, lon: 110.42 },
  { city: 'Yogyakarta', province: 'DI Yogyakarta', lat: -7.8, lon: 110.36 },
  { city: 'Surabaya', province: 'Jawa Timur', lat: -7.25, lon: 112.75 },
  { city: 'Denpasar', province: 'Bali', lat: -8.65, lon: 115.22 },
  { city: 'Mataram', province: 'Nusa Tenggara Barat', lat: -8.58, lon: 116.11 },
  { city: 'Kupang', province: 'Nusa Tenggara Timur', lat: -10.18, lon: 123.61 },
  { city: 'Pontianak', province: 'Kalimantan Barat', lat: -0.02, lon: 109.34 },
  { city: 'Palangka Raya', province: 'Kalimantan Tengah', lat: -2.21, lon: 113.92 },
  { city: 'Banjarbaru', province: 'Kalimantan Selatan', lat: -3.44, lon: 114.83 },
  { city: 'Samarinda', province: 'Kalimantan Timur', lat: -0.5, lon: 117.15 },
  { city: 'Tanjung Selor', province: 'Kalimantan Utara', lat: 2.84, lon: 117.37 },
  { city: 'Manado', province: 'Sulawesi Utara', lat: 1.49, lon: 124.85 },
  { city: 'Gorontalo', province: 'Gorontalo', lat: 0.54, lon: 123.06 },
  { city: 'Palu', province: 'Sulawesi Tengah', lat: -0.9, lon: 119.87 },
  { city: 'Mamuju', province: 'Sulawesi Barat', lat: -2.67, lon: 118.89 },
  { city: 'Makassar', province: 'Sulawesi Selatan', lat: -5.14, lon: 119.41 },
  { city: 'Kendari', province: 'Sulawesi Tenggara', lat: -3.99, lon: 122.51 },
  { city: 'Ambon', province: 'Maluku', lat: -3.7, lon: 128.18 },
  { city: 'Sofifi', province: 'Maluku Utara', lat: 0.73, lon: 127.56 },
  { city: 'Jayapura', province: 'Papua', lat: -2.53, lon: 140.72 },
  { city: 'Manokwari', province: 'Papua Barat', lat: -0.86, lon: 134.06 },
  { city: 'Sorong', province: 'Papua Barat Daya', lat: -0.87, lon: 131.25 },
  { city: 'Nabire', province: 'Papua Tengah', lat: -3.36, lon: 135.5 },
  { city: 'Wamena', province: 'Papua Pegunungan', lat: -4.1, lon: 138.95 },
  { city: 'Merauke', province: 'Papua Selatan', lat: -8.49, lon: 140.4 },
];
const provincePopulation = {
  Aceh: [5715781, 5274871],
  'Sumatera Utara': [15762983, 14799361],
  'Sumatera Barat': [5887418, 5534472],
  Riau: [7258888, 6394087],
  'Kepulauan Riau': [2334574, 2064564],
  Jambi: [3906041, 3548228],
  'Sumatera Selatan': [9220462, 8467432],
  'Kepulauan Bangka Belitung': [1570074, 1455678],
  Bengkulu: [2155162, 2010670],
  Lampung: [9272142, 9007848],
  'DKI Jakarta': [10881514, 10562088],
  Banten: [13173618, 11904562],
  'Jawa Barat': [52211020, 48274162],
  'Jawa Tengah': [38649532, 36516035],
  'DI Yogyakarta': [3762541, 3668719],
  'Jawa Timur': [42226212, 40665696],
  Bali: [4404281, 4317404],
  'Nusa Tenggara Barat': [5820781, 5320092],
  'Nusa Tenggara Timur': [5804428, 5325566],
  'Kalimantan Barat': [5710902, 5414390],
  'Kalimantan Tengah': [2869076, 2669969],
  'Kalimantan Selatan': [4355278, 4073584],
  'Kalimantan Timur': [4194958, 3766039],
  'Kalimantan Utara': [786228, 701814],
  'Sulawesi Utara': [2665200, 2621923],
  'Sulawesi Tengah': [3272504, 2985734],
  'Sulawesi Selatan': [9632745, 9073509],
  'Sulawesi Tenggara': [2876526, 2624875],
  Gorontalo: [1263405, 1171681],
  'Sulawesi Barat': [1484768, 1419229],
  Maluku: [1961977, 1848923],
  'Maluku Utara': [1426571, 1282937],
  Papua: [1122097, null],
  'Papua Barat': [588491, null],
  'Papua Selatan': [588837, null],
  'Papua Tengah': [1384227, null],
  'Papua Barat Daya': [632788, null],
  'Papua Pegunungan': [1481059, null],
};
const diasporaByCity = {
  Medan: { level: 'high', count: 181403 },
  Pekanbaru: { level: 'high', count: 343121 },
  Jakarta: { level: 'high', count: 305538 },
  Bandung: { level: 'medium', count: 22033 },
  Surabaya: { level: 'low', count: null },
};
capitals.forEach((capital) => {
  const population = provincePopulation[capital.province];
  if (population) {
    [capital.dukcapil2026, capital.bps2020] = population;
  }
  capital.diaspora = diasporaByCity[capital.city] || null;
});
const $ = (id) => document.getElementById(id);
const modal = $('modal');
const content = $('modalContent');
let modalReturn = null;
const avatar = `
  <span class="avatar">
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="14" r="10"></circle>
      <path d="M5 43v-5c0-10 8-15 19-15s19 5 19 15v5z"></path>
    </svg>
  </span>
`;

function lines(n) {
  return (
    '<div class="lines" aria-label="Placeholder isi ulasan">' +
    Array.from(
      { length: n },
      (_, i) => `<i style="width:${i === n - 1 ? 65 : 100 - (i % 3) * 5}%"></i>`,
    ).join('') +
    '</div>'
  );
}

function profile(review) {
  const div = document.createElement('div');
  div.className = 'profile';
  div.innerHTML = `${avatar}
    <div>
      <div class="name"></div>
      <div class="address"></div>
      <div class="stars" aria-label="Rating belum tersedia">☆☆☆☆☆</div>
    </div>
  `;
  div.querySelector('.name').textContent = review.name;
  div.querySelector('.address').textContent = review.address;
  return div;
}

function openModal(title, build, back = null) {
  $('modalTitle').textContent = title;
  content.replaceChildren();
  modalReturn = back;
  build(content);

  if (!modal.open) {
    modal.showModal();
  } else {
    modal.scrollTop = 0;
    modal.animate(
      [
        { opacity: 0.5, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 220 },
    );
  }
}

function makeButton(label, fn, className = 'primary') {
  const button = document.createElement('button');
  button.className = className;
  button.textContent = label;
  button.onclick = fn;
  return button;
}

function reviewCard(review, back = null) {
  const button = document.createElement('button');
  button.className = 'review';
  button.setAttribute('aria-label', 'Buka ulasan ' + review.id);
  button.append(profile(review));

  if (review.text) {
    const paragraph = document.createElement('p');
    paragraph.textContent =
      review.text.length > 130
        ? review.text.slice(0, 130) + '…'
        : review.text;
    button.append(paragraph);
  } else {
    button.insertAdjacentHTML('beforeend', lines(4));
  }

  button.insertAdjacentHTML(
    'beforeend',
    '<span class="read">Baca selengkapnya…</span>',
  );
  button.onclick = () => showReview(review, back);
  return button;
}

function showReview(review, back) {
  openModal(
    'Ulasan Lengkap Perantau',
    (element) => {
      const card = document.createElement('div');
      card.className = 'review full-review';
      card.append(profile(review));

      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = review.category;
      card.append(tag);

      const paragraph = document.createElement('p');
      paragraph.textContent = review.text || 'Isi ulasan lengkap';
      paragraph.style.whiteSpace = 'pre-wrap';
      paragraph.style.overflowWrap = 'anywhere';
      card.append(paragraph);

      if (!review.text) {
        card.insertAdjacentHTML('beforeend', lines(10));
      }

      element.append(card, makeButton('Kembali', closeModal));
    },
    back,
  );
}

function showAll() {
  openModal('Semua Review Perantau', (element) => {
    const paragraph = document.createElement('p');
    paragraph.className = 'center';
    paragraph.textContent =
      'Cerita, pengalaman, dan semangat dari mereka yang sedang merantau';

    const list = document.createElement('div');
    list.className = 'review-list';
    reviews.forEach((review) => list.append(reviewCard(review, showAll)));

    const moreButton = makeButton('Muat lebih banyak review ⌄', () => {
      const message = document.createElement('p');
      message.className = 'center muted';
      message.textContent = 'Belum ada review tambahan.';
      const button = element.querySelector('.primary');
      button.replaceWith(message);
    });

    element.append(paragraph, list, moreButton);
  });
}

function closeModal() {
  if (modalReturn) {
    const back = modalReturn;
    modalReturn = null;
    back();
  } else {
    modal.close();
  }
}

modal.querySelector('.close').onclick = closeModal;
modal.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeModal();
});
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    const rect = modal.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      closeModal();
    }
  }
});
modal.addEventListener('close', () => {
  modalReturn = null;
});

reviews.slice(0, 3).forEach((review) => {
  $('homeReviews').append(reviewCard(review));
});
$('allReviews').onclick = showAll;

$('play').onclick = () => {
  openModal('Video Lentera Rantau', (element) => {
    const placeholder = document.createElement('div');
    placeholder.className = 'placeholder video';
    placeholder.innerHTML = '<span class="play">▶</span>';
    element.append(placeholder);

    const message = document.createElement('p');
    message.className = 'center muted';
    message.textContent = 'Video belum tersedia.';
    element.append(message);
  });
};

function showDetail(name = 'Nama Daerah', province = 'Nama Provinsi', back = null) {
  openModal(
    name,
    (element) => {
      const image = document.createElement('div');
      image.className = 'placeholder detail-image';
      image.textContent = 'Area gambar daerah';

      const subtitle = document.createElement('p');
      subtitle.className = 'center muted';
      subtitle.textContent = province;

      const tabs = document.createElement('div');
      tabs.className = 'tabs';
      const panel = document.createElement('div');
      const names = ['Informasi Umum', 'Komunitas', 'Panduan'];

      function render(index) {
        [...tabs.children].forEach((button, buttonIndex) => {
          button.classList.toggle('active', index === buttonIndex);
          button.setAttribute('aria-pressed', String(index === buttonIndex));
        });

        panel.innerHTML =
          '<h3>' +
          ['Informasi Daerah', 'Informasi Komunitas', 'Panduan Perantau'][
            index
          ] +
          '</h3>' +
          lines(4);

        if (index === 0) {
          panel.insertAdjacentHTML(
            'beforeend',
            '<h3>Data Perantau Minangkabau</h3><p>Total Penduduk —</p><p>Total Perantau —</p>',
          );
        }

        if (index !== 2) {
          panel.append(
            makeButton('Lihat Panduan Lengkap →', () => render(2)),
          );
        }
      }

      names.forEach((tabName, index) => {
        tabs.append(makeButton(tabName, () => render(index), ''));
      });
      element.append(image, subtitle, tabs, panel);
      render(0);
    },
    back,
  );
}
const capitalGrid = $('capitals');
const GEOJSON_URL =
  'https://raw.githubusercontent.com/dmxsan/indonesia-admin-boundaries/' +
  'v2026.06/processed-data/simplified/02-provinces/indonesia_provinces.geojson';
const GEOJSON_SOURCE = 'https://github.com/dmxsan/indonesia-admin-boundaries';
const provinceAliases = {
  daerahkhususjakarta: 'dkijakarta',
  daerahkhususibukotajakarta: 'dkijakarta',
  jakarta: 'dkijakarta',
  daerahistimewayogyakarta: 'diyogyakarta',
};
const provinceDataByName = new Map(
  capitals.map((capital) => [normalizeProvince(capital.province), capital]),
);
let leafletMap = null;
let provinceLayer = null;
let mapBounds = null;
let mapLoading = false;
let pendingCapital = null;
const capitalMarkers = new Map();

function normalizeProvince(name) {
  const normalized = String(name || '')
    .toLocaleLowerCase('id')
    .replace(/^provinsi\s+/, '')
    .replace(/[^a-z0-9]/g, '');
  return provinceAliases[normalized] || normalized;
}

function featureProvince(feature) {
  const properties = feature.properties || {};
  const values = Object.values(properties).filter(
    (value) => typeof value === 'string',
  );
  return (
    values
      .map((value) => provinceDataByName.get(normalizeProvince(value)))
      .find(Boolean) || null
  );
}

function formatPopulation(value) {
  return value == null
    ? 'Belum tersedia'
    : new Intl.NumberFormat('id-ID').format(value) + ' jiwa';
}

function dataCategory(level) {
  return level || 'unknown';
}

function makeCapitalPopup(capital) {
  const popup = document.createElement('div');
  popup.className = 'capital-popup';

  const title = document.createElement('strong');
  title.textContent = capital.city;
  popup.append(title);

  const province = document.createElement('p');
  province.textContent = 'Provinsi: ' + capital.province;
  popup.append(province);

  const currentPopulation = document.createElement('p');
  currentPopulation.textContent =
    'Penduduk provinsi (Dukcapil Semester I 2026): ' +
    formatPopulation(capital.dukcapil2026);
  popup.append(currentPopulation);

  const censusPopulation = document.createElement('p');
  censusPopulation.textContent =
    'Penduduk provinsi (BPS SP2020): ' +
    (capital.bps2020 == null
      ? 'Belum dirinci untuk provinsi hasil pemekaran'
      : formatPopulation(capital.bps2020));
  popup.append(censusPopulation);

  const diaspora = document.createElement('p');
  diaspora.className = 'popup-diaspora';
  if (capital.diaspora) {
    const names = { high: 'Tinggi', medium: 'Sedang', low: 'Rendah' };
    diaspora.textContent =
      'Konsentrasi perantau Minang: ' +
      names[capital.diaspora.level] +
      (capital.diaspora.count == null
        ? ''
        : ' (' + formatPopulation(capital.diaspora.count) + ', data 2010)');
  } else {
    diaspora.textContent =
      'Data konsentrasi perantau Minang: belum tersedia untuk kota ini.';
  }
  popup.append(diaspora);
  return popup;
}

function provinceStyle() {
  return {
    color: '#596d4d',
    weight: 0.85,
    opacity: 0.9,
    fillColor: '#c8d9b8',
    fillOpacity: 0.88,
  };
}

function showMapError(message) {
  const status = $('mapStatus');
  status.textContent = message;
  status.classList.add('map-status-error');
  status.hidden = false;
}

function focusCapital(capital) {
  if (!leafletMap || !capitalMarkers.has(capital.city)) {
    pendingCapital = capital;
    return;
  }

  const marker = capitalMarkers.get(capital.city);
  leafletMap.setView(
    marker.getLatLng(),
    Math.max(leafletMap.getZoom(), 7),
    { animate: true },
  );
  marker.openPopup();
}
async function initializeMap() {
  if (leafletMap && provinceLayer) {
    requestAnimationFrame(() => {
      leafletMap.invalidateSize();
      if (mapBounds) {
        leafletMap.fitBounds(mapBounds, { padding: [22, 22] });
      }
    });
    return;
  }
  if (mapLoading) {
    return;
  }

  mapLoading = true;
  if (!window.L) {
    showMapError(
      'Leaflet gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman.',
    );
    mapLoading = false;
    return;
  }

  if (!leafletMap) {
    leafletMap = L.map('leafletMap', {
      zoomControl: true,
      scrollWheelZoom: true,
      attributionControl: true,
      minZoom: 3,
      maxZoom: 12,
    });
    leafletMap.attributionControl.setPrefix('Leaflet');
    leafletMap.attributionControl.addAttribution(
      'Batas administrasi: <a href="' +
        GEOJSON_SOURCE +
        '" target="_blank" rel="noopener noreferrer">GeoJSON BIG 2026</a>',
    );
  }

  try {
    const response = await fetch(GEOJSON_URL);
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }

    const geojson = await response.json();
    if (
      geojson.type !== 'FeatureCollection' ||
      !Array.isArray(geojson.features)
    ) {
      throw new Error('Format GeoJSON tidak valid');
    }

    const matched = geojson.features
      .map((feature) => ({ feature, capital: featureProvince(feature) }))
      .filter((item) => item.capital);
    if (matched.length !== 38) {
      throw new Error(
        'GeoJSON memuat ' + matched.length + ' dari 38 provinsi yang dikenali',
      );
    }

    provinceLayer = L.geoJSON(
      {
        type: 'FeatureCollection',
        features: matched.map((item) => item.feature),
      },
      {
        style: provinceStyle,
        onEachFeature: (feature, layer) => {
          const capital = featureProvince(feature);
          layer.bindPopup(makeCapitalPopup(capital));
          layer.on({
            mouseover: () => layer.setStyle({ weight: 1.8, fillOpacity: 1 }),
            mouseout: () => provinceLayer.resetStyle(layer),
          });
        },
      },
    ).addTo(leafletMap);

    capitals.forEach((capital) => {
      const level = dataCategory(
        capital.diaspora && capital.diaspora.level,
      );
      const icon = L.divIcon({
        className: 'capital-marker-shell',
        html:
          '<span class="capital-marker-dot category-' +
          level +
          '"></span>',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });
      const marker = L.marker([capital.lat, capital.lon], {
        icon,
        title: capital.city,
        alt: capital.city,
      }).addTo(leafletMap);

      marker.bindTooltip(capital.city, {
        direction: 'top',
        offset: [0, -8],
        opacity: 0.96,
      });
      marker.bindPopup(makeCapitalPopup(capital));
      capitalMarkers.set(capital.city, marker);
    });

    mapBounds = provinceLayer.getBounds();
    requestAnimationFrame(() => {
      leafletMap.invalidateSize();
      leafletMap.fitBounds(mapBounds, { padding: [22, 22] });
    });
    $('mapStatus').hidden = true;

    if (pendingCapital) {
      const capital = pendingCapital;
      pendingCapital = null;
      focusCapital(capital);
    }
  } catch (error) {
    showMapError(
      'Peta tidak dapat dimuat: ' +
        error.message +
        '. Pastikan jaringan internet aktif dan sumber GeoJSON dapat diakses.',
    );
  } finally {
    mapLoading = false;
  }
}
function renderCapitals(query = '') {
  const normalizedQuery = query.trim().toLocaleLowerCase('id');
  capitalGrid.replaceChildren();
  const matches = capitals.filter(
    (capital) =>
      !normalizedQuery ||
      (capital.city + ' ' + capital.province)
        .toLocaleLowerCase('id')
        .includes(normalizedQuery),
  );

  if (!matches.length) {
    capitalGrid.textContent = 'Ibu kota tidak ditemukan.';
    return;
  }

  matches.forEach((capital) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'capital-item';

    const marker = document.createElement('span');
    marker.className =
      'capital-color category-' +
      dataCategory(capital.diaspora && capital.diaspora.level);
    marker.setAttribute('aria-hidden', 'true');

    const city = document.createElement('span');
    city.className = 'capital-item-city';
    city.textContent = capital.city;

    const province = document.createElement('span');
    province.className = 'capital-item-province';
    province.textContent = capital.province;

    button.append(marker, city, province);
    button.onclick = () => focusCapital(capital);
    capitalGrid.append(button);
  });
}

function renderLegend() {
  const entries = [
    ['high', 'Tinggi'],
    ['medium', 'Sedang'],
    ['low', 'Rendah'],
    ['unknown', 'Data belum tersedia'],
  ];
  const legend = $('populationLegend');
  legend.replaceChildren();

  entries.forEach(([level, label]) => {
    const item = document.createElement('span');
    item.className = 'legend-item';

    const dot = document.createElement('i');
    dot.className = 'capital-color category-' + level;
    dot.setAttribute('aria-hidden', 'true');

    item.append(dot, document.createTextNode(label));
    legend.append(item);
  });
}

renderLegend();
renderCapitals();
$('capitalFilter').addEventListener('input', (event) => {
  renderCapitals(event.target.value);
});
$('fitMap').onclick = () => {
  if (leafletMap && mapBounds) {
    leafletMap.fitBounds(mapBounds, { padding: [22, 22] });
  }
};

function showSearch(initial = '') {
  openModal('Cari Ibu Kota Provinsi', (element) => {
    const input = document.createElement('input');
    input.className = 'search-input';
    input.placeholder = 'Cari ibu kota atau provinsi...';
    input.setAttribute('aria-label', 'Cari ibu kota atau provinsi');
    input.value = initial;

    const results = document.createElement('div');
    results.className = 'results';

    function render() {
      results.replaceChildren();
      const query = input.value.trim().toLocaleLowerCase('id');
      const matches = capitals.filter(
        (capital) =>
          !query ||
          (capital.city + ' ' + capital.province)
            .toLocaleLowerCase('id')
            .includes(query),
      );

      if (!matches.length) {
        results.textContent = 'Ibu kota tidak ditemukan.';
        return;
      }

      matches.forEach((capital) => {
        const button = makeButton(
          '⌖ ' + capital.city + ' — ' + capital.province,
          () => {
            location.hash = 'peta';
            closeModal();
            focusCapital(capital);
          },
          'result',
        );
        results.append(button);
      });
    }

    input.oninput = render;
    element.append(input, results);
    render();
    requestAnimationFrame(() => input.focus());
  });
}

$('search').onclick = () => {
  location.hash = 'peta';
  showSearch();
};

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

  $('tipGroups').append(heading, grid);
});

$('formLink').onclick = () => {
  if (FORM_URL) {
    window.open(FORM_URL, '_blank', 'noopener,noreferrer');
  } else {
    openModal('Kuesioner', (element) => {
      element.textContent = 'Link Google Form belum tersedia.';
    });
  }
};

function route() {
  const id = location.hash.slice(1);
  const page = ['home', 'peta', 'tips', 'quiz'].includes(id) ? id : 'home';
  document.querySelectorAll('.page').forEach((section) => {
    section.hidden = section.id !== page;
  });
  document.querySelectorAll('nav a').forEach((link) => {
    if (link.hash === '#' + page) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  if (page === 'peta') {
    requestAnimationFrame(initializeMap);
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
