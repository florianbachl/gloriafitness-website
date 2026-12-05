(function () {
  // Mobile-Menü
  var btn = document.querySelector('.menu-btn');
  var links = document.querySelector('.menu-links');
  function closeMenu(focusBtn) {
    if (!links || !links.classList.contains('open')) return;
    links.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Menü öffnen');
    closeSub();
    if (focusBtn) btn.focus();
  }
  if (btn && links) {
    btn.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
      if (!open) closeSub();
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) closeMenu(false);
    });
  }

  // Untermenü "Training" (Disclosure, kein ARIA-Menü): Klick/Enter/Leertaste, Esc, Klick außerhalb, Fokus verlässt Gruppe
  var group = document.querySelector('.nav-group');
  var subBtn = group && group.querySelector('.nav-sub-btn');
  function closeSub(focus) {
    if (!subBtn || subBtn.getAttribute('aria-expanded') !== 'true') return false;
    subBtn.setAttribute('aria-expanded', 'false');
    if (focus) subBtn.focus();
    return true;
  }
  if (subBtn) {
    subBtn.addEventListener('click', function () {
      subBtn.setAttribute('aria-expanded', subBtn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
    });
    group.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !group.contains(e.relatedTarget)) closeSub();
    });
    document.addEventListener('click', function (e) {
      if (!group.contains(e.target)) closeSub();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (group && group.contains(document.activeElement) && closeSub(true)) return;
    if (closeSub()) return;
    closeMenu(true);
  });

  // Calendly erst laden, wenn der Kalender in die Nähe des Viewports kommt oder ein
  // Termin-Button angetippt wird (spart ~3 MB und Drittanbieter-Cookies beim Seitenaufruf).
  var embed = document.getElementById('calendly-embed');
  var calendlyStarted = false;
  function loadCalendly() {
    if (calendlyStarted || !embed) return;
    calendlyStarted = true;
    // Kampagnen-Parameter (UTM) aus der URL an Calendly weitergeben, damit sie in der Buchung stehen
    var inParams = new URLSearchParams(window.location.search);
    var url = new URL(embed.getAttribute('data-url'));
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
      var v = inParams.get(k);
      if (v) url.searchParams.set(k, v.slice(0, 200));
    });
    embed.setAttribute('data-url', url.toString());
    var s = document.createElement('script');
    s.src = 'https://assets.calendly.com/assets/external/widget.js';
    s.async = true;
    s.onload = function () { track('calendly_loaded'); };
    document.head.appendChild(s);
  }
  if (embed) {
    if (window.location.hash === '#termin' || !('IntersectionObserver' in window)) loadCalendly();
    else {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (en) { return en.isIntersecting; })) { io.disconnect(); loadCalendly(); }
      }, { rootMargin: '1000px 0px' });
      io.observe(embed);
      // Vorsprung beim Antippen eines Termin-Buttons, noch vor dem Scrollen
      var warm = function (e) {
        var a = e.target.closest && e.target.closest('a[href="#termin"]');
        if (a) loadCalendly();
      };
      document.addEventListener('pointerdown', warm, { passive: true });
      document.addEventListener('focusin', warm);
    }
  }

  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://calendly.com' || !e.data) return;
    // Hoehe des Embeds an den Calendly-Inhalt anpassen: kein verschachteltes Scrollen im iframe
    if (embed) {
      var fr = embed.querySelector('iframe');
      if (fr && !fr.title) fr.title = 'Terminbuchung Kennenlerngespräch';
    }
    if (e.data.event === 'calendly.page_height' && embed && e.data.payload) {
      var h = parseInt(e.data.payload.height, 10);
      if (h > 300 && h < 4000) embed.style.height = h + 'px';
    }
    if (e.data.event === 'calendly.event_scheduled') {
      track('calendly_event_scheduled');
      logInfo('calendly booking completed', { integration: 'calendly' });
    }
  });

  function track(name, props) {
    if (window.posthog && window.posthog.capture) window.posthog.capture(name, props || {});
  }

  function logInfo(message, attributes) {
    var logger = window.posthog && window.posthog.logger;
    if (logger && logger.info) logger.info(message, attributes || {});
  }

  // Klick-Events
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    // Alle Termin-CTAs: #termin, /#termin und /<landingpage>#termin (Ratgeber → Landingpage)
    if (/#termin$/.test(href)) track('cta_click', { label: a.textContent.trim(), position: a.dataset.pos || '', target: href });
    else if (href.indexOf('calendly.com/') !== -1) track('calendly_link_click', { label: a.textContent.trim(), position: a.dataset.pos || '' });
    else if (href.indexOf('tel:') === 0) track('phone_click');
    else if (href.indexOf('mailto:') === 0) track('mail_click');
    else if (href.indexOf('google.com/maps') !== -1) {
      track('directions_click');
      logInfo('directions link selected', { destination: 'google_maps' });
    }
  });
  document.querySelectorAll('details.q').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) track('faq_open', { question: d.querySelector('summary').textContent.trim() });
    });
  });
})();
