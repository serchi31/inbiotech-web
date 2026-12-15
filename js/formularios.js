// Envía los formularios a Google Forms (sin servidor propio). Si no hay URL configurada,
// funciona en modo vista previa: valida y muestra el mensaje, pero NO envía ni guarda nada.
(function () {
  var cfg = window.INBIOTECH_CONFIG || {};
  if (cfg.OPERATIVA) {
    document.querySelectorAll('[data-operativa]').forEach(function (e) { e.hidden = false; });
    document.querySelectorAll('[data-pendiente]').forEach(function (e) { e.hidden = true; });
  }
  var fh = document.getElementById('fecha-hoja');
  if (fh) fh.textContent = new Date().toLocaleDateString('es-PE', { timeZone: 'America/Lima' });
  // Sin URL de Google Forms configurada, los formularios se reemplazan por contacto directo
  // (así el sitio publicado nunca aparenta recibir datos que no guarda).
  [['form-contacto', cfg.CONTACTO_URL, 'Por ahora, escríbanos por WhatsApp o al correo y le responderemos. Usaremos sus datos solo para atender su consulta (ver Política de Privacidad). No solicite medicamentos con receta por este medio.'],
   ['form-reclamos', cfg.RECLAMOS_URL, 'El formulario virtual se está habilitando. Mientras tanto puede presentar su reclamo o queja escribiendo a INBIOTECHPERU@gmail.com o por WhatsApp, indicando nombre, documento, domicilio, detalle y pedido; le enviaremos la constancia por el mismo medio.']
  ].forEach(function (x) {
    var f = document.getElementById(x[0]);
    if (f && !x[1]) {
      var d = document.createElement('div'); d.className = 'card vidrio';
      d.innerHTML = '<p></p><p><a href="privacidad.html">Política de Privacidad</a></p><p><a class="btn" href="https://wa.me/51922226349" rel="noopener">Escribir por WhatsApp</a> &nbsp; <a href="mailto:INBIOTECHPERU@gmail.com">INBIOTECHPERU@gmail.com</a></p>';
      d.firstChild.textContent = x[2];
      f.replaceWith(d);
    }
  });
  function msg(el, clase, texto) { el.className = 'estado ' + clase; el.textContent = texto; }

  function enviar(form, url, mapa, valores, el, okTexto) {
    if (!url) {
      msg(el, 'info', 'Vista previa: el formulario aún no está conectado, no se envió ni se guardó ningún dato. Mientras tanto escríbanos a INBIOTECHPERU@gmail.com.');
      return;
    }
    var datos = new FormData();
    Object.keys(valores).forEach(function (k) { if (mapa[k]) datos.append(mapa[k], valores[k]); });
    msg(el, 'info', 'Enviando…');
    fetch(url, { method: 'POST', mode: 'no-cors', body: datos }).then(function () {
      form.reset(); msg(el, 'ok', okTexto);
    }).catch(function () {
      msg(el, 'err', 'No se pudo enviar. Inténtelo de nuevo o escríbanos a INBIOTECHPERU@gmail.com.');
    });
  }
  function v(f, n) { var x = f.elements[n]; return x ? (x.type === 'checkbox' ? x.checked : x.value.trim()) : ''; }

  var c = document.getElementById('form-contacto');
  if (c) c.addEventListener('submit', function (e) {
    e.preventDefault();
    var el = document.getElementById('estado-contacto');
    if (v(c, 'sitio_web')) return;                       // honeypot anti-spam
    if (!v(c, 'c_tratamiento')) { msg(el, 'err', 'Debe aceptar el tratamiento de sus datos para poder atender su consulta.'); return; }
    var textoConsent = ['t-tratamiento', 't-whatsapp', 't-correo'].map(function (i) { return document.getElementById(i).textContent.trim().replace(/\s+/g, ' '); }).join(' | ') + ' [' + (cfg.VERSION_CONSENTIMIENTO || '') + ']';
    enviar(c, cfg.CONTACTO_URL, cfg.CONTACTO_CAMPOS, {
      nombre: v(c, 'nombre'), cargo: v(c, 'cargo'), establecimiento: v(c, 'establecimiento'),
      tipo: v(c, 'tipo'), whatsapp: v(c, 'whatsapp'), correo: v(c, 'correo'), mensaje: v(c, 'mensaje'),
      consentimientoWhatsapp: v(c, 'c_whatsapp') ? 'Sí, acepto' : 'No',
      consentimientoCorreo: v(c, 'c_correo') ? 'Sí, acepto' : 'No',
      textoConsentimiento: textoConsent, pieza: 'web-formulario-contacto', canal: 'web'
    }, el, 'Enviamos su consulta. Le responderemos por el medio que nos indicó. Si no recibe respuesta en unos días, escríbanos a INBIOTECHPERU@gmail.com. Recuerde que aún no comercializamos productos.');
  });

  var r = document.getElementById('form-reclamos');
  if (r) r.addEventListener('submit', function (e) {
    e.preventDefault();
    var el = document.getElementById('estado-reclamos');
    if (v(r, 'sitio_web')) return;
    enviar(r, cfg.RECLAMOS_URL, cfg.RECLAMOS_CAMPOS, {
      nombre: v(r, 'nombre'), tipoDoc: v(r, 'tipoDoc'), numDoc: v(r, 'numDoc'), domicilio: v(r, 'domicilio'), menor: v(r, 'menor') ? 'Sí' : 'No',
      telefono: v(r, 'telefono'), correo: v(r, 'correo'), tipo: v(r, 'tipo'), bien: v(r, 'bien'),
      monto: v(r, 'monto'), detalle: v(r, 'detalle'), pedido: v(r, 'pedido'),
      fecha: new Date().toLocaleString('es-PE', { timeZone: 'America/Lima' })
    }, el, 'Enviamos su hoja de reclamación. Recibirá la constancia en su correo; si no la recibe en 24 horas, escríbanos a INBIOTECHPERU@gmail.com.');
  });
})();
