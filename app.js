(() => {
  'use strict';

  const defaults = {
    brandName: 'Auriya System',
    eyebrow: 'ANDROID EXPERIENCE · BUILT WITH PURPOSE',
    heroLineOne: 'Control your',
    heroLineTwo: 'experience.',
    heroDescription: 'A refined toolkit for a more responsive, focused, and personal Android experience. Made to keep every interaction feeling intentional.',
    appName: 'Auriya Touch',
    appVersion: '1.0.0',
    appCaption: 'A focused toolkit for your Android device.',
    aboutText: 'Auriya System is built around a simple idea: useful tools should feel clear, responsive, and easy to make your own.'
  };
  const publicConfig = window.AURIYA_CONFIG || {};
  const activeConfig = { ...defaults, ...publicConfig };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  function safeExternalUrl(value) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    try {
      const parsed = new URL(raw, window.location.href);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
      return parsed.href;
    } catch (_) {
      return '';
    }
  }

  const downloadUrl = safeExternalUrl(publicConfig.downloadUrl);
  const telegramUrl = safeExternalUrl(publicConfig.telegramUrl);

  function applyConfig() {
    $$('[data-brand]').forEach(node => { node.textContent = activeConfig.brandName || defaults.brandName; });
    $$('[data-eyebrow]').forEach(node => { node.textContent = activeConfig.eyebrow || defaults.eyebrow; });
    $$('[data-hero-line-one]').forEach(node => { node.textContent = activeConfig.heroLineOne || defaults.heroLineOne; });
    $$('[data-hero-line-two]').forEach(node => { node.textContent = activeConfig.heroLineTwo || defaults.heroLineTwo; });
    $$('[data-hero-description]').forEach(node => { node.textContent = activeConfig.heroDescription || defaults.heroDescription; });
    $$('[data-app-name]').forEach(node => { node.textContent = activeConfig.appName || defaults.appName; });
    $$('[data-app-caption]').forEach(node => { node.textContent = activeConfig.appCaption || defaults.appCaption; });
    $$('[data-app-version]').forEach(node => { node.textContent = `VERSION · ${activeConfig.appVersion || defaults.appVersion}`; });
    $$('[data-about-text]').forEach(node => { node.textContent = activeConfig.aboutText || defaults.aboutText; });
    document.title = `${activeConfig.brandName || defaults.brandName} — Control, Refined.`;
    const downloadButton = $('#downloadButton');
    if (downloadUrl) {
      downloadButton.href = downloadUrl;
      downloadButton.target = '_blank';
      downloadButton.rel = 'noopener noreferrer';
      downloadButton.classList.remove('is-disabled');
      downloadButton.setAttribute('aria-label', `Download ${activeConfig.appName || defaults.appName}`);
      $('#downloadHint').textContent = 'The download link is ready. Check the file or store destination before installing.';
    } else {
      downloadButton.href = '#download';
      downloadButton.removeAttribute('target');
      downloadButton.removeAttribute('rel');
      downloadButton.classList.add('is-disabled');
      $('#downloadHint').textContent = 'Download link belum tersedia. Silakan cek kembali nanti.';
    }
    const telegramButton = $('#telegramButton');
    if (telegramUrl) {
      telegramButton.href = telegramUrl;
      telegramButton.target = '_blank';
      telegramButton.rel = 'noopener noreferrer';
      telegramButton.removeAttribute('aria-disabled');
      telegramButton.classList.remove('is-disabled');
      $('#telegramHint').textContent = 'Follow the official Auriya Telegram channel for updates.';
    } else {
      telegramButton.href = '#telegram';
      telegramButton.setAttribute('aria-disabled', 'true');
      telegramButton.classList.add('is-disabled');
      $('#telegramHint').textContent = 'Official Telegram link will be added here.';
    }
  }

  let toastTimer;
  function toast(message) {
    const node = $('#toast');
    node.textContent = message;
    node.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => node.classList.remove('show'), 2800);
  }

  const activationContent = {
    wireless: [
      ['Enable Developer Options', 'Open Settings, go to About phone, then tap Build number until Developer Options are enabled.', 'START'],
      ['Turn on Wireless Debugging', 'Open Developer Options and enable Wireless Debugging. Keep your device connected to Wi-Fi.', 'CONNECT'],
      ['Pair your device', 'Use the pairing flow shown in the application and enter the pairing details requested by Android.', 'PAIR'],
      ['Open Auriya', 'Return to the application and follow its permission status. Available controls depend on your device and Android version.', 'DONE']
    ],
    computer: [
      ['Enable Developer Options', 'Open Settings, go to About phone, then tap Build number until Developer Options are enabled.', 'START'],
      ['Connect your phone', 'Connect the Android device to a trusted computer using a suitable USB cable.', 'USB'],
      ['Approve the device prompt', 'Follow Android’s on-screen prompt and approve the debugging connection only on a computer you trust.', 'ALLOW'],
      ['Follow app instructions', 'Use the activation guidance provided by the application. Disconnect the cable when its instructions say setup is complete.', 'DONE']
    ],
    shizuku: [
      ['Prepare Shizuku', 'Install Shizuku from its official source and read its setup guidance for your Android version.', 'START'],
      ['Start its service', 'Start Shizuku using a supported method on your device. The available method can vary by Android version.', 'SERVICE'],
      ['Grant app permission', 'Open Shizuku’s authorized-apps list and grant access to Auriya only if you recognize and trust the request.', 'ALLOW'],
      ['Return to Auriya', 'Open the application and check its permission status. Some setups need to be repeated after a restart.', 'DONE']
    ]
  };

  function setActivationMethod(method) {
    const selected = activationContent[method] ? method : 'wireless';
    $$('.activation-tab').forEach(button => {
      const isActive = button.dataset.method === selected;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-selected', String(isActive));
    });
    $('#stepsContent').innerHTML = activationContent[selected].map((step, index) => `
      <article class="step"><span class="step-number">${String(index + 1).padStart(2, '0')}</span><div><h3>${step[0]}</h3><p>${step[1]}</p></div><span class="step-state">${step[2]}</span></article>
    `).join('');
  }

  function initInteractions() {
    $$('.activation-tab').forEach(button => button.addEventListener('click', () => setActivationMethod(button.dataset.method)));
    $$('.faq-question').forEach(button => button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      item.classList.toggle('open', !expanded);
    }));
    $('#menuToggle').addEventListener('click', () => {
      const nav = $('.desktop-nav');
      const expanded = $('#menuToggle').getAttribute('aria-expanded') === 'true';
      $('#menuToggle').setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
    });
    $$('.desktop-nav a').forEach(link => link.addEventListener('click', () => {
      $('.desktop-nav').classList.remove('open');
      $('#menuToggle').setAttribute('aria-expanded', 'false');
    }));
    $('#telegramButton').addEventListener('click', event => {
      if (!telegramUrl) { event.preventDefault(); toast('Telegram link belum tersedia.'); }
    });
    $('#downloadButton').addEventListener('click', event => {
      if (!downloadUrl) {
        event.preventDefault();
        toast('Link aplikasi belum tersedia.');
      }
    });
    $('#year').textContent = new Date().getFullYear();
    window.addEventListener('scroll', () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      $('#scrollLine').style.width = `${progress}%`;
    }, { passive: true });
  }

  function initReveal() {
    const nodes = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    nodes.forEach(node => observer.observe(node));
  }

  applyConfig();
  initInteractions();
  initReveal();
})();
