document.addEventListener('DOMContentLoaded', () => {
  const cardLinks = document.querySelectorAll('.card-link');

  cardLinks.forEach(card => {
    card.addEventListener('touchstart', function () {
      cardLinks.forEach(c => c.classList.remove('is-active'));
      this.classList.add('is-active');
    }, { passive: true });
  });
});