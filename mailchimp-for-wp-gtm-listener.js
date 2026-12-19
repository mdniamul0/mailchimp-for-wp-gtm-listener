/* Mailchimp for WP listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnMc4wpBasic) return; // tag added twice: run once
  window.__mdnMc4wpBasic = true;
  window.dataLayer = window.dataLayer || [];

  // Same early queue that Mailchimp for WP prints in the page head.
  // It lets this code run even when GTM loads before the plugin.
  window.mc4wp = window.mc4wp || {
    listeners: [],
    forms: { on: function (evt, cb) { window.mc4wp.listeners.push({ event: evt, callback: cb }); } }
  };
  if (!window.mc4wp.forms || typeof window.mc4wp.forms.on !== 'function') return;

  var lastPush = {};

  // "subscribed" fires after a successful sign-up (page reload or AJAX).
  // It does not fire on errors or on unsubscribe forms.
  window.mc4wp.forms.on('subscribed', function (form) {
    if (!form || typeof form !== 'object') return;
    var id = String(form.id || '');
    var now = new Date().getTime();
    if (lastPush[id] && now - lastPush[id] < 3000) return; // same submit seen twice
    lastPush[id] = now;

    window.dataLayer.push({
      event: 'mc4wp_form_submit',
      form_id: id,
      form_name: form.name || '',
      page_path: window.location.pathname
    });
  });
})();
