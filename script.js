const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');

function updateProjectFilter(filter) {
  projectCards.forEach(card => {
    const category = card.dataset.category;
    const isVisible = filter === 'all' || category === filter;
    card.style.display = isVisible ? 'grid' : 'none';
  });
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    updateProjectFilter(button.dataset.filter);
  });
});

const revealElements = document.querySelectorAll('.panel, .project-card, .timeline-item, .skill-card, .stat-card, .contact-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealElements.forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
