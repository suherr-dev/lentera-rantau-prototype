(() => {
  const { openModal, closeModal, makeButton } = window.LenteraCommon;
  const reviews = Array.from({ length: 6 }, (_, index) => ({
    id: index + 1,
    name: 'Nama',
    address: 'Alamat',
    rating: null,
    category: 'Kategori',
    text: '',
  }));
  const avatar = `
    <span class="avatar">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="14" r="10"></circle>
        <path d="M5 43v-5c0-10 8-15 19-15s19 5 19 15v5z"></path>
      </svg>
    </span>
  `;

  function lines(count) {
    return (
      '<div class="lines" aria-label="Placeholder isi ulasan">' +
      Array.from(
        { length: count },
        (_, index) =>
          `<i style="width:${index === count - 1 ? 65 : 100 - (index % 3) * 5}%"></i>`,
      ).join('') +
      '</div>'
    );
  }

  function profile(review) {
    const element = document.createElement('div');
    element.className = 'profile';
    element.innerHTML = `${avatar}
      <div>
        <div class="name"></div>
        <div class="address"></div>
        <div class="stars" aria-label="Rating belum tersedia">☆☆☆☆☆</div>
      </div>
    `;
    element.querySelector('.name').textContent = review.name;
    element.querySelector('.address').textContent = review.address;
    return element;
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

  document
    .getElementById('homeReviews')
    .append(...reviews.slice(0, 3).map((review) => reviewCard(review)));
  document.getElementById('allReviews').onclick = showAll;
  document.getElementById('play').onclick = () => {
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
})();
