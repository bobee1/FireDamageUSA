// Google Analytics 4. Loads only on the live domain, so staging and local tests stay out of reports.
(function () {
  var ID = 'G-0VPH9EL4SF';
  if (location.hostname !== 'sootmend.us' && location.hostname !== 'www.sootmend.us') return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID);
  // Count phone taps as calls (key event for a call-driven site).
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (a) gtag('event', 'phone_call_click', { link_url: a.getAttribute('href'), page_path: location.pathname });
  });
})();
