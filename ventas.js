/* Ejemplo por negocio, recomendación, cotización y herramientas gratis. */
(function () {
  'use strict';

  const { uno, whatsapp } = window.KUANTIS;
  const chat = (text) => 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(text);
  const $ = (selector, root) => (root || document).querySelector(selector);

  const PLANS = { basic: 'Para Empezar', pro: 'Equipo en Marcha', business: 'Operación Grande' };

  /* Con el sistema en internet, los botones de cuenta gratis llevan al registro. Antes, a WhatsApp. */
  document.querySelectorAll('[data-free]').forEach((a) => {
    const plan = PLANS[a.dataset.plan];
    a.href = uno ? uno + '/login?mode=register' : chat(plan ? 'Hola, quiero probar 14 días Kuantis Uno. Me interesa el plan ' + plan + '.' : 'Hola, quiero abrir mi cuenta gratis de Kuantis Uno.');
  });
  if (uno) document.querySelectorAll('[data-waiting]').forEach((el) => el.remove());

  /* ---------- Precios por mes o por año ---------- */
  const plans = $('.plan-switch');
  if (plans) {
    const lines = document.querySelectorAll('.plan-save, .plan-jump');
    lines.forEach((el) => { el.dataset.month = el.textContent; });
    plans.addEventListener('click', (e) => {
      const period = e.target.value;
      if (!period) return;
      plans.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.value === period)));
      document.querySelectorAll('.plan-price').forEach((el) => {
        el.firstChild.textContent = el.dataset[period];
        el.lastChild.textContent = period === 'year' ? 'al año' : 'al mes';
      });
      lines.forEach((el) => { el.textContent = el.dataset[period]; });
    });
    plans.hidden = false;

    /* La respuesta señala el plan que sirve. */
    const ask = $('.plan-ask');
    ask.addEventListener('click', (e) => {
      const id = e.target.value;
      if (!id) return;
      ask.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.value === id)));
      $('strong', ask).textContent = PLANS[id];
      document.querySelectorAll('[data-plan-card]').forEach((card) => {
        const mine = card.dataset.planCard === id;
        card.classList.toggle('plan-main', mine);
        $('.btn', card).classList.toggle('btn-solid', mine);
        $('.btn', card).classList.toggle('btn-line', !mine);
      });
    });
    ask.hidden = false;

    /* El chat flotante tapaba los botones: se esconde mientras se ven los planes, salvo que esté abierto. */
    const chatApi = window.Tawk_API = window.Tawk_API || {};
    let choosing = false;
    const place = () => {
      if (!chatApi.hideWidget || (choosing && chatApi.isChatMaximized && chatApi.isChatMaximized())) return;
      chatApi[choosing ? 'hideWidget' : 'showWidget']();
    };
    const loaded = chatApi.onLoad;
    chatApi.onLoad = function () { if (loaded) loaded.apply(this, arguments); place(); };
    new IntersectionObserver(([entry]) => { choosing = entry.isIntersecting; place(); }).observe($('.plans'));
  }

  /* ---------- Ejemplo por negocio ---------- */
  const TYPES = {
    restaurant: { pill: 'Restaurante', name: 'Tu restaurante', domain: 'turestaurante.com', title: 'Ven con hambre', text: 'Mira la carta, reserva tu mesa o pide desde donde estés.', buttons: ['Reservar mesa', 'Ver la carta'], modules: 'pedidos, mesas y cocina, reservas y caja', bg: '#1f1510', fg: '#fff', accent: '#b45309' },
    salon: { pill: 'Salón', name: 'Tu salón', domain: 'tusalon.com', title: 'Tu cita, a la hora que te sirve', text: 'Elige el servicio y agenda sin esperar a que te contesten.', buttons: ['Agendar cita', 'Ver servicios'], modules: 'citas, recordatorios, tarjeta de sellos y caja', bg: '#fbeef3', fg: '#3b1023', accent: '#9d174d' },
    retail: { pill: 'Tienda', name: 'Tu tienda', domain: 'tutienda.com', title: 'Lo que buscas, sin dar vueltas', text: 'Mira el catálogo y pide para recoger o recibir en casa.', buttons: ['Ver el catálogo', 'Preguntar'], modules: 'catálogo, pedidos, inventario y caja', bg: '#e9f3ee', fg: '#0d2b20', accent: '#166534' },
    hotel: { pill: 'Hotel', name: 'Tu hotel', domain: 'tuhotel.com', title: 'Quédate unos días', text: 'Conoce las habitaciones y reserva directo con nosotros.', buttons: ['Reservar', 'Cómo llegar'], modules: 'reservas, chat y cuentas de cobro', bg: '#12324a', fg: '#fff', accent: '#0e7490' },
    generic: { pill: 'Servicios', name: 'Tu empresa', domain: 'tuempresa.com', title: 'Cuéntanos qué necesitas', text: 'Pide una visita o una cotización y recibe una respuesta clara.', buttons: ['Pedir visita', 'Cotizar'], modules: 'visitas, cuentas de cobro, tickets y chat', bg: '#22242c', fg: '#fff', accent: '#2B54FF' }
  };
  const pills = $('.demo-types');
  if (pills) {
    const page = $('.demo-body');
    const put = (key, value) => { $('[data-demo="' + key + '"]').textContent = value; };
    const show = (key) => {
      const t = TYPES[key];
      ['name', 'domain', 'title', 'text', 'modules'].forEach((k) => put(k, t[k]));
      $('[data-demo="buttons"]').replaceChildren(...t.buttons.map((label) => Object.assign(document.createElement('span'), { textContent: label })));
      page.style.setProperty('--demo-bg', t.bg);
      page.style.setProperty('--demo-fg', t.fg);
      page.style.setProperty('--demo-accent', t.accent);
      pills.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.value === key)));
      const same = $('#quote input[name="type"][value="' + key + '"]');
      if (same) { same.checked = true; advise(); }
    };
    Object.entries(TYPES).forEach(([key, t]) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', value: key, textContent: t.pill });
      b.addEventListener('click', () => show(key));
      pills.append(b);
    });
    show('restaurant');
  }

  /* ---------- Recomendación y cotización ---------- */
  const MODULES = {
    book: { restaurant: 'reservas de mesas', hotel: 'reservas', any: 'citas en línea' },
    order: { any: 'menú o catálogo con pedidos' },
    cash: { any: 'caja e inventario' },
    answer: { any: 'chat con asistente de inteligencia artificial' }
  };
  function answers() {
    const data = new FormData($('#quote'));
    return { type: data.get('type'), needs: data.getAll('need'), site: data.get('site'), message: String(data.get('message') || '').trim(), data };
  }
  function recommend({ type, needs, site }) {
    const modules = Object.keys(MODULES).filter((k) => needs.includes(k)).map((k) => MODULES[k][type] || MODULES[k].any);
    const wantsPage = site !== 'yes' || needs.includes('found');
    /* Lo que trae cada plan sale de los planes de Kuantis Uno. */
    const plan = needs.includes('cash') || needs.includes('answer') ? PLANS.pro : PLANS.basic;
    if (needs.length === 1 && needs[0] === 'custom') return { title: 'Un sistema a medida', text: 'Empecemos por una conversación de 10 a 30 minutos para entender el proceso y decirte qué tiene sentido construir.', interest: 'custom' };
    if (!modules.length) return wantsPage
      ? { title: 'Una página web', text: (site === 'old' ? 'Renovamos la que tienes. ' : '') + 'Mientras la hacemos, puedes usar gratis tu página de enlaces con QR.', interest: 'website' }
      : { title: 'Una cuenta gratis', text: 'Ya tienes página. Prueba el sistema 14 días y decide si te sirve.', interest: 'system' };
    const list = modules.length > 1 ? modules.slice(0, -1).join(', ') + ' y ' + modules.at(-1) : modules[0];
    return {
      title: wantsPage ? 'Página web más plan ' + plan : 'Kuantis Uno, plan ' + plan,
      text: 'Con ' + list + '. ' + 'Puedes probarlo 14 días antes de pagar.' + (needs.includes('custom') ? ' Lo que sea propio de tu empresa lo revisamos aparte.' : ''),
      interest: wantsPage ? 'both' : 'system'
    };
  }
  function advise() {
    const a = answers();
    const box = $('#advice');
    const r = a.needs.length ? recommend(a) : null;
    const p = (text, cls) => Object.assign(document.createElement('p'), { textContent: text, className: cls || '' });
    box.replaceChildren(...(r ? [Object.assign(document.createElement('h3'), { textContent: r.title }), p(r.text)] : [p('Marca lo que quieres resolver y aquí verás qué te recomendamos.', 'muted')]));
  }

  const form = $('#quote');
  if (form) {
    form.addEventListener('change', advise);
    advise();
    const fields = $('.lead-fields', form);
    if (uno) {
      fields.hidden = false;
      fields.querySelectorAll('[name="name"], [name="phone"], [name="consent"]').forEach((el) => { el.required = true; });
      $('[data-privacy]').href = uno + '/privacidad';
    }
    const label = (name, value) => $('input[name="' + name + '"][value="' + value + '"] + span', form).textContent;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const a = answers();
      const state = $('.form-state', form);
      if (!a.needs.length) { state.textContent = 'Marca al menos una cosa que quieras resolver.'; return; }
      const r = recommend(a);
      const summary = ['Negocio: ' + label('type', a.type), 'Necesito: ' + a.needs.map((n) => label('need', n)).join(', '), 'Página web: ' + label('site', a.site), 'Recomendación: ' + r.title].concat(a.message ? ['Nota: ' + a.message] : []).join('\n');
      if (uno) {
        /* Se guarda sin hacer esperar: si falla, el mensaje de WhatsApp llega igual. */
        fetch(uno + '/api/public/leads', {
          method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: a.data.get('name'), phone: a.data.get('phone'), consent: a.data.get('consent') === 'on', website: a.data.get('website'), businessType: a.type, interest: r.interest, message: summary, source: 'kuantisdev.com' })
        }).catch(() => {});
      }
      const url = chat('Hola, vengo de kuantisdev.com.\n' + summary);
      if (!window.open(url, '_blank')) window.location.href = url;
      state.textContent = 'Abrimos WhatsApp con tu mensaje. Revísalo y envíalo.';
    });
  }

  /* ---------- Generador de QR ---------- */
  const qr = $('#qr-tool');
  if (qr) {
    const canvas = $('#qr-canvas');
    const state = $('.form-state', qr);
    const buttons = qr.querySelectorAll('button');
    const save = (href, name) => Object.assign(document.createElement('a'), { href, download: name }).click();
    /* Un color muy claro no lo leen las cámaras. */
    const dark = (hex) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
      return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05) >= 4.5;
    };
    const options = (width) => ({ width, margin: 4, errorCorrectionLevel: 'M', color: { dark: qr.color.value, light: '#ffffff' } });
    const draw = async () => {
      const text = qr.text.value.trim();
      const ok = dark(qr.color.value);
      buttons.forEach((b) => { b.disabled = !text || !ok; });
      state.textContent = ok ? '' : 'Ese color es muy claro para que las cámaras lo lean. Escoge uno más oscuro.';
      try {
        await window.QRCode.toCanvas(canvas, text || 'https://kuantisdev.com', options(280));
        canvas.style.opacity = text && ok ? '1' : '0.15';
      } catch (err) {
        buttons.forEach((b) => { b.disabled = true; });
        state.textContent = 'El texto es muy largo para un QR.';
      }
    };
    qr.addEventListener('input', draw);
    qr.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (buttons[0].disabled) return;
      save(await window.QRCode.toDataURL(qr.text.value.trim(), options(1200)), 'codigo-qr.png');
    });
    $('#qr-svg').addEventListener('click', async () => {
      const url = URL.createObjectURL(new Blob([await window.QRCode.toString(qr.text.value.trim(), { ...options(1200), type: 'svg' })], { type: 'image/svg+xml' }));
      save(url, 'codigo-qr.svg');
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    draw();
  }

  /* ---------- Enlace de WhatsApp ---------- */
  const wa = $('#wa-tool');
  if (wa) {
    const out = $('#wa-link');
    const go = $('#wa-try');
    const button = $('button', wa);
    const state = $('.form-state', wa);
    const link = () => {
      let digits = wa.phone.value.replace(/\D/g, '');
      if (digits.length === 10 && digits[0] === '3') digits = '57' + digits;
      if (digits.length < 11 || digits.length > 15) return null;
      const text = wa.text.value.trim();
      return 'https://wa.me/' + digits + (text ? '?text=' + encodeURIComponent(text) : '');
    };
    const draw = () => {
      const url = link();
      button.disabled = !url;
      go.hidden = !url;
      if (url) go.href = url;
      out.textContent = url || (wa.phone.value.trim() ? 'Revisa el número: un celular de Colombia tiene 10 dígitos.' : 'Escribe tu celular para ver el enlace.');
      state.textContent = '';
    };
    wa.addEventListener('input', draw);
    wa.addEventListener('submit', async (e) => {
      e.preventDefault();
      const url = link();
      if (!url) return;
      try {
        await navigator.clipboard.writeText(url);
        state.textContent = 'Enlace copiado.';
      } catch (err) {
        state.textContent = 'No se pudo copiar solo. Selecciona el enlace y cópialo.';
      }
    });
    draw();
  }
})();
