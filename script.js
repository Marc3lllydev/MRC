document.querySelectorAll('.faq-q').forEach((button) => {
  button.setAttribute('aria-expanded', 'false');

  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));

    document.querySelectorAll('.faq-item.open').forEach((openItem) => {
      if (openItem !== item) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-a').style.maxHeight = null;
        openItem.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      }
    });

    answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : null;
  });
});

const dynamicWord = document.querySelector('#dynamic-word');

if (dynamicWord) {
  const words = [
    'autoridade',
    'posicionamento',
    'identidade digital',
    'presença',
    'personalidade'
  ];
  let wordIndex = 0;

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.setInterval(() => {
      dynamicWord.classList.add('is-changing');

      window.setTimeout(() => {
        wordIndex = (wordIndex + 1) % words.length;
        dynamicWord.textContent = words[wordIndex];
        dynamicWord.classList.remove('is-changing');
      }, 280);
    }, 2600);
  }
}
