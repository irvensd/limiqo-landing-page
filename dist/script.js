const theme = document.querySelector('#theme');

function applyTheme(dark) {
  const mode = dark ? 'dark' : 'light';
  document.documentElement.dataset.theme = mode;
  document.querySelector('meta[name="theme-color"]').content = dark ? '#101011' : '#fcfaf6';
  document.querySelector('link[rel="icon"]').href = `assets/icon-${mode}.svg`;
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  document.querySelectorAll('source[data-dark]').forEach(source => {
    source.media = dark ? 'all' : 'not all';
  });
  document.querySelectorAll('.device').forEach(link => {
    link.href = link.querySelector(dark ? 'source' : 'img').getAttribute(dark ? 'srcset' : 'src');
  });
}

applyTheme(document.documentElement.dataset.theme === 'dark');
theme.hidden = false;
theme.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme !== 'dark');
  try {
    localStorage.setItem('limiqo-theme', document.documentElement.dataset.theme);
  } catch { /* The toggle still works for this visit. */ }
});

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
const mobile = matchMedia('(max-width: 760px)');

function showMenu(open) {
  menu.hidden = !mobile.matches;
  links.hidden = mobile.matches && !open;
  menu.setAttribute('aria-expanded', String(open));
}

showMenu(false);
mobile.addEventListener('change', () => showMenu(false));
menu.addEventListener('click', () => showMenu(links.hidden));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden && !links.hidden) {
    showMenu(false);
    menu.focus();
  }
});

const preview = document.querySelector('dialog');
const image = preview.querySelector('img');
document.querySelectorAll('.device').forEach(link => {
  link.addEventListener('click', event => {
    if (!preview.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const shot = link.querySelector('img');
    image.src = link.href;
    image.alt = shot.alt;
    preview.showModal();
  });
});
preview.addEventListener('click', event => {
  if (event.target === preview) preview.close();
});
