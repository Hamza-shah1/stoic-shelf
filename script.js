const filters = document.querySelectorAll('.filter-chip');
const cards = [...document.querySelectorAll('.article-card')];
const shownCount = document.getElementById('shownCount');
const emptyState = document.getElementById('emptyState');

filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('selected'));
    button.classList.add('selected');
    const category = button.dataset.filter;
    let count = 0;
    cards.forEach(card => {
      const visible = category === 'all' || card.dataset.category === category;
      card.classList.toggle('hidden', !visible);
      if (visible) count++;
    });
    shownCount.textContent = String(count).padStart(2, '0');
    emptyState.style.display = count ? 'none' : 'block';
  });
});

const searchPanel = document.getElementById('searchPanel');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
document.querySelector('.search-toggle').addEventListener('click', () => {
  searchPanel.classList.add('open');
  searchPanel.setAttribute('aria-hidden', 'false');
  setTimeout(() => searchInput.focus(), 50);
});
document.querySelector('.search-close').addEventListener('click', closeSearch);
searchPanel.addEventListener('click', event => { if (event.target === searchPanel) closeSearch(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeSearch(); });
function closeSearch() {
  searchPanel.classList.remove('open');
  searchPanel.setAttribute('aria-hidden', 'true');
}
searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) { searchResults.textContent = 'Start typing to explore the shelf.'; return; }
  const matches = cards.filter(card => card.innerText.toLowerCase().includes(query));
  searchResults.innerHTML = matches.length
    ? matches.map(card => `<a href="#articles">${card.querySelector('h3').innerText} ↗</a>`).join('')
    : 'No stories found. Try another keyword.';
});

document.querySelector('.menu-toggle').addEventListener('click', () => {
  document.querySelector('.desktop-nav').classList.toggle('open');
});
document.querySelectorAll('.desktop-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.desktop-nav').classList.remove('open');
}));

document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('email');
  const message = document.getElementById('formMessage');
  if (!email.checkValidity()) { email.reportValidity(); return; }
  message.textContent = 'Thanks for joining the shelf. This demo form is front-end only; connect a mailing service to collect subscribers.';
  message.style.color = '#c5b58d';
  email.value = '';
});
