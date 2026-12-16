const toast = document.getElementById('toast');
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// Fade sections in as they enter the viewport, while honoring reduced motion.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

// Compact navigation on mobile.
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Search overlay with useful quick links and simple section matching.
const searchModal = document.getElementById('searchModal');
const searchInput = document.getElementById('siteSearch');
function openSearch() {
  searchModal.classList.add('open');
  searchModal.setAttribute('aria-hidden', 'false');
  setTimeout(() => searchInput.focus(), 80);
}
function closeSearch() {
  searchModal.classList.remove('open');
  searchModal.setAttribute('aria-hidden', 'true');
}
document.querySelector('.search-open').addEventListener('click', openSearch);
document.querySelector('.search-close').addEventListener('click', closeSearch);
searchModal.addEventListener('click', (event) => { if (event.target === searchModal) closeSearch(); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeSearch();
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); }
});
const searchTargets = [
  { words: ['tournament', 'competition', 'prize', 'bgmi', 'valorant'], id: 'tournaments' },
  { words: ['team', 'squad', 'player', 'teammate'], id: 'teams' },
  { words: ['coach', 'ai', 'analyzer', 'analysis', 'improve'], id: 'coach' },
  { words: ['clip', 'highlight', 'creator', 'portfolio'], id: 'clips' },
  { words: ['news', 'event', 'festival', 'indie', 'jobs'], id: 'events' },
  { words: ['language', 'translate', 'hindi', 'tamil'], id: 'community' },
  { words: ['wallet', 'money', 'reward', 'earnings'], id: 'wallet' },
  { words: ['progress', 'skill', 'stats', 'rank'], id: 'progress' }
];
function runSearch() {
  const query = searchInput.value.toLowerCase().trim();
  if (!query) return;
  const match = searchTargets.find((target) => target.words.some((word) => query.includes(word)));
  closeSearch();
  if (match) document.getElementById(match.id).scrollIntoView({ behavior: 'smooth' });
  else notify(`No exact match for “${searchInput.value}” — try tournaments, teams or AI coach.`);
}
searchInput.addEventListener('keydown', (event) => { if (event.key === 'Enter') runSearch(); });

// Filter players by their selected game and let players pick a play style.
document.getElementById('gameFilter').addEventListener('change', (event) => {
  const game = event.target.value;
  document.querySelectorAll('.player-card').forEach((card) => {
    card.hidden = game !== 'all' && card.dataset.game.toLowerCase() !== game.toLowerCase();
  });
});
document.querySelectorAll('.style-pill').forEach((pill) => pill.addEventListener('click', () => {
  document.querySelectorAll('.style-pill').forEach((option) => option.classList.remove('selected'));
  pill.classList.add('selected');
}));
document.getElementById('findTeam').addEventListener('click', () => {
  document.getElementById('playerList').scrollIntoView({ behavior: 'smooth', block: 'center' });
  notify('Showing players who are ready to squad up.');
});
document.querySelectorAll('.invite-btn').forEach((button) => button.addEventListener('click', () => {
  const name = button.closest('.player-card').querySelector('.player-name').textContent.trim();
  button.innerHTML = '✓ Sent';
  button.classList.add('invited');
  notify(`Squad invite sent to ${name}.`);
}));
document.querySelectorAll('.event-row .join-btn').forEach((button) => button.addEventListener('click', () => {
  const name = button.closest('.event-row').querySelector('.event-details b').textContent;
  notify(`${name} added to your tournament shortlist.`);
}));
document.querySelectorAll('.follow-btn').forEach((button) => button.addEventListener('click', () => {
  const followed = button.textContent.includes('Following');
  button.textContent = followed ? '＋ Follow' : '✓ Following';
  notify(followed ? 'Profile removed from your following list.' : 'You’re following NOVA//RUSH.');
}));
document.getElementById('createClip').addEventListener('click', () => notify('Highlight generator is ready to connect to your gameplay capture.'));
document.querySelectorAll('.clip-play').forEach((button) => button.addEventListener('click', () => notify('Preview player opened. Connect your gameplay clips to watch here.')));
document.querySelectorAll('.sign-up').forEach((button) => button.addEventListener('click', () => notify('Your GameVerse account journey starts here.')));
document.querySelectorAll('.sign-in').forEach((button) => button.addEventListener('click', () => notify('Log in to pick up where you left off.')));

// Keep the active navigation marker in sync with the section in view.
const navSections = [...document.querySelectorAll('main section[id]')];
const navObserver = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  const target = visible.target.id;
  const navLink = mainNav.querySelector(`a[href="#${target}"]`) || mainNav.querySelector('a[href="#home"]');
  mainNav.querySelectorAll('a').forEach((link) => link.classList.toggle('active', link === navLink));
}, { rootMargin: '-25% 0px -60% 0px', threshold: [0, .2, .5] });
navSections.forEach((section) => navObserver.observe(section));

