(() => {
  const $ = (id) => document.getElementById(id);
  const { openModal, makeButton } = window.LenteraCommon;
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
  const minangPopulationByProvince = {
    'Sumatera Barat': { count: 4281439, nationalShare: 0.662483232660958 },
    Riau: { count: 624145, nationalShare: 0.0965763140031129 },
    'Sumatera Utara': { count: 345403, nationalShare: 0.0534455111963041 },
    'DKI Jakarta': { count: 305538, nationalShare: 0.0472770491238198 },
    'Jawa Barat': { count: 202203, nationalShare: 0.0312876341561199 },
    Jambi: { count: 168947, nationalShare: 0.0261418076278492 },
    'Kepulauan Riau': { count: 156770, nationalShare: 0.0242576144105424 },
    Banten: { count: 86217, nationalShare: 0.01334068215624 },
    Bengkulu: { count: 73333, nationalShare: 0.0113470921577362 },
    'Sumatera Selatan': { count: 69996, nationalShare: 0.0108307455398375 },
    Lampung: { count: 69884, nationalShare: 0.0108134153567776 },
  };
  const minangPopulationOtherProvinces = 78838;
  const diasporaByCity = {
    Medan: { level: 'high', count: 181403 },
    Pekanbaru: { level: 'high', count: 343121 },
    Jakarta: { level: 'high', count: 305538 },
    Bandung: { level: 'medium', count: 22033 },
    Surabaya: { level: 'low', count: null },
  };
  const featuredProvinces = [
    'Jawa Barat',
    'Jawa Timur',
    'Jawa Tengah',
    'Sumatera Utara',
    'Banten',
  ];
  const featuredProvinceOrder = new Map(
    featuredProvinces.map((province, index) => [province, index]),
  );
  const provinceProfiles = {
    Aceh: {
      overview:
        'Berada di ujung barat laut Sumatra dan dikenal sebagai Serambi Mekkah. Aceh memiliki sejarah Kesultanan Aceh, tradisi Islam yang kuat, serta budaya maritim dan perdagangan.',
      ethnicity: 'Aceh, Gayo, Alas, Aneuk Jamee, Tamiang',
      attire: 'Ulee Balang; pakaian adat Gayo (kerawang Gayo).',
      food: 'Mi Aceh, kuah pliek u, ayam tangkap',
      tourism: 'Masjid Raya Baiturrahman, Pulau Weh/Sabang, Pantai Lampuuk',
    },
    'Sumatera Utara': {
      overview:
        'Terletak di bagian utara Pulau Sumatra. Wilayah ini memiliki Danau Toba dan kawasan pegunungan, serta dikenal dengan keragaman masyarakat Batak dan Melayu.',
      ethnicity: 'Batak Toba, Karo, Mandailing, Simalungun, Pakpak, Nias, Melayu',
      attire:
        'Ulos Batak; pakaian adat Melayu seperti teluk belanga dan kebaya labuh.',
      food: 'Arsik, naniura, mi gomak, bika ambon',
      tourism: 'Danau Toba, Pulau Samosir, Bukit Lawang',
    },
    'Sumatera Barat': {
      overview:
        'Berada di pesisir barat Sumatra. Daerah ini dikenal dengan budaya Minangkabau, tradisi merantau, rumah gadang, dan sistem kekerabatan matrilineal.',
      ethnicity: 'Minangkabau, Mentawai, Mandailing, suku pesisir',
      attire: 'Bundo Kanduang (Minangkabau) dengan tingkuluak; pakaian adat Mentawai.',
      food: 'Rendang, sate Padang, dendeng balado, itiak lado mudo',
      tourism: 'Jam Gadang, Lembah Harau, Danau Maninjau, Kepulauan Mentawai',
    },
    Riau: {
      overview:
        'Terletak di bagian tengah timur Sumatra dan memiliki wilayah pesisir serta kawasan sungai. Budaya Melayu sangat berpengaruh dalam adat, bahasa, dan kesenian daerah.',
      ethnicity: 'Melayu Riau, Sakai, Talang Mamak, Akit, Bonai',
      attire: 'Teluk belanga dan baju kurung Melayu Riau.',
      food: 'Gulai ikan patin, asam pedas baung, mie sagu, bolu kemojo',
      tourism: 'Istana Siak, Candi Muara Takus, Taman Nasional Tesso Nilo',
    },
    Jambi: {
      overview:
        'Berada di bagian tengah Sumatra, dengan bentang alam hutan, sungai, dan pegunungan Kerinci. Jambi memiliki jejak sejarah Melayu dan peninggalan kompleks percandian Muaro Jambi.',
      ethnicity: 'Melayu Jambi, Kerinci, Batin, Anak Dalam/Orang Rimba, Penghulu',
      attire: 'Baju kurung tanggung dan penutup kepala lacak (Melayu Jambi).',
      food: 'Tempoyak, gulai tepek ikan, nasi gemuk',
      tourism: 'Candi Muaro Jambi, Gunung Kerinci, Danau Gunung Tujuh',
    },
    'Sumatera Selatan': {
      overview:
        'Terletak di bagian selatan Sumatra dan dilalui Sungai Musi. Palembang pernah menjadi pusat penting Kerajaan Sriwijaya dan dikenal sebagai kota budaya sungai.',
      ethnicity: 'Melayu Palembang, Ogan, Komering, Musi, Pasemah, Semendo',
      attire: 'Aesan Gede dan Aesan Paksangko (Palembang).',
      food: 'Pempek, tekwan, model, pindang patin',
      tourism: 'Jembatan Ampera, Benteng Kuto Besak, Danau Ranau',
    },
    Bengkulu: {
      overview:
        'Berada di pesisir barat daya Sumatra. Bengkulu memiliki sejarah kolonial, budaya masyarakat Rejang dan Serawai, serta kawasan pesisir yang panjang.',
      ethnicity: 'Rejang, Serawai, Melayu Bengkulu, Lembak, Enggano',
      attire: 'Rejang: busana adat dengan kain songket; Melayu Bengkulu: baju kurung.',
      food: "Pendap, bagar hiu, lemea, gulai kemba'ang",
      tourism: 'Benteng Marlborough, Pantai Panjang, Pulau Tikus',
    },
    Lampung: {
      overview:
        'Terletak di ujung tenggara Pulau Sumatra. Lampung dikenal sebagai gerbang Sumatra dari Jawa, dengan adat Saibatin dan Pepadun serta tradisi kain tapis.',
      ethnicity: 'Lampung Pepadun, Lampung Saibatin, Jawa, Sunda, Semendo',
      attire:
        'Busana adat Lampung Pepadun dan Saibatin, dilengkapi siger dan kain tapis.',
      food: 'Seruit, tempoyak, gulai taboh, sekubal',
      tourism: 'Taman Nasional Way Kambas, Teluk Kiluan, Pahawang',
    },
    'Kepulauan Bangka Belitung': {
      overview:
        'Provinsi kepulauan di timur Sumatra yang terdiri atas Pulau Bangka dan Belitung serta pulau-pulau kecil. Daerah ini dikenal dengan sejarah pertambangan timah dan pantai granit.',
      ethnicity: 'Melayu Bangka, Melayu Belitung, Tionghoa, Sawang',
      attire:
        'Busana pengantin adat Melayu Bangka-Belitung, sering memakai kain cual.',
      food: 'Lempah kuning, mie koba, rusip, otak-otak',
      tourism: 'Pantai Tanjung Tinggi, Pantai Parai Tenggiri, Museum Timah',
    },
    'Kepulauan Riau': {
      overview:
        'Provinsi kepulauan di bagian timur Sumatra, terdiri atas banyak pulau termasuk Batam, Bintan, dan Karimun. Budaya Melayu pesisir dan tradisi bahari sangat menonjol.',
      ethnicity: 'Melayu, Bugis, Jawa, Tionghoa, Orang Laut',
      attire: 'Teluk belanga dan kebaya labuh (Melayu Kepulauan Riau).',
      food: 'Gonggong, mie tarempa, otak-otak, lakse',
      tourism: 'Pulau Penyengat, Pantai Trikora, kawasan wisata Lagoi',
    },
    'DKI Jakarta': {
      overview:
        'Wilayah ibu kota Indonesia di Pulau Jawa. Jakarta tumbuh sebagai pusat perdagangan dan pemerintahan, dengan budaya Betawi yang terbentuk dari pertemuan beragam masyarakat.',
      ethnicity: 'Betawi, Jawa, Sunda, Tionghoa, Minangkabau, Batak',
      attire: 'Sadariah dan kebaya encim (Betawi); juga baju demang untuk pria.',
      food: 'Kerak telor, soto Betawi, nasi uduk, asinan Betawi',
      tourism: 'Monas, Kota Tua, Kepulauan Seribu',
    },
    'Jawa Barat': {
      overview:
        'Terletak di bagian barat Pulau Jawa. Jawa Barat dikenal dengan budaya Sunda, kesenian angklung dan wayang golek, serta kawasan pegunungan dan perkebunan.',
      ethnicity: 'Sunda, Cirebon, Betawi (sebagian wilayah), Jawa',
      attire: 'Kebaya Sunda dan pangsi Sunda.',
      food: 'Nasi timbel, karedok, batagor, tutug oncom',
      tourism: 'Kawah Putih, Tangkuban Perahu, Pangandaran',
    },
    'Jawa Tengah': {
      overview:
        'Berada di bagian tengah Pulau Jawa. Jawa Tengah dikenal sebagai pusat kebudayaan Jawa, batik, keraton, seni wayang, dan peninggalan candi-candi besar.',
      ethnicity: 'Jawa, Samin, Karimun (komunitas lokal), Tionghoa',
      attire: 'Jawi Jangkep untuk pria dan kebaya Jawa untuk perempuan.',
      food: 'Lumpia Semarang, soto Kudus, nasi liwet, getuk',
      tourism: 'Candi Borobudur, Dataran Tinggi Dieng, Kota Lama Semarang',
    },
    'DI Yogyakarta': {
      overview:
        'Provinsi di bagian selatan-tengah Pulau Jawa yang memiliki status daerah istimewa. Yogyakarta dikenal sebagai pusat kebudayaan Jawa dan memiliki Kesultanan Yogyakarta.',
      ethnicity: 'Jawa, termasuk masyarakat budaya Mataram; komunitas pendatang',
      attire: 'Surjan dan kebaya gaya Yogyakarta; busana adat keraton.',
      food: 'Gudeg, sate klathak, bakpia, geplak',
      tourism: 'Keraton Yogyakarta, Candi Prambanan, Pantai Parangtritis',
    },
    'Jawa Timur': {
      overview:
        'Terletak di bagian timur Pulau Jawa. Provinsi ini memiliki budaya Arek, Mataraman, Madura, Osing, dan Tengger, serta sejarah kerajaan-kerajaan besar.',
      ethnicity: 'Jawa, Madura, Osing, Tengger, Bawean, Samin',
      attire:
        'Pesa’an (Madura), kebaya rancongan, serta busana Mataraman/Jawa Timur.',
      food: 'Rawon, rujak cingur, lontong balap, sate Madura',
      tourism: 'Gunung Bromo, Kawah Ijen, Taman Nasional Baluran',
    },
    Banten: {
      overview:
        'Berada di ujung barat Pulau Jawa. Banten memiliki sejarah Kesultanan Banten, tradisi masyarakat Baduy, serta budaya Sunda Banten dan pesisir.',
      ethnicity: 'Sunda Banten, Baduy/Kanekes, Jawa, Betawi, Tionghoa Benteng',
      attire: 'Baju pangsi Baduy dan busana adat pengantin Banten.',
      food: 'Sate bandeng, rabeg, angeun lada, jojorong',
      tourism: 'Taman Nasional Ujung Kulon, Pantai Anyer, Kampung Baduy',
    },
    Bali: {
      overview:
        'Pulau di sebelah timur Jawa yang dikenal sebagai destinasi wisata budaya dan alam. Bali memiliki tradisi Hindu Bali, seni tari, ukiran, pura, dan upacara adat.',
      ethnicity: 'Bali Aga, Bali Majapahit, Jawa dan komunitas pendatang',
      attire: 'Payas Agung dan Payas Madya (Bali).',
      food: 'Ayam betutu, sate lilit, lawar, serombotan',
      tourism: 'Pura Tanah Lot, Ubud, Nusa Penida, Gunung Batur',
    },
    'Nusa Tenggara Barat': {
      overview:
        'Provinsi kepulauan di sebelah timur Bali, meliputi Pulau Lombok dan Sumbawa. Wilayah ini dikenal dengan budaya Sasak, Samawa, dan Mbojo serta lanskap gunung dan pantai.',
      ethnicity: 'Sasak, Samawa, Mbojo/Bima, Dompu',
      attire:
        'Busana adat Lambung (perempuan Sasak) dan Pegon (laki-laki Sasak); busana adat Bima.',
      food: 'Ayam taliwang, plecing kangkung, sate rembiga, beberuk',
      tourism: 'Gunung Rinjani, Gili Trawangan, Pantai Kuta Mandalika',
    },
    'Nusa Tenggara Timur': {
      overview:
        'Provinsi kepulauan di tenggara Indonesia yang terdiri atas banyak pulau. Nusa Tenggara Timur memiliki keragaman bahasa dan adat, serta terkenal dengan tenun ikat dan budaya megalitik.',
      ethnicity: 'Atoni/Dawan, Manggarai, Sumba, Ende-Lio, Sabu, Rote, Lamaholot',
      attire:
        'Busana adat Nusa Tenggara Timur sangat beragam; contoh: kain tenun ikat Sumba, Rote, dan Timor.',
      food: 'Se’i, jagung bose, rumpu rampe, jagung titi',
      tourism: 'Taman Nasional Komodo, Danau Kelimutu, Pulau Padar',
    },
    'Kalimantan Barat': {
      overview:
        'Terletak di bagian barat Pulau Kalimantan. Wilayah ini memiliki keragaman masyarakat Dayak dan Melayu, hutan tropis, serta jalur sungai besar.',
      ethnicity: 'Dayak (beragam subkelompok), Melayu, Tionghoa',
      attire:
        'King Baba (pria) dan King Bibinge (perempuan) dalam tradisi Dayak; busana Melayu setempat.',
      food: 'Bubur pedas, pengkang, chai kue, sotong pangkong',
      tourism: 'Tugu Khatulistiwa, Taman Nasional Danau Sentarum, Singkawang',
    },
    'Kalimantan Tengah': {
      overview:
        'Berada di bagian tengah Pulau Kalimantan. Daerah ini dikenal dengan budaya Dayak, rumah betang, Sungai Kahayan, dan kawasan hutan rawa gambut.',
      ethnicity: 'Dayak Ngaju, Ot Danum, Ma’anyan, Dusun, Melayu',
      attire:
        'Busana adat Dayak dengan rompi dan hiasan manik; variasi tiap subkelompok.',
      food: 'Juhu singkah/umbut rotan, kalumpe, wadi',
      tourism: 'Taman Nasional Tanjung Puting, Bukit Tangkiling, Sebangau',
    },
    'Kalimantan Selatan': {
      overview:
        'Terletak di bagian tenggara Pulau Kalimantan. Masyarakat Banjar memiliki tradisi sungai yang kuat, pasar terapung, seni sasirangan, dan warisan Kesultanan Banjar.',
      ethnicity: 'Banjar, Dayak Meratus, Bakumpai, Bugis',
      attire:
        'Busana adat Banjar, termasuk Baamar Galung Pancar Matahari untuk pengantin.',
      food: 'Soto Banjar, ketupat Kandangan, ikan patin baubar',
      tourism: 'Pasar Terapung Lok Baintan, Loksado, Tahura Sultan Adam',
    },
    'Kalimantan Timur': {
      overview:
        'Berada di bagian timur Pulau Kalimantan. Provinsi ini memiliki kawasan pesisir, hutan tropis, serta keragaman budaya Kutai, Paser, dan Dayak.',
      ethnicity: 'Kutai, Paser, Berau, Dayak (Kenyah, Benuaq), Bugis',
      attire:
        'Ta’a (perempuan) dan Sapei Sapaq (laki-laki) pada sebagian masyarakat Dayak Kenyah; busana Kutai.',
      food: 'Ayam cincane, nasi bekepor, amplang',
      tourism: 'Kepulauan Derawan, Labuan Cermin, Taman Nasional Kutai',
    },
    'Kalimantan Utara': {
      overview:
        'Provinsi paling utara di Pulau Kalimantan. Wilayahnya berbatasan dengan Malaysia dan memiliki hutan, sungai, pesisir, serta masyarakat Tidung dan kelompok Dayak.',
      ethnicity: 'Tidung, Bulungan, Dayak (Kenyah, Lundayeh), Bugis',
      attire:
        'Ta’a dan Sapei Sapaq pada sebagian masyarakat Dayak; busana adat Tidung.',
      food: 'Nasi subut, lawa, kepiting soka',
      tourism: 'Hutan Lindung Sungai Sesayap, Pantai Amal, Air Terjun Long Pin',
    },
    'Sulawesi Utara': {
      overview:
        'Terletak di ujung utara Pulau Sulawesi. Daerah ini dikenal dengan budaya Minahasa, Sangihe, Talaud, dan Bolaang Mongondow serta wisata bahari.',
      ethnicity: 'Minahasa, Sangir, Talaud, Bolaang Mongondow, Gorontalo',
      attire:
        'Laku tepu (Sangihe) dan busana adat Minahasa seperti baju karai.',
      food: 'Tinutuan, cakalang fufu, panada, rica-rica',
      tourism: 'Taman Laut Bunaken, Danau Tondano, Pulau Lihaga',
    },
    'Sulawesi Tengah': {
      overview:
        'Berada di bagian tengah Pulau Sulawesi. Provinsi ini memiliki keragaman kelompok etnis seperti Kaili, Pamona, Mori, dan Banggai, serta alam danau dan kepulauan.',
      ethnicity: 'Kaili, Pamona, Mori, Banggai, Saluan, Tolitoli',
      attire:
        'Busana adat Kaili dan berbagai busana tradisional kelompok Pamona, Mori, dan lainnya.',
      food: 'Kaledo, uta dada, duo sale, lalampa',
      tourism: 'Kepulauan Togean, Danau Poso, Taman Nasional Lore Lindu',
    },
    'Sulawesi Selatan': {
      overview:
        'Terletak di bagian selatan Pulau Sulawesi. Sulawesi Selatan dikenal dengan budaya Bugis, Makassar, dan Toraja, tradisi pelaut, rumah adat, serta warisan kerajaan.',
      ethnicity: 'Bugis, Makassar, Toraja, Mandar, Duri',
      attire:
        'Baju bodo (perempuan Bugis/Makassar) dan jas tutu (laki-laki); busana adat Toraja.',
      food: 'Coto Makassar, pallubasa, konro, kapurung',
      tourism: 'Tana Toraja, Pantai Losari, Taman Nasional Bantimurung',
    },
    'Sulawesi Tenggara': {
      overview:
        'Berada di bagian tenggara Pulau Sulawesi dan mencakup Kepulauan Wakatobi. Wilayah ini memiliki budaya Tolaki, Buton, Muna, dan tradisi bahari.',
      ethnicity: 'Tolaki, Buton, Muna, Wakatobi, Moronene',
      attire:
        'Busana adat Tolaki (babu ngawi untuk perempuan dan babu nggawi langgai untuk pria); variasi Buton dan Muna.',
      food: 'Sinonggi, kasoami, lapa-lapa, ikan parende',
      tourism: 'Wakatobi, Benteng Keraton Buton, Pulau Labengki',
    },
    Gorontalo: {
      overview:
        'Terletak di bagian utara Teluk Tomini. Gorontalo dikenal dengan adat yang dipengaruhi nilai Islam, rumah adat, tradisi lisan, serta kawasan laut yang kaya.',
      ethnicity: 'Gorontalo, Suwawa, Atinggola, Bolango',
      attire:
        'Busana adat Gorontalo, antara lain bili’u untuk pengantin perempuan dan paluwala untuk pria.',
      food: 'Binte biluhuta, ilabulo, bilenthango',
      tourism: 'Taman Laut Olele, Benteng Otanaha, Pulau Saronde',
    },
    'Sulawesi Barat': {
      overview:
        'Berada di pesisir barat Pulau Sulawesi. Masyarakat Mandar dikenal dengan tradisi pelaut, perahu sandeq, tenun, dan budaya pesisir.',
      ethnicity: 'Mandar, Mamasa, Mamuju, Pattae',
      attire: 'Busana adat Mandar dengan sarung sutra/sambit dan baju adat setempat.',
      food: 'Jepa, bau peapi, loka anjoroi, sokkol',
      tourism: 'Pantai Manakarra, Pantai Dato, Puncak Mambulilling',
    },
    Maluku: {
      overview:
        'Provinsi kepulauan di kawasan timur Indonesia. Maluku memiliki sejarah rempah-rempah dunia, budaya pela-gandong, tradisi pela, dan kehidupan masyarakat kepulauan.',
      ethnicity: 'Ambon, Seram, Kei, Buru, Tanimbar, Aru',
      attire: 'Baju cele (Maluku) dan kain salele.',
      food: 'Papeda, ikan kuah kuning, kohu-kohu, bagea',
      tourism: 'Pantai Ora, Banda Neira, Pantai Natsepa',
    },
    'Maluku Utara': {
      overview:
        'Provinsi kepulauan di utara Maluku. Wilayah ini memiliki sejarah Kesultanan Ternate dan Tidore serta peran penting dalam perdagangan rempah-rempah.',
      ethnicity: 'Ternate, Tidore, Tobelo, Galela, Sahu, Makian',
      attire: 'Manteren Lamo (pria) dan Kimun Gia (perempuan) dalam tradisi Ternate.',
      food: 'Gohu ikan, papeda, sagu lempeng, ikan kuah pala',
      tourism: 'Gunung Gamalama, Pulau Maitara, Kepulauan Morotai',
    },
    Papua: {
      overview:
        'Terletak di bagian utara Pulau Papua. Provinsi ini memiliki pesisir Teluk Cenderawasih, Danau Sentani, serta keragaman masyarakat adat Papua.',
      ethnicity: 'Sentani, Biak, Yapen, Waropen, Mamberamo, Tobati-Enggros',
      attire:
        'Busana adat Papua sangat beragam; koteka dan rok rumbai merupakan bentuk tradisional di sejumlah komunitas, bukan pakaian semua warga Papua.',
      food: 'Papeda, ikan kuah kuning, sagu lempeng',
      tourism: 'Danau Sentani, Pantai Base-G, Teluk Youtefa',
    },
    'Papua Barat': {
      overview:
        'Berada di bagian barat Semenanjung Kepala Burung Papua. Wilayah ini dikenal dengan pegunungan Arfak, teluk, hutan, dan keragaman masyarakat adat Papua Barat.',
      ethnicity: 'Arfak (Hatam, Meyah, Sougb), Moskona, Wamesa',
      attire:
        'Busana adat Arfak, termasuk kain penutup tubuh tradisional dan aksesori khas kelompok setempat.',
      food: 'Ikan bakar Manokwari, papeda, sagu lempeng',
      tourism: 'Pegunungan Arfak, Teluk Doreri, Pantai Pasir Putih',
    },
    'Papua Selatan': {
      overview:
        'Provinsi di bagian selatan Pulau Papua. Wilayahnya didominasi dataran rendah, rawa, sungai, dan kawasan budaya masyarakat Marind serta Asmat.',
      ethnicity: 'Marind, Asmat, Muyu, Mandobo, Yei',
      attire:
        'Busana adat Marind dan Asmat dengan hiasan serat alam, manik, serta ukiran; bentuknya berbeda antar komunitas.',
      food: 'Sagu sep, papeda, ikan kuah kuning, ulat sagu (tradisi kuliner setempat)',
      tourism:
        'Taman Nasional Wasur, Taman Nasional Lorentz (bagian selatan), Pantai Lampu Satu',
    },
    'Papua Tengah': {
      overview:
        'Terletak di bagian tengah Pulau Papua. Provinsi ini memiliki pegunungan tinggi, dataran danau, serta masyarakat adat seperti Mee, Moni, Amungme, dan Kamoro.',
      ethnicity: 'Mee, Moni, Amungme, Kamoro, Wolani, Lani (sebagian wilayah)',
      attire:
        'Busana adat Mee, Kamoro, Amungme, dan kelompok lain beragam; penggunaan aksesori dan bahan alam berbeda menurut komunitas.',
      food: 'Ubi bakar, papeda, sagu, keladi',
      tourism:
        'Danau Paniai, Puncak Carstensz/Piramida Carstensz, kawasan pesisir Mimika',
    },
    'Papua Pegunungan': {
      overview:
        'Provinsi pegunungan di pedalaman Papua. Wilayah ini dikenal dengan Lembah Baliem, kehidupan masyarakat Dani/Hubula, Lani, Yali, dan tradisi bakar batu.',
      ethnicity: 'Dani/Hubula, Lani, Yali, Nduga, Ngalum',
      attire:
        'Busana tradisional Dani/Hubula, Lani, Yali, dan Nduga; koteka pada laki-laki merupakan tradisi sebagian komunitas.',
      food: 'Udang selingkuh, hipere (ubi jalar), bakar batu',
      tourism: 'Lembah Baliem, Danau Habema, Pegunungan Jayawijaya',
    },
    'Papua Barat Daya': {
      overview:
        'Provinsi di bagian barat daya Papua, mencakup kawasan kepulauan Raja Ampat. Wilayah ini terkenal dengan keanekaragaman hayati laut dan budaya masyarakat pesisir serta pulau.',
      ethnicity: 'Moi, Maybrat, Tehit, Maya, Abun, Matbat',
      attire:
        'Busana adat Moi, Maybrat, Tehit, Maya, dan kelompok lain; kain dan aksesori tradisional berbeda menurut komunitas.',
      food: 'Papeda, ikan kuah kuning, sagu, ikan bakar',
      tourism: 'Raja Ampat, Piaynemo, Wayag, Pulau Misool',
    },
  };

  capitals.forEach((capital) => {
    const population = provincePopulation[capital.province];
    if (population) {
      [capital.dukcapil2026, capital.bps2020] = population;
    }
    capital.diaspora = diasporaByCity[capital.city] || null;
    capital.profile = provinceProfiles[capital.province];
  });

  const capitalGrid = $('capitals');
  const geojsonUrl =
    'https://raw.githubusercontent.com/dmxsan/indonesia-admin-boundaries/' +
    'v2026.06/processed-data/simplified/02-provinces/indonesia_provinces.geojson';
  const geojsonSource =
    'https://github.com/dmxsan/indonesia-admin-boundaries';
  const provinceAliases = {
    daerahkhususjakarta: 'dkijakarta',
    daerahkhususibukotajakarta: 'dkijakarta',
    jakarta: 'dkijakarta',
    daerahistimewayogyakarta: 'diyogyakarta',
  };
  const capitalByProvince = new Map(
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
        .map((value) => capitalByProvince.get(normalizeProvince(value)))
        .find(Boolean) || null
    );
  }

  function formatPopulation(value) {
    return value == null
      ? 'Belum tersedia'
      : new Intl.NumberFormat('id-ID').format(value) + ' jiwa';
  }

  function formatCompactPopulation(value) {
    if (value == null) {
      return 'Belum tersedia';
    }

    const formatter = new Intl.NumberFormat('id-ID', {
      maximumFractionDigits: 1,
    });
    if (value >= 1000000) {
      return formatter.format(value / 1000000) + ' juta jiwa';
    }
    if (value >= 1000) {
      return formatter.format(value / 1000) + ' ribu jiwa';
    }
    return formatPopulation(value);
  }

  function formatNationalShare(value) {
    return new Intl.NumberFormat('id-ID', {
      style: 'percent',
      maximumFractionDigits: 2,
    }).format(value);
  }

  function populationCategory(value) {
    if (value != null && value > 10000000) {
      return 'red';
    }
    if (value != null && value > 5000000) {
      return 'yellow';
    }
    return 'green';
  }

  function populationCategoryLabel(value) {
    const labels = {
      red: 'Lebih dari 10 juta jiwa',
      yellow: 'Lebih dari 5 juta hingga 10 juta jiwa',
      green: '5 juta jiwa atau kurang',
    };
    return labels[populationCategory(value)];
  }

  function provincePhotoPath(province) {
    const slug = province
      .toLocaleLowerCase('id')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    return 'assets/provinces/' + slug + '.jpeg';
  }

  function makeCardIcon(kind) {
    const namespace = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(namespace, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'capital-item-icon capital-item-icon--' + kind);
    svg.setAttribute('aria-hidden', 'true');

    const path = document.createElementNS(namespace, 'path');
    const paths = {
      pin: 'M12 22s8-7.5 8-13a8 8 0 1 0-16 0c0 5.5 8 13 8 13z',
      people:
        'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 2c-1.1 0-2.4.2-3.5.6 1.5.8 2.5 2 2.5 3.4V20h7v-3.5c0-2.3-4-3.5-6-3.5zM8 13c-2.3 0-7 1.2-7 3.5V20h13v-3.5C14 14.2 10.3 13 8 13z',
      bag: 'M8 5V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3zm2 0h4V4h-4v1zM5 8v10h14V8h-2v2h-2V8H9v2H7V8H5z',
    };
    path.setAttribute('d', paths[kind]);
    svg.append(path);

    if (kind === 'pin') {
      const center = document.createElementNS(namespace, 'circle');
      center.setAttribute('cx', '12');
      center.setAttribute('cy', '9');
      center.setAttribute('r', '2.5');
      center.setAttribute('class', 'capital-item-pin-center');
      svg.append(center);
    }

    return svg;
  }

  function appendCapitalStat(card, kind, label, value) {
    const row = document.createElement('span');
    row.className = 'capital-item-stat';
    row.append(makeCardIcon(kind));

    const copy = document.createElement('span');
    copy.className = 'capital-item-stat-copy';

    const statLabel = document.createElement('span');
    statLabel.className = 'capital-item-stat-label';
    statLabel.textContent = label;

    const statValue = document.createElement('strong');
    statValue.className = 'capital-item-stat-value';
    statValue.textContent = value;

    copy.append(statLabel, statValue);
    row.append(copy);
    card.append(row);
  }

  function makeCapitalPopup(capital) {
    const popup = document.createElement('div');
    popup.className =
      'capital-popup population-' +
      populationCategory(capital.dukcapil2026);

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

    const minangData = minangPopulationByProvince[capital.province];
    const minangPopulation = document.createElement('p');
    minangPopulation.className = 'capital-popup-minang';
    minangPopulation.textContent = minangData
      ? 'Penduduk Minangkabau (BPS SP2010): ' +
        formatPopulation(minangData.count) +
        ' (' +
        formatNationalShare(minangData.nationalShare) +
        ' dari total nasional)'
      : 'Penduduk Minangkabau (BPS SP2010): tidak dirinci per provinsi; termasuk agregat provinsi lainnya ' +
        formatPopulation(minangPopulationOtherProvinces) +
        '.';
    popup.append(minangPopulation);

    const populationCategoryDescription = document.createElement('p');
    populationCategoryDescription.className = 'capital-popup-category';
    populationCategoryDescription.textContent =
      'Kategori jumlah penduduk: ' +
      populationCategoryLabel(capital.dukcapil2026);
    popup.append(populationCategoryDescription);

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

    const profileImage = document.createElement('img');
    profileImage.className = 'capital-popup-image';
    profileImage.src = provincePhotoPath(capital.province);
    profileImage.alt = 'Foto daerah ' + capital.province;
    profileImage.decoding = 'async';
    popup.append(profileImage);

    const profileTitle = document.createElement('h3');
    profileTitle.className = 'capital-popup-section-title';
    profileTitle.textContent = 'Profil daerah';
    popup.append(profileTitle);

    const overview = document.createElement('p');
    overview.className = 'capital-popup-overview';
    overview.textContent = capital.profile.overview;
    popup.append(overview);

    [
      ['Suku bangsa/adat', capital.profile.ethnicity],
      ['Pakaian adat', capital.profile.attire],
      ['Makanan khas', capital.profile.food],
      ['Tempat wisata terkenal', capital.profile.tourism],
    ].forEach(([label, value]) => {
      const field = document.createElement('p');
      field.className = 'capital-popup-field';

      const fieldLabel = document.createElement('b');
      fieldLabel.textContent = label + ': ';
      field.append(fieldLabel, document.createTextNode(value));
      popup.append(field);
    });

    return popup;
  }

  function provinceStyle(capital) {
    const category = populationCategory(
      capital && capital.dukcapil2026,
    );
    const colors = {
      red: { border: '#a61e24', fill: '#e57373' },
      yellow: { border: '#997500', fill: '#f2cf5b' },
      green: { border: '#216738', fill: '#77bd83' },
    };
    const color = colors[category];

    return {
      color: color.border,
      weight: 0.85,
      opacity: 0.9,
      fillColor: color.fill,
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

    document.querySelector('.map-frame').scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });

    const marker = capitalMarkers.get(capital.city);
    const target = marker.getLatLng();
    const zoom = Math.max(leafletMap.getZoom(), 7);
    if (
      leafletMap.getCenter().equals(target) &&
      leafletMap.getZoom() === zoom
    ) {
      marker.openPopup();
      return;
    }

    leafletMap.once('moveend', () => marker.openPopup());
    leafletMap.setView(target, zoom, { animate: true });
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
      leafletMap.setView([-2.5, 118], 5);
      leafletMap.attributionControl.setPrefix('Leaflet');
      leafletMap.attributionControl.addAttribution(
        'Batas administrasi: <a href="' +
          geojsonSource +
          '" target="_blank" rel="noopener noreferrer">GeoJSON BIG 2026</a>',
      );
    }

    try {
      const response = await fetch(geojsonUrl);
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
          style: (feature) => provinceStyle(featureProvince(feature)),
          onEachFeature: (feature, layer) => {
            const capital = featureProvince(feature);
            layer.bindPopup(makeCapitalPopup(capital));
            layer.on({
              mouseover: () =>
                layer.setStyle({ weight: 1.8, fillOpacity: 1 }),
              mouseout: () => provinceLayer.resetStyle(layer),
            });
          },
        },
      ).addTo(leafletMap);

      const markerIcon = L.icon({
        iconUrl: 'assets/logo%20map.png',
        alt: 'Penanda ibu kota provinsi',
        iconSize: [32, 32],
        iconAnchor: [16, 29],
        popupAnchor: [0, -27],
        tooltipAnchor: [0, -25],
      });

      capitals.forEach((capital) => {
        const marker = L.marker([capital.lat, capital.lon], {
          icon: markerIcon,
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
$('mapStatus').hidden = true;

requestAnimationFrame(() => {
  leafletMap.invalidateSize();
  leafletMap.fitBounds(mapBounds, { padding: [22, 22] });

  if (pendingCapital) {
    const capital = pendingCapital;
    pendingCapital = null;
    focusCapital(capital);
  }
});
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
        featuredProvinceOrder.has(capital.province) &&
        (!normalizedQuery ||
          (capital.city + ' ' + capital.province)
            .toLocaleLowerCase('id')
            .includes(normalizedQuery)),
    ).sort(
      (first, second) =>
        featuredProvinceOrder.get(first.province) -
        featuredProvinceOrder.get(second.province),
    );

    if (!matches.length) {
      capitalGrid.textContent = 'Ibu kota tidak ditemukan.';
      return;
    }

    matches.forEach((capital) => {
      const button = document.createElement('button');
      button.type = 'button';
      const category = populationCategory(capital.dukcapil2026);
      button.className = 'capital-item population-' + category;
      button.setAttribute(
        'aria-label',
        capital.city +
          ', ' +
          capital.province +
          '. Kategori jumlah penduduk: ' +
          populationCategoryLabel(capital.dukcapil2026) +
          '. Buka profil daerah.',
      );

      const title = document.createElement('span');
      title.className = 'capital-item-pill population-' + category;
      title.append(makeCardIcon('pin'));

      const city = document.createElement('span');
      city.className = 'capital-item-city';
      city.textContent = capital.city;
      title.append(city);

      const province = document.createElement('span');
      province.className = 'capital-item-province';
      province.textContent = capital.province;

      const categoryLabel = document.createElement('span');
      categoryLabel.className = 'capital-item-category population-' + category;
      categoryLabel.textContent = populationCategoryLabel(
        capital.dukcapil2026,
      );
      button.append(title, province, categoryLabel);

      appendCapitalStat(
        button,
        'people',
        'Total penduduk',
        formatCompactPopulation(capital.dukcapil2026),
      );
      const minangData = minangPopulationByProvince[capital.province];
      appendCapitalStat(
        button,
        'people',
        'Masyarakat Minang (SP2010)',
        minangData
          ? formatCompactPopulation(minangData.count)
          : 'Tidak dirinci',
      );
      appendCapitalStat(
        button,
        'bag',
        'Total perantau',
        capital.diaspora && capital.diaspora.count != null
          ? formatCompactPopulation(capital.diaspora.count)
          : 'Data belum tersedia',
      );

      button.onclick = () => {
        openModal('Profil ' + capital.province, (element) => {
          const profile = makeCapitalPopup(capital);
          profile.classList.add('capital-popup--modal');
          element.append(profile);
          element.append(
            makeButton('Tampilkan penanda di peta', () => {
              $('modal').close();
              focusCapital(capital);
            }),
          );
        });
      };
      capitalGrid.append(button);
    });
  }

  function renderLegend() {
    const entries = [
      ['red', populationCategoryLabel(10000001)],
      ['yellow', populationCategoryLabel(5000001)],
      ['green', populationCategoryLabel(5000000)],
    ];
    const legend = $('populationLegend');
    legend.replaceChildren();

    entries.forEach(([level, label]) => {
      const item = document.createElement('span');
      item.className = 'legend-item';

      const dot = document.createElement('i');
      dot.className = 'capital-color population-' + level;
      dot.setAttribute('aria-hidden', 'true');

      item.append(dot, document.createTextNode(label));
      legend.append(item);
    });
  }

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
              window.location.href =
                'peta.html?capital=' + encodeURIComponent(capital.city);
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

  function initializeWorldMap() {
    const status = $('worldMapStatus');
    if (!window.L) {
      status.textContent =
        'Leaflet gagal dimuat. Periksa koneksi internet untuk membuka peta dunia.';
      status.classList.add('map-status-error');
      return;
    }

    const worldMap = L.map('worldMap', {
      zoomControl: true,
      scrollWheelZoom: true,
      attributionControl: true,
      minZoom: 2,
      maxZoom: 12,
    }).setView([18, 0], 2);

    const worldTiles = L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
      },
    );
    worldTiles.once('load', () => {
      status.hidden = true;
    });
    worldTiles.once('tileerror', () => {
      status.textContent =
        'Peta dunia tidak dapat dimuat sepenuhnya. Periksa koneksi internet.';
      status.classList.add('map-status-error');
      status.hidden = false;
    });
    worldTiles.addTo(worldMap);
  }

  initializeWorldMap();
  window.addEventListener('lentera:search', () => showSearch());
  const params = new URLSearchParams(window.location.search);
  const requestedCity = params.get('capital');
  pendingCapital = capitals.find((capital) => capital.city === requestedCity);
  initializeMap();
  if (params.get('search') === '1') {
    showSearch();
  }
})();
