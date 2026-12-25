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
    image.src = shot.currentSrc || shot.src;
    image.alt = shot.alt;
    preview.showModal();
  });
});
preview.addEventListener('click', event => {
  if (event.target === preview) preview.close();
});
