
// Temas: basta con cambiar el atributo
document.getElementById('theme').addEventListener('change', e => {
  document.documentElement.dataset.rpTheme = e.target.value;
});

document.getElementById('indet').indeterminate = true;

// Toast
function toast(msg, type = '') {
  const el = document.createElement('div');
  el.className = 'rp-toast' + (type ? ' rp-toast-' + type : '');
  el.textContent = msg;
  document.querySelector('.rp-toast-region').append(el);
  setTimeout(() => el.remove(), 3000);
}

// Vista de carga
function showLoading() {
  const el = document.getElementById('loading');
  el.hidden = false;
  setTimeout(() => el.hidden = true, 1800);
}

// Skeleton → contenido
function reloadProfile() {
  document.getElementById('profile-skeleton').hidden = false;
  document.getElementById('profile-content').hidden = true;
  setTimeout(() => {
    document.getElementById('profile-skeleton').hidden = true;
    document.getElementById('profile-content').hidden = false;
  }, 1800);
}

// Imágenes de ejemplo (SVG en línea, sin dependencias)
const art = (a, b) => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="980" cy="200" r="90" fill="#fff" opacity=".35"/></svg>`);
const palette = [['#1f5eff','#8fb0ff'], ['#ea580c','#fcd34d'], ['#0f9d6b','#86efac'], ['#7c3aed','#f0abfc']];
document.querySelectorAll('[data-preview] img').forEach((img, i) => img.src = art(...palette[i % 4]));

// Visor
const box = document.getElementById('lightbox');
document.querySelectorAll('[data-preview]').forEach(btn => btn.addEventListener('click', () => {
  const img = btn.querySelector('img');
  box.querySelector('img').src = img.src;
  box.querySelector('.rp-lightbox-caption').textContent = img.alt;
  box.showModal();
}));
box.addEventListener('click', e => { if (e.target === box) box.close(); });

reloadProfile();