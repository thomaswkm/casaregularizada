// Completar con el correo de atención confirmado antes de publicar.
const email = '';
// Vacío: solo vista previa. Para activar wa.me, usar el número internacional sin + ni espacios.
const whatsappNumber = '';
const menu = document.querySelector('nav');
const toggle = document.querySelector('.toggle');
const form = document.querySelector('form');
const service = form.elements.servicio;
const quote = form.querySelector('output');
for (const link of document.querySelectorAll('[data-topic]')) {
  const option = new Option(link.dataset.topic);
  const priceContainer = link.closest('.rate, article');
  option.dataset.price = link.dataset.price || priceContainer.querySelector('strong').textContent;
  service.add(option);
}
function updateQuote() {
  const price = service.selectedOptions[0].dataset.price;
  quote.value = price ? `Valor referencial: ${price}` : '';
}
service.onchange = updateQuote;
updateQuote();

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
    if (link.dataset.topic) {
      service.value = link.dataset.topic;
      updateQuote();
    }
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

const preview = document.querySelector('#preview');
const draft = preview.querySelector('textarea');
const statusText = preview.querySelector('[role="status"]');
const live = /^[1-9]\d{7,14}$/.test(whatsappNumber);
if (email) {
  document.querySelector('#notice').textContent = `Se abrirá tu aplicación de correo para enviar la consulta a ${email}.`;
}

function messageText() {
  return [
    '¡Hola, Casa Regularizada! Me gustaría recibir una cotización.',
    [service.value, quote.value].filter(Boolean).join('\n'),
    form.elements.consulta.value.trim() || '¿Qué antecedentes necesitan para evaluar mi caso?'
  ].join('\n\n');
}
function showPreview(channel, message) {
  preview.querySelector('.label').textContent = channel;
  draft.value = message;
  statusText.textContent = 'Vista previa de prueba. No se enviará ningún mensaje.';
  preview.showModal();
}
function openWhatsApp() {
  const message = '¡Hola, Casa Regularizada! Quisiera consultar por la regularización de mi vivienda.';
  if (live) {
    location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    return;
  }
  showPreview('WhatsApp', message);
}
document.querySelectorAll('.wa-float, .wa-contact').forEach(button => {
  button.addEventListener('click', openWhatsApp);
});
preview.querySelector('.close').onclick = () => preview.close();
document.querySelector('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(draft.value);
    statusText.textContent = 'Mensaje copiado. No se ha enviado.';
  } catch {
    draft.focus();
    draft.select();
    statusText.textContent = 'Usa la opción Copiar de tu dispositivo para copiar el texto seleccionado.';
  }
};
form.onsubmit = event => {
  event.preventDefault();
  const subject = `Consulta: ${form.elements.servicio.value}`;
  const message = messageText();
  if (email) {
    location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    return;
  }
  showPreview('Correo electrónico', `Asunto: ${subject}\n\n${message}`);
};
document.querySelector('#save').onclick = () => {
  const file = new Blob([messageText()], {type: 'text/plain;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'consulta-casa-regularizada.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
