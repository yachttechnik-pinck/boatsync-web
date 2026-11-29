// Kontaktformular: sendet erst beim Absenden an den Formulardienst (Formspark).
// Ohne JavaScript schickt das Formular normal ab und kommt über _redirect zurück.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var en = document.documentElement.lang === 'en';
  var T = en ? {
    sending: 'Sending …',
    ok: 'Thank you! Your message has been sent. We will get back to you soon.',
    err: 'Sorry, the message could not be sent. Please try again or write to info@boatsync.cloud.',
    missing: 'Please fill in name, a valid email address and your message, and tick the consent box.'
  } : {
    sending: 'Wird gesendet …',
    ok: 'Danke! Deine Nachricht ist angekommen. Wir melden uns bald.',
    err: 'Das hat leider nicht geklappt. Bitte versuch es noch einmal oder schreib an info@boatsync.cloud.',
    missing: 'Bitte Name, eine gültige E-Mail-Adresse und die Nachricht ausfüllen und das Häkchen zum Datenschutz setzen.'
  };
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');

  function show(msg, kind) {
    status.textContent = msg;
    status.className = 'form-status' + (kind ? ' ' + kind : '');
  }

  // Rückkehr nach Versand ohne JavaScript
  if (/[?&](gesendet|sent)=1/.test(location.search)) {
    show(T.ok, 'ok');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      show(T.missing, 'err');
      var bad = form.querySelector(':invalid');
      if (bad) bad.focus();
      return;
    }
    var data = {};
    new FormData(form).forEach(function (v, k) { if (k !== '_redirect') data[k] = v; });
    if (data._honeypot) { show(T.ok, 'ok'); form.reset(); return; }

    button.disabled = true;
    show(T.sending, '');
    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      form.reset();
      show(T.ok, 'ok');
    }).catch(function () {
      show(T.err, 'err');
    }).then(function () {
      button.disabled = false;
    });
  });
})();
