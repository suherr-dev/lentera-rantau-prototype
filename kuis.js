(() => {
  const sections = [
    {
      title: 'Kenali Minat Rantau Kamu',
      questions: [
        {
          id: 'reason',
          prompt: 'Apa alasan utama kamu belum merantau?',
          options: [
            'Masih menempuh pendidikan di kampung halaman',
            'Belum memiliki kesempatan',
            'Keterbatasan biaya',
            'Ingin tetap dekat dengan keluarga',
            'Belum mendapatkan pekerjaan atau peluang yang sesuai',
            'Belum memiliki keinginan untuk merantau',
            'Lainnya',
          ],
        },
        {
          id: 'interest',
          prompt:
            'Kalau ada kesempatan merantau yang sesuai dengan tujuanmu, seberapa tertarik kamu untuk mencobanya?',
          options: [
            'Sangat tertarik',
            'Tertarik',
            'Masih mempertimbangkan',
            'Belum tertarik',
          ],
        },
        {
          id: 'goal',
          prompt:
            'Apa hal yang paling ingin kamu dapatkan dari pengalaman merantau?',
          options: [
            'Pendidikan yang lebih baik',
            'Pekerjaan dan penghasilan',
            'Pengalaman hidup baru',
            'Mengembangkan diri dan menjadi mandiri',
            'Membantu perekonomian keluarga',
            'Memperluas relasi',
            'Belum memiliki tujuan yang pasti',
            'Lainnya',
          ],
        },
      ],
    },
    {
      title: 'Seberapa Siap Kamu?',
      questions: [
        {
          id: 'planning',
          prompt:
            'Seberapa jauh kamu sudah mempersiapkan kebutuhan jika suatu saat merantau?',
          options: [
            'Sudah memiliki rencana yang cukup jelas',
            'Sudah mencari informasi, tetapi belum memiliki rencana lengkap',
            'Baru memikirkan kemungkinan merantau',
            'Belum pernah mempersiapkannya',
          ],
        },
        {
          id: 'living',
          prompt:
            'Jika merantau, bagaimana gambaranmu mengenai biaya hidup dan tempat tinggal?',
          options: [
            'Sudah memiliki gambaran biaya dan tempat tinggal',
            'Sudah mencari informasi, tetapi belum menentukan',
            'Masih belum tahu banyak tentang biaya dan tempat tinggal',
            'Belum memikirkan hal tersebut',
          ],
        },
        {
          id: 'adaptation',
          prompt:
            'Jika harus menjalani kehidupan jauh dari keluarga, seberapa yakin kamu dapat menyesuaikan diri?',
          options: [
            'Sangat yakin',
            'Cukup yakin',
            'Masih ragu',
            'Belum yakin',
          ],
        },
      ],
    },
    {
      title: 'Pandangan dan Harapan Rantau',
      questions: [
        {
          id: 'tradition',
          prompt:
            'Menurutmu, apakah tradisi merantau masih penting bagi generasi muda Minangkabau saat ini?',
          options: [
            'Sangat penting',
            'Penting',
            'Cukup penting',
            'Kurang penting',
            'Tidak penting',
          ],
        },
        {
          id: 'hope',
          prompt:
            'Apa harapanmu terhadap tradisi merantau orang Minangkabau di masa depan?',
          optional: true,
        },
      ],
    },
  ];

  const questions = sections.flatMap((section) => section.questions);
  const questionById = new Map(
    questions.map((question) => [question.id, question]),
  );
  const answers = {};
  const menu = document.getElementById('quizMenu');
  const flow = document.getElementById('quizFlow');
  let currentSection = 0;

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
      element.className = className;
    }
    if (text != null) {
      element.textContent = text;
    }
    return element;
  }

  function optionFor(id) {
    const question = questionById.get(id);
    const answerIndex = answers[id];
    return question && answerIndex != null
      ? question.options[answerIndex]
      : '';
  }

  function showMenu() {
    menu.hidden = false;
    flow.hidden = true;
    flow.replaceChildren();
  }

  function showQuiz() {
    menu.hidden = true;
    flow.hidden = false;
    renderSection();
  }

  function scrollToQuizTop() {
    document.getElementById('quiz').scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  function renderProgress() {
    const questionsBefore = sections
      .slice(0, currentSection)
      .reduce((count, section) => count + section.questions.length, 0);
    const questionsInSection = sections[currentSection].questions.length;
    const progressHeader = makeElement('div', 'readiness-progress-header');
    progressHeader.append(
      makeElement(
        'span',
        'readiness-progress-label',
        'Bagian ' + (currentSection + 1) + ' dari ' + sections.length,
      ),
      makeElement(
        'span',
        'readiness-progress-count',
        'Pertanyaan ' +
          (questionsBefore + 1) +
          ' sampai ' +
          (questionsBefore + questionsInSection) +
          ' dari ' +
          questions.length,
      ),
    );
    flow.append(progressHeader);

    const progress = makeElement('div', 'readiness-progress');
    progress.setAttribute('role', 'progressbar');
    progress.setAttribute('aria-label', 'Perjalanan tes kesiapan');
    progress.setAttribute('aria-valuemin', '0');
    progress.setAttribute('aria-valuemax', '100');
    const percent = Math.round(((currentSection + 1) / sections.length) * 100);
    progress.setAttribute('aria-valuenow', String(percent));
    const bar = makeElement('span', 'readiness-progress__bar');
    bar.style.width = percent + '%';
    progress.append(bar);
    flow.append(progress);

    const steps = makeElement('ol', 'readiness-steps');
    sections.forEach((section, index) => {
      const step = makeElement(
        'li',
        'readiness-step' +
          (index === currentSection ? ' is-current' : '') +
          (index < currentSection ? ' is-complete' : ''),
        section.title,
      );
      if (index === currentSection) {
        step.setAttribute('aria-current', 'step');
      }
      steps.append(step);
    });
    flow.append(steps);
  }

  function renderQuestion(question, index) {
    const fieldset = makeElement('fieldset', 'readiness-question');
    const legend = makeElement(
      'legend',
      'readiness-question__title',
      (index + 1) + '. ' + question.prompt,
    );
    fieldset.append(legend);

    if (question.optional) {
      const textarea = makeElement('textarea', 'readiness-textarea');
      textarea.name = question.id;
      textarea.setAttribute('aria-label', question.prompt);
      textarea.placeholder = 'Tuliskan harapanmu di sini (opsional)';
      textarea.value = answers[question.id] || '';
      textarea.addEventListener('input', () => {
        answers[question.id] = textarea.value;
      });
      fieldset.append(textarea);
      fieldset.append(
        makeElement('p', 'readiness-optional-note', 'Pertanyaan ini boleh dilewati.'),
      );
      return fieldset;
    }

    const options = makeElement('div', 'readiness-options');
    question.options.forEach((option, optionIndex) => {
      const label = makeElement(
        'label',
        'readiness-option' +
          (answers[question.id] === optionIndex ? ' is-selected' : ''),
      );
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = question.id;
      input.value = String(optionIndex);
      input.checked = answers[question.id] === optionIndex;
      input.addEventListener('change', () => {
        answers[question.id] = optionIndex;
        options.querySelectorAll('.readiness-option').forEach((item) => {
          item.classList.toggle(
            'is-selected',
            item.querySelector('input').checked,
          );
        });
        const error = flow.querySelector('.readiness-error');
        if (error) {
          error.hidden = true;
        }
      });
      label.append(input, makeElement('span', '', option));
      options.append(label);
    });
    fieldset.append(options);
    return fieldset;
  }

  function renderSection() {
    flow.replaceChildren();
    const title = makeElement(
      'h3',
      'readiness-title',
      'Tes Kesiapan Hidup di Perantauan',
    );
    const description = makeElement(
      'p',
      'readiness-description',
      'Kenali minat, persiapan, dan pandanganmu sebelum memulai kehidupan jauh dari rumah.',
    );
    flow.append(title, description);
    renderProgress();

    const section = sections[currentSection];
    flow.append(makeElement('h4', 'readiness-section-title', section.title));
    const firstQuestionIndex = sections
      .slice(0, currentSection)
      .reduce((count, item) => count + item.questions.length, 0);
    section.questions.forEach((question, index) => {
      flow.append(renderQuestion(question, firstQuestionIndex + index));
    });

    const error = makeElement('p', 'readiness-error');
    error.setAttribute('role', 'alert');
    error.hidden = true;
    flow.append(error);

    const navigation = makeElement('div', 'readiness-navigation');
    const back = makeElement(
      'button',
      'readiness-back',
      currentSection === 0 ? 'Kembali ke Menu Kuisioner' : 'Kembali',
    );
    back.type = 'button';
    back.addEventListener('click', () => {
      if (currentSection === 0) {
        showMenu();
        return;
      }
      currentSection -= 1;
      renderSection();
    });
    const next = makeElement(
      'button',
      'primary readiness-next',
      currentSection === sections.length - 1
        ? 'Lihat Hasil Tes'
        : 'Lanjut',
    );
    next.type = 'button';
    next.addEventListener('click', () => {
      const missing = section.questions.find(
        (question) =>
          !question.optional && answers[question.id] == null,
      );
      if (missing) {
        error.textContent =
          'Lengkapi semua pertanyaan wajib sebelum melanjutkan.';
        error.hidden = false;
        flow
          .querySelector('input[name="' + missing.id + '"]')
          .focus();
        return;
      }
      if (currentSection === sections.length - 1) {
        renderResult();
        return;
      }
      currentSection += 1;
      renderSection();
    });
    navigation.append(back, next);
    flow.append(navigation);
    scrollToQuizTop();
  }

  function summaryItem(title, value) {
    const item = makeElement('article', 'readiness-summary-item');
    item.append(
      makeElement('h4', 'readiness-summary-item__title', title),
      makeElement('p', '', value),
    );
    return item;
  }

  function renderResult() {
    flow.replaceChildren();
    const scoreIds = ['planning', 'living', 'adaptation'];
    const score = scoreIds.reduce(
      (total, id) => total + (4 - answers[id]),
      0,
    );
    const percentage = (score / 12) * 100;
    const category =
      percentage >= 80
        ? 'Persiapan Rantau Sudah Baik'
        : percentage >= 60
          ? 'Sedang Menyiapkan Langkah Rantau'
          : 'Perlu Menyiapkan Lebih Banyak Hal';

    flow.append(
      makeElement('p', 'readiness-result-eyebrow', 'Hasil refleksi kamu'),
      makeElement('h3', 'readiness-title', 'Tes Kesiapan Hidup di Perantauan'),
      makeElement(
        'p',
        'readiness-disclaimer',
        'Hasil ini adalah refleksi dan panduan persiapan, bukan penilaian mutlak mengenai kemampuanmu untuk merantau.',
      ),
    );

    const scoreGrid = makeElement('div', 'readiness-score-grid');
    const percentageCard = makeElement('div', 'readiness-score-card');
    percentageCard.append(
      makeElement(
        'strong',
        'readiness-score-card__number',
        Math.round(percentage) + '%',
      ),
      makeElement('span', '', 'Persentase kesiapan'),
    );
    const totalCard = makeElement('div', 'readiness-score-card');
    totalCard.append(
      makeElement('strong', 'readiness-score-card__number', score + ' / 12'),
      makeElement('span', '', 'Total skor persiapan'),
    );
    scoreGrid.append(percentageCard, totalCard);
    flow.append(scoreGrid, makeElement('h4', 'readiness-category', category));

    const summaries = makeElement('div', 'readiness-summaries');
    summaries.append(
      summaryItem('Alasan belum merantau', optionFor('reason')),
      summaryItem(
        'Ketertarikan dan tujuan',
        'Ketertarikan: ' +
          optionFor('interest') +
          '. Tujuan: ' +
          optionFor('goal') +
          '.',
      ),
      summaryItem(
        'Persiapan dan penyesuaian diri',
        'Rencana: ' +
          optionFor('planning') +
          '. Biaya hidup dan tempat tinggal: ' +
          optionFor('living') +
          '. Penyesuaian diri: ' +
          optionFor('adaptation') +
          '.',
      ),
      summaryItem(
        'Pandangan terhadap tradisi merantau',
        optionFor('tradition'),
      ),
    );
    if (answers.hope && answers.hope.trim()) {
      summaries.append(
        summaryItem('Harapan untuk tradisi merantau', answers.hope.trim()),
      );
    }
    flow.append(
      makeElement('h4', 'readiness-result-heading', 'Ringkasan jawabanmu'),
      summaries,
    );

    const advice = makeElement('section', 'readiness-advice');
    advice.append(
      makeElement('h4', 'readiness-result-heading', 'Saran persiapan'),
    );
    const suggestions = [
      [
        'Lengkapi rencana yang sudah kamu susun dengan tahapan waktu dan kebutuhan utama.',
        'Ubah informasi yang sudah kamu cari menjadi rencana yang lebih lengkap dan bisa dilakukan.',
        'Mulai susun langkah awal berdasarkan tujuan, kota tujuan, dan kebutuhan yang perlu dipenuhi.',
        'Mulai dengan mengenali tujuan merantau dan mencari informasi dasar tentang pilihan yang tersedia.',
      ][answers.planning],
      [
        'Bandingkan perkiraan biaya dengan kemampuanmu dan siapkan dana darurat sebelum berangkat.',
        'Tentukan pilihan tempat tinggal dan hitung kebutuhan bulanan dari informasi yang sudah kamu kumpulkan.',
        'Cari informasi biaya makan, transportasi, tempat tinggal, dan kebutuhan harian di daerah tujuan.',
        'Masukkan biaya hidup dan tempat tinggal sebagai bagian awal dari rencana merantaumu.',
      ][answers.living],
      [
        'Pertahankan kebiasaan mandiri dan siapkan cara menjaga hubungan dengan keluarga serta dukungan di rantau.',
        'Latih kemandirian secara bertahap dan kenali orang atau komunitas yang bisa menjadi dukungan.',
        'Bangun rutinitas mandiri dan diskusikan kekhawatiranmu dengan keluarga atau orang yang dipercaya.',
        'Mulai dengan mencoba tanggung jawab mandiri dan mencari tahu dukungan yang tersedia di tempat tujuan.',
      ][answers.adaptation],
    ];
    const adviceList = makeElement('ul', 'readiness-advice-list');
    suggestions.forEach((suggestion) => {
      adviceList.append(makeElement('li', '', suggestion));
    });
    advice.append(adviceList);
    flow.append(advice);

    const actions = makeElement('div', 'readiness-result-actions');
    const repeat = makeElement('button', 'primary', 'Ulangi Tes');
    repeat.type = 'button';
    repeat.addEventListener('click', () => {
      Object.keys(answers).forEach((id) => delete answers[id]);
      currentSection = 0;
      showQuiz();
    });
    const backToMenu = makeElement(
      'button',
      'readiness-back',
      'Kembali ke Menu Kuisioner',
    );
    backToMenu.type = 'button';
    backToMenu.addEventListener('click', showMenu);
    const home = makeElement(
      'a',
      'readiness-text-link',
      'Kembali ke Beranda',
    );
    home.href = 'home.html#home';
    const reviews = makeElement(
      'a',
      'readiness-text-link',
      'Lihat Review Anak Rantau',
    );
    reviews.href = 'home.html#allReviews';
    actions.append(repeat, backToMenu, home, reviews);
    flow.append(actions);
    scrollToQuizTop();
  }

  document
    .getElementById('startReadiness')
    .addEventListener('click', showQuiz);
  showMenu();
})();
