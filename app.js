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
  const releaseAt = publicConfig.downloadAvailableAt ? new Date(publicConfig.downloadAvailableAt) : null;
  const releaseAtMs = releaseAt && Number.isFinite(releaseAt.getTime()) ? releaseAt.getTime() : 0;

  function formatFileSize(bytes) {
    const size = Number(bytes);
    if (!Number.isFinite(size) || size <= 0) return 'Belum diatur';
    const units = ['B', 'KB', 'MB', 'GB'];
    const index = Math.min(Math.floor(Math.log(size) / Math.log(1024)), units.length - 1);
    const value = size / Math.pow(1024, index);
    return `${value.toFixed(index >= 2 ? 1 : 0)} ${units[index]}`;
  }

  function formatCountdown(milliseconds) {
    const total = Math.max(0, Math.floor(milliseconds / 1000));
    const days = Math.floor(total / 86400);
    const hours = Math.floor((total % 86400) / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    const clock = [hours, minutes, seconds].map(value => String(value).padStart(2, '0')).join(':');
    return days ? `${days}D ${clock}` : clock;
  }

  function updateDownloadState() {
    const button = $('#downloadButton');
    if (!button) return;
    const state = $('#releaseState');
    const title = $('#releaseTitle');
    const description = $('#releaseText');
    const countdown = $('#releaseCountdown');
    const hint = $('#downloadHint');
    if (!downloadUrl) {
      button.href = '#download';
      button.classList.add('is-disabled');
      button.setAttribute('aria-disabled', 'true');
      title.textContent = 'LINK BELUM TERSEDIA';
      description.textContent = 'Owner belum memasang link unduhan APK.';
      countdown.textContent = '—';
      hint.textContent = 'Download link belum dipublikasikan.';
      state.dataset.state = 'waiting';
      return;
    }

    if (releaseAtMs && Date.now() < releaseAtMs) {
      const remaining = releaseAtMs - Date.now();
      const formattedDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeStyle: 'short' }).format(releaseAt);
      button.href = '#download';
      button.classList.add('is-disabled');
      button.setAttribute('aria-disabled', 'true');
      title.textContent = 'BELUM DIBUKA';
      description.textContent = `Link unduhan terbuka otomatis pada ${formattedDate}.`;
      countdown.textContent = formatCountdown(remaining);
      hint.textContent = 'Tunggu sampai hitung mundur selesai. Halaman akan membuka akses secara otomatis.';
      state.dataset.state = 'scheduled';
      return;
    }

    button.href = downloadUrl;
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
    button.classList.remove('is-disabled');
    button.removeAttribute('aria-disabled');
    title.textContent = 'APK SIAP DIUNDUH';
    description.textContent = 'Link unduhan sudah terbuka. Periksa detail file sebelum instalasi.';
    countdown.textContent = 'LIVE';
    hint.textContent = 'Unduh APK, lalu izinkan instalasi dari sumber yang kamu percayai bila Android memintanya.';
    state.dataset.state = 'available';
  }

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

    const sizeNode = $('#appSize');
    const fileNameNode = $('#appFileName');
    if (sizeNode) sizeNode.textContent = formatFileSize(activeConfig.appSizeBytes);
    if (fileNameNode) fileNameNode.textContent = activeConfig.appFileName || 'Menunggu rilis';
    updateDownloadState();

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
      } else if (releaseAtMs && Date.now() < releaseAtMs) {
        event.preventDefault();
        toast('Link download belum dibuka.');
      }
    });

    // Public release gate: visitor pages refresh the state automatically at release time.
    window.setInterval(updateDownloadState, 1000);

    // QRIS checkout: the static QR image is displayed and can be downloaded by the visitor.
    let donationAmount = 10000;
    const amountInput = $('#customDonationAmount');
    const amountOutput = $('#selectedDonationAmount');
    const feedback = $('#donationFeedback');
    const paymentDialog = $('#paymentDialog');
    const formatRupiah = value => new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', maximumFractionDigits: 0
    }).format(value);
    const renderDonationAmount = () => {
      amountOutput.textContent = formatRupiah(donationAmount);
    };
    const validateDonationAmount = () => {
      const typedValue = amountInput.value.trim();
      const amount = typedValue ? Number(typedValue) : donationAmount;
      if (!Number.isSafeInteger(amount) || amount < 1000 || amount > 10000000) {
        feedback.textContent = 'Masukkan nominal antara Rp1.000 sampai Rp10.000.000.';
        amountInput.focus();
        return null;
      }
      donationAmount = amount;
      renderDonationAmount();
      return amount;
    };
    $$('.donation-option').forEach(button => button.addEventListener('click', () => {
      donationAmount = Number(button.dataset.amount);
      amountInput.value = '';
      $$('.donation-option').forEach(option => {
        const active = option === button;
        option.classList.toggle('is-selected', active);
        option.setAttribute('aria-pressed', String(active));
      });
      renderDonationAmount();
      feedback.textContent = 'Nominal dipilih. Tekan Bayar untuk membuka gambar QRIS.';
    }));
    amountInput.addEventListener('input', () => {
      const customValue = Number(amountInput.value);
      if (amountInput.value === '' || !Number.isFinite(customValue)) return;
      if (customValue < 1000 || customValue > 10000000 || !Number.isSafeInteger(customValue)) {
        feedback.textContent = 'Nominal harus berupa angka bulat dari Rp1.000 sampai Rp10.000.000.';
        return;
      }
      donationAmount = customValue;
      $$('.donation-option').forEach(option => {
        option.classList.remove('is-selected');
        option.setAttribute('aria-pressed', 'false');
      });
      renderDonationAmount();
      feedback.textContent = 'Nominal kustom dipilih. Tekan Bayar untuk membuka gambar QRIS.';
    });
    $('#payDonation').addEventListener('click', () => {
      const amount = validateDonationAmount();
      if (amount === null) return;
      $('#paymentDialogAmount').textContent = formatRupiah(amount);
      if (typeof paymentDialog.showModal === 'function') paymentDialog.showModal();
      else paymentDialog.setAttribute('open', '');
      feedback.textContent = 'QRIS siap. Scan atau download gambar QRIS untuk menyelesaikan pembayaran.';
    });
    const closePaymentDialog = () => {
      if (typeof paymentDialog.close === 'function' && paymentDialog.open) paymentDialog.close();
      else paymentDialog.removeAttribute('open');
    };
    $('#closePaymentDialog').addEventListener('click', closePaymentDialog);
    paymentDialog.addEventListener('click', event => {
      if (event.target === paymentDialog) closePaymentDialog();
    });
    $('#openSupportTerminal').addEventListener('click', () => {
      closePaymentDialog();
      $('#supportTerminal').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Global terminal: one shared GitHub Discussion via Giscus.
    // GitHub authentication is required to post. This is spam-resistant, not spam-proof.
    const community = publicConfig;
    const globalFeed = $('#globalSupportFeed');
    const giscusReady = community.communityEnabled !== false &&
      /^[-A-Za-z0-9_.]+\/[-A-Za-z0-9_.]+$/.test(String(community.communityRepo || '')) &&
      community.communityRepoId && community.communityCategory && community.communityCategoryId &&
      !String(community.communityRepoId).startsWith('REPLACE_') &&
      !String(community.communityCategoryId).startsWith('REPLACE_');

    if (globalFeed && giscusReady) {
      globalFeed.replaceChildren();
      const script = document.createElement('script');
      script.src = 'https://giscus.app/client.js';
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.setAttribute('data-repo', community.communityRepo);
      script.setAttribute('data-repo-id', community.communityRepoId);
      script.setAttribute('data-category', community.communityCategory);
      script.setAttribute('data-category-id', community.communityCategoryId);
      script.setAttribute('data-mapping', 'specific');
      script.setAttribute('data-term', 'Auriya System — Traktir Terminal');
      script.setAttribute('data-strict', '1');
      script.setAttribute('data-reactions-enabled', '0');
      script.setAttribute('data-emit-metadata', '0');
      script.setAttribute('data-input-position', 'top');
      script.setAttribute('data-theme', 'dark');
      script.setAttribute('data-lang', 'id');
      globalFeed.append(script);
    } else if (globalFeed && community.communityEnabled === false) {
      globalFeed.textContent = 'Terminal sementara dinonaktifkan oleh owner.';
    }

    renderDonationAmount();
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
