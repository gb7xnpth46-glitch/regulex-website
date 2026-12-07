/* Enquiry forms and contact tracking. One handler for every form named "contact":
   sends it to Netlify Forms without leaving the page and reports the enquiry to
   Google Analytics (generate_lead), as well as clicks on email and phone links. */
(function () {
  var w = window, d = document;
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  function track(name, params) {
    try {
      params = params || {};
      params.page_path = location.pathname;
      /* The Google tag is loaded through Tag Manager; without an explicit
         destination it ignores events sent from the page (checked 7 Dec 2026). */
      params.send_to = 'G-6584CLHQLY';
      gtag('event', name, params);
    } catch (e) {}
  }

  d.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('mailto:') === 0) track('contact_email_click', { link_location: a.className || 'text' });
    else if (h.indexOf('tel:') === 0) track('contact_phone_click', { link_location: a.className || 'text' });
  }, true);

  if (!w.fetch || !w.URLSearchParams || !w.FormData) return;
  [].forEach.call(d.querySelectorAll('form[name=contact]'), function (f) {
    var done = f.nextElementSibling;
    var started = false;
    f.addEventListener('focusin', function () {
      if (started) return;
      started = true;
      track('lead_form_start', { form_location: f.getAttribute('data-lead') || 'home' });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var b = f.querySelector('button[type=submit]'), m = f.querySelector('.cf-msg,.lf-msg');
      if (b) b.disabled = true;
      if (m) { m.className = m.className.replace(' err', ''); m.textContent = 'Sending…'; }
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(f)).toString()
      }).then(function (r) {
        if (!r.ok) throw 0;
        track('generate_lead', { form_location: f.getAttribute('data-lead') || 'home' });
        f.reset();
        if (m) m.textContent = '';
        if (done && done.hasAttribute('hidden')) {
          f.hidden = true;
          done.hidden = false;
          var h = done.querySelector('[tabindex]');
          if (h) h.focus();
        } else if (m) {
          m.textContent = 'Thank you. Your request has been sent and we will reply by email.';
        }
      }).catch(function () {
        if (m) { m.className += ' err'; m.textContent = 'Sorry, the request could not be sent. Please write to info@regulex-legal.com.'; }
      }).finally(function () { if (b) b.disabled = false; });
    });
    var again = done && done.querySelector ? done.querySelector('.cf-again') : null;
    if (again) again.addEventListener('click', function () {
      done.hidden = true;
      f.hidden = false;
      var n = f.querySelector('input[name=name]');
      if (n) n.focus();
    });
  });
})();
