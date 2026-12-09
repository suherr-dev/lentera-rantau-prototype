(() => {
  const modal = document.getElementById('modal');
  const content = document.getElementById('modalContent');
  let modalReturn = null;

  function openModal(title, build, back = null) {
    document.getElementById('modalTitle').textContent = title;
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

  function closeModal() {
    if (modalReturn) {
      const back = modalReturn;
      modalReturn = null;
      back();
    } else {
      modal.close();
    }
  }

  function makeButton(label, fn, className = 'primary') {
    const button = document.createElement('button');
    button.className = className;
    button.textContent = label;
    button.onclick = fn;
    return button;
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

  window.LenteraCommon = { openModal, closeModal, makeButton };

  const searchButton = document.getElementById('search');
  if (searchButton) {
    searchButton.onclick = () => {
      if (document.getElementById('leafletMap')) {
        window.dispatchEvent(new Event('lentera:search'));
      } else {
        window.location.href = 'peta.html?search=1';
      }
    };
  }
})();
