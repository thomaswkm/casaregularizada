const whatsappNumber = document.querySelector('[data-number]')?.dataset.number ?? '';
const menu = document.querySelector('header nav');
const toggle = document.querySelector('.toggle');
const form = document.querySelector('form');
const service = form?.elements.servicio;
const quote = form?.querySelector('output');

function updateQuote() {
  if (!service || !quote) return;
  const price = service.selectedOptions[0]?.dataset.price;
  quote.value = price ? `Valor referencial: ${price}` : '';
}

if (service) {
  const requestedService = new URLSearchParams(location.search).get('servicio');
  if (requestedService && [...service.options].some(option => option.value === requestedService)) {
    service.value = requestedService;
  }
  service.onchange = updateQuote;
  updateQuote();
}

function setMenu(open) {
  if (!menu || !toggle) return;
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  if (open) menu.querySelector('a')?.focus();
}
if (toggle && menu) {
  toggle.onclick = () => setMenu(!menu.classList.contains('open'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
}
document.querySelectorAll('a').forEach(link => {
  link.onclick = () => {
    setMenu(false);
    if (service && link.dataset.servicio && !service.disabled) {
      service.value = link.dataset.servicio;
      updateQuote();
    }
  };
});

const landscape = document.querySelector('.landscape');
if (landscape) {
  const photos = [
    ['house', landscape.alt],
    ['modern', 'Sala de estar con ventanales hacia el jardín'],
    ['wood', 'Fachada de vivienda de dos pisos con jardín delantero']
  ];
  let current = 0;
  document.querySelectorAll('.slider button').forEach((button, index) => {
    button.onclick = () => {
      current = (current + (index ? 1 : -1) + photos.length) % photos.length;
      const [file, alt] = photos[current];
      landscape.src = `/assets/images/${file}.webp`;
      landscape.alt = alt;
      document.querySelector('.slider span').textContent = `0${current + 1} / 03`;
    };
  });
}

const preview = document.querySelector('#preview');
const draft = preview?.querySelector('textarea');
const statusText = preview?.querySelector('[role="status"]');
const live = /^[1-9]\d{7,14}$/.test(whatsappNumber);

function showPreview(channel, message) {
  if (!preview || !draft || !statusText) return;
  preview.querySelector('.label').textContent = channel;
  draft.value = message;
  statusText.textContent = 'Vista previa de prueba. No se enviará ningún mensaje.';
  preview.showModal();
}
function openWhatsApp(event) {
  const message = event.currentTarget.dataset.message
    || '¡Hola, Casa Regularizada! Quisiera consultar por la regularización de mi vivienda.';
  if (live) {
    location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    return;
  }
  showPreview('WhatsApp', message);
}
document.querySelectorAll('.wa-float, .wa-contact').forEach(button => {
  button.addEventListener('click', openWhatsApp);
});
if (preview && draft && statusText) {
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
}

if (form && service && quote) {
  function messageText() {
    return [
      '¡Hola, Casa Regularizada! Me gustaría recibir una cotización.',
      [service.selectedOptions[0].text, quote.value].filter(Boolean).join('\n'),
      form.elements.consulta.value.trim() || '¿Qué antecedentes necesitan para evaluar mi caso?'
    ].join('\n\n');
  }

  const send = form.querySelector('[type=submit]');
  const result = document.querySelector('#resultado');
  const fields = [form.elements.nombre, form.elements.correo, service, form.elements.consulta];
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  const sitekey = local ? '1x00000000000000000000AA' : form.dataset.sitekey;
  let token, widget, lastPayload, submissionId;
  let sending = false;

  function verificationFailed() {
    token = null;
    send.disabled = true;
    if (!sending) result.textContent = 'No se pudo verificar la solicitud. Revisa tu conexión o guarda una copia antes de recargar.';
  }

  if (sitekey) {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onerror = verificationFailed;
    script.onload = () => {
      widget = window.turnstile.render('#turnstile', {
        sitekey, action: 'consulta', size: 'flexible', language: 'es',
        callback(value) {
          token = value;
          send.disabled = sending;
        },
        'expired-callback': () => {
          token = null;
          send.disabled = true;
        },
        'error-callback': verificationFailed,
      });
    };
    document.head.append(script);
  } else {
    result.textContent = 'El envío aún no está habilitado. Puedes guardar una copia en tu dispositivo.';
  }

  form.onsubmit = async event => {
    event.preventDefault();
    if (sending || !token) return;
    const datos = {
      nombre: form.elements.nombre.value.trim(),
      correo: form.elements.correo.value.trim(),
      servicio_id: service.value,
      mensaje: form.elements.consulta.value,
    };
    const payload = JSON.stringify(datos);
    if (payload !== lastPayload) {
      submissionId = crypto.randomUUID();
      lastPayload = payload;
    }
    sending = true;
    send.disabled = true;
    fields.forEach(field => field.disabled = true);
    result.textContent = 'Enviando consulta…';
    try {
      const response = await fetch(form.action, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...datos, envio_id: submissionId, token }),
        signal: AbortSignal.timeout(15000), redirect: 'error',
      });
      if (response.status === 400 || response.status === 413) {
        result.textContent = 'Revisa el nombre, el formato del correo y la extensión del mensaje.';
      } else if (response.status === 429) {
        result.textContent = 'Demasiados intentos. Espera un minuto y vuelve a enviar.';
      } else if (response.status === 403) {
        result.textContent = 'Falló la verificación. Vuelve a intentarlo.';
      } else if (response.ok && (await response.json()).ok === true) {
        result.textContent = 'Tu consulta se guardó correctamente.';
        lastPayload = submissionId = null;
        form.reset();
        updateQuote();
      } else {
        throw new Error();
      }
    } catch {
      result.textContent = 'No pudimos confirmar el envío. Inténtalo de nuevo o guarda una copia en tu dispositivo.';
    } finally {
      fields.forEach(field => field.disabled = false);
      sending = false;
      token = null;
      window.turnstile.reset(widget);
    }
  };
  document.querySelector('#save').onclick = () => {
    const file = new Blob([messageText()], {type: 'text/plain;charset=utf-8'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'consulta-casa-regularizada.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
}
