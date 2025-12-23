const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
    }
  });
});

cards.forEach(card => {
  card.style.opacity = "0";
  observer.observe(card);
});