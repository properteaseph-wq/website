const navToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.main-nav');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
}

const propertyCards = [...document.querySelectorAll('[data-property-card]')];
const cityFilter = document.querySelector('[data-filter-city]');
const typeFilter = document.querySelector('[data-filter-type]');

function applyFilters() {
  const city = cityFilter?.value || 'all';
  const type = typeFilter?.value || 'all';

  propertyCards.forEach((card) => {
    const matchesCity = city === 'all' || card.dataset.city === city;
    const matchesType = type === 'all' || card.dataset.type === type;
    card.style.display = matchesCity && matchesType ? 'block' : 'none';
  });
}

cityFilter?.addEventListener('change', applyFilters);
typeFilter?.addEventListener('change', applyFilters);

const yearTarget = document.querySelector('[data-year]');
if (yearTarget) yearTarget.textContent = new Date().getFullYear();
