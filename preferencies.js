// En les previsualitzacions només es desa la tria, sense cap connexió analítica.
(() => {
  const panel = document.getElementById('lt-cookie-panel');
  if (!panel) return;

  const key = 'lt-preferencies-v1';
  const version = 1;
  const lifetime = 180 * 24 * 60 * 60;
  const id = panel.dataset.measurement;
  const live = panel.dataset.mode === 'public'
    && /^G-[A-Z0-9]+$/.test(id)
    && ['tecnologa.cat', 'www.tecnologa.cat'].includes(location.hostname)
    && location.protocol === 'https:';
  const options = document.getElementById('lt-cookie-options');
  const configure = panel.querySelector('[data-configure]');
  const enabled = panel.querySelector('[data-analytics]');
  let tag = null;
  let lastTrigger = null;
  let timer;
  let inMemory = null;

  function choice() {
    let value;
    try {
      const saved = localStorage.getItem(key);
      value = saved === null ? inMemory : JSON.parse(saved);
    } catch {
      value = inMemory;
    }
    if (value?.version !== version || typeof value.accepted !== 'boolean'
        || !Number.isSafeInteger(value.when) || value.when > Date.now()
        || Date.now() >= value.when + lifetime * 1000) {
      inMemory = null;
      if (value) {
        try { localStorage.removeItem(key); } catch { /* Emmagatzematge bloquejat. */ }
      }
      return null;
    }
    return value;
  }

  function clearAnalyticsCookies() {
    const suffix = id.replace(/^G-/, '');
    for (const name of ['_ga', '_ga_' + suffix]) {
      // GA4 es configura per al host actual. També netegem la variant de domini
      // de la mateixa propietat si es va fer servir abans d'aquesta versió.
      for (const domain of ['', '; Domain=' + location.hostname, '; Domain=tecnologa.cat']) {
        document.cookie = name + '=; Path=/; Max-Age=0; SameSite=Lax; Secure' + domain;
      }
    }
  }

  function startAnalytics() {
    if (!live || tag) return;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
      analytics_storage: 'denied'
    });
    gtag('consent', 'update', {analytics_storage: 'granted'});
    gtag('js', new Date());
    let referrer = '';
    try { if (document.referrer) referrer = new URL(document.referrer).origin; } catch { /* Referència absent. */ }
    gtag('config', id, {
      send_page_view: true,
      page_location: location.origin + location.pathname,
      page_referrer: referrer,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none',
      cookie_path: '/',
      cookie_flags: 'SameSite=Lax;Secure',
      cookie_update: false,
      cookie_expires: lifetime
    });
    tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }

  function stopAnalytics() {
    if (!live) return;
    window['ga-disable-' + id] = true;
    if (tag) {
      clearAnalyticsCookies();
      tag.remove();
      // Una etiqueta ja executada conserva els seus listeners fins a sortir
      // del document. La nova càrrega aplica la tria abans de qualsevol etiqueta.
      location.reload();
    }
  }

  function showOptions(open) {
    options.hidden = !open;
    configure.setAttribute('aria-expanded', String(open));
  }

  function sync() {
    clearTimeout(timer);
    const saved = choice();
    enabled.checked = saved?.accepted === true;
    if (enabled.checked) startAnalytics();
    else stopAnalytics();
    panel.hidden = saved !== null || panel.dataset.mode === 'off';
    if (!panel.hidden) showOptions(false);
    // Les pestanyes obertes durant molt de temps també han de respectar la caducitat.
    if (saved) timer = setTimeout(sync, Math.min(2147483647, saved.when + lifetime * 1000 - Date.now() + 1));
  }

  function setChoice(accepted) {
    const value = {version, accepted, when:Date.now()};
    try {
      localStorage.setItem(key, JSON.stringify(value));
      inMemory = null;
    } catch {
      // Si el navegador no admet desar preferències, només valen per al document.
      inMemory = value;
    }
    sync();
    if (lastTrigger) lastTrigger.focus();
  }

  panel.querySelector('[data-choice="no"]').addEventListener('click', () => setChoice(false));
  panel.querySelector('[data-choice="yes"]').addEventListener('click', () => setChoice(true));
  panel.querySelector('[data-save]').addEventListener('click', () => setChoice(enabled.checked));
  configure.addEventListener('click', () => showOptions(options.hidden));
  for (const trigger of document.querySelectorAll('[data-cookie-settings]')) {
    trigger.addEventListener('click', event => {
      event.preventDefault();
      lastTrigger = trigger;
      enabled.checked = choice()?.accepted === true;
      panel.hidden = false;
      showOptions(true);
      panel.querySelector('h2').focus();
    });
  }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      inMemory = null;
      sync();
    }
  });
  window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
  sync();
})();
