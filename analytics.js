// Usage tracking and pilot links. Works with no setup: if config.js has no
// PostHog key, events are only logged to the browser console.
(function () {
  const C = window.HABITI_CONFIG || {};

  // Channel attribution: share links like  …/index.html?src=linkedin
  const q = new URLSearchParams(location.search);
  let src = q.get('src') || q.get('utm_source');
  try {
    if (src) sessionStorage.setItem('habiti_src', src);
    else src = sessionStorage.getItem('habiti_src');
  } catch (e) {}
  window.HABITI_SRC = src || 'direct';

  const queue = [];
  window.track = function (event, props) {
    const p = Object.assign({ src: window.HABITI_SRC, page: location.pathname.split('/').pop() || 'index.html' }, props || {});
    try { console.debug('[habiti]', event, p); } catch (e) {}
    if (window.posthog && window.posthog.__loaded) window.posthog.capture(event, p);
    else queue.push([event, p]);
  };

  if (C.posthogKey) {
    const host = (C.posthogHost || 'https://eu.i.posthog.com').replace(/\/$/, '');
    const s = document.createElement('script');
    s.async = true;
    s.src = host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
    s.onload = function () {
      try {
        window.posthog.init(C.posthogKey, {
          api_host: host,
          persistence: 'localStorage',            // no cookies
          person_profiles: 'identified_only',
          session_recording: { maskAllInputs: true },
          loaded: function (ph) {
            ph.register({ src: window.HABITI_SRC });
            while (queue.length) { const e = queue.shift(); ph.capture(e[0], e[1]); }
          }
        });
      } catch (e) {}
    };
    document.head.appendChild(s);
  }

  // Links for the pilot buttons; falls back to email, then to the join section.
  window.formLink = function (kind) {
    const url = C[kind + 'FormUrl'];
    if (url) return url;
    if (C.contactEmail) return 'mailto:' + C.contactEmail + '?subject=' + encodeURIComponent('Habiti Rent Record: ' + kind);
    return null;
  };

  // Any element with data-form="employee|employer|feedback" becomes a pilot link.
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-form]').forEach(function (a) {
      const kind = a.dataset.form, url = window.formLink(kind);
      if (url) { a.href = url; if (!url.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener'; } }
      else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.title = 'Sign-up opens soon'; a.style.opacity = '.55'; }
      a.addEventListener('click', function () { track('cta_click', { kind: kind, where: a.dataset.where || '' }); });
    });
  });
})();
