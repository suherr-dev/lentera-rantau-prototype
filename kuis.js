(() => {
  const formUrl = 'https://forms.gle/C4ENimVNGsUhXQ8D6';

  document.getElementById('formLink').onclick = () => {
    if (formUrl) {
      window.open(formUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.LenteraCommon.openModal('Kuesioner', (element) => {
        element.textContent = 'Link Google Form belum tersedia.';
      });
    }
  };
})();
