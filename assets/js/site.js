// Completar con el correo de atención confirmado antes de publicar.
const email = '';
const menu = document.querySelector('nav');
const toggle = document.querySelector('.toggle');
const dialog = document.querySelector('dialog');
const form = document.querySelector('form');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.onclick = () => setMenu(!menu.classList.contains('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelectorAll('a').forEach(link => {
  link.onclick = () => {
    setMenu(false);
    if (link.dataset.topic) form.elements.servicio.value = link.dataset.topic;
    dialog.close();
  };
});

const photos = [
  ['house', document.querySelector('.landscape').alt],
  ['modern', 'Sala de estar con ventanales hacia el jardín'],
  ['wood', 'Fachada de vivienda de dos pisos con jardín delantero']
];
let current = 0;
document.querySelectorAll('.slider button').forEach((button, index) => {
  button.onclick = () => {
    current = (current + (index ? 1 : -1) + photos.length) % photos.length;
    const [file, alt] = photos[current];
    const image = document.querySelector('.landscape');
    image.src = `assets/images/${file}.webp`;
    image.alt = alt;
    document.querySelector('.slider span').textContent = `0${current + 1} / 03`;
  };
});

document.querySelectorAll('.more').forEach(button => {
  button.onclick = () => {
    dialog.querySelector('h2').textContent = button.dataset.title;
    dialog.querySelector('p').textContent = button.dataset.info;
    dialog.querySelector('a').dataset.topic = button.dataset.title;
    dialog.showModal();
  };
});
dialog.querySelector('.close').onclick = () => dialog.close();

if (email) {
  document.querySelector('#notice').textContent = `Escríbenos a ${email}. Coordinaremos la fecha y hora por correo.`;
  form.querySelector('button').firstChild.textContent = 'Abrir en mi correo ';
}
form.onsubmit = event => {
  event.preventDefault();
  const subject = `Consulta: ${form.elements.servicio.value}`;
  const message = form.elements.consulta.value.trim();
  if (email) {
    location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    return;
  }
  const file = new Blob([`${subject}\n\n${message}`], {type: 'text/plain;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'consulta-casa-regularizada.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
