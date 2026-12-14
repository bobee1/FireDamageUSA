(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var form = document.querySelector('form[data-lead-form]');
  if (!form) return;
  var status = form.querySelector('.form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    data.page = location.pathname;
    status.textContent = 'Sending...';
    fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok) { form.reset(); if (window.gtag) window.gtag('event', 'generate_lead', { page_path: location.pathname }); status.textContent = 'Thank you. Your request was sent. If the fire just happened or the home is open to weather, call now.'; }
        else { status.textContent = (res.j && res.j.error) || 'Something went wrong. Please call instead.'; }
      })
      .catch(function () { status.textContent = 'Could not send. Please call instead.'; });
  });
})();
