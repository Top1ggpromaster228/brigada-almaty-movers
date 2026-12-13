(() => {
  const WHATSAPP_PHONE = '77781091576';

  const PRESETS = {
    movers: { movers: 2, vehicle: 'none', assembly: false, packing: false, lift: true, rigging: false, intercity: false },
    apartment: { movers: 3, vehicle: 'gazel4', assembly: true, packing: true, lift: false, rigging: false, intercity: false },
    assembly: { movers: 2, vehicle: 'none', assembly: true, packing: true, lift: false, rigging: false, intercity: false },
    rigging: { movers: 4, vehicle: 'gazel3', assembly: false, packing: false, lift: false, rigging: true, intercity: false },
    unskilled: { movers: 2, vehicle: 'none', assembly: false, packing: false, lift: true, rigging: false, intercity: false },
    debris: { movers: 3, vehicle: 'gazel4', assembly: false, packing: false, lift: false, rigging: false, debris: true, intercity: false }
  };

  // localStorage throws in some private-browsing modes; the site must still work there.
  const storage = {
    get: (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set: (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
  };

  // Each language has its own URL (/ and /kk/) with its text already in the HTML,
  // so the page language comes from <html lang>, not from a stored preference.
  const currentLang = document.documentElement.lang === 'kk' ? 'kk' : 'ru';
  let currentTheme = storage.get('theme') === 'dark' ? 'dark' : 'light';
  let currentFleetKey = 'gazel3';

  const moversRange = document.getElementById('moversRange');
  const moversValue = document.getElementById('moversValue');
  const optAssembly = document.getElementById('optAssembly');
  const optPacking = document.getElementById('optPacking');
  const optLift = document.getElementById('optLift');
  const optRigging = document.getElementById('optRigging');
  const optIntercity = document.getElementById('optIntercity');
  const optDebris = document.getElementById('optDebris');
  const breakdownEl = document.getElementById('summaryBreakdown');
  const waBuilderLink = document.getElementById('waBuilderLink');
  const calcForm = document.getElementById('calcForm');
  const phoneInput = document.getElementById('phoneInput');
  const bookingStatus = document.getElementById('bookingStatus');

  const fleetTabs = document.querySelectorAll('.fleet-tab');
  const fleetTitle = document.getElementById('fleetTitle');
  const fleetBestFor = document.getElementById('fleetBestFor');
  const specLength = document.getElementById('specLength');
  const specWidth = document.getElementById('specWidth');
  const specHeight = document.getElementById('specHeight');
  const specVolume = document.getElementById('specVolume');
  const specPayload = document.getElementById('specPayload');
  const fleetSelectBtn = document.getElementById('fleetSelectBtn');
  const fleetDetail = document.getElementById('fleetDetail');
  const fleetSvg = document.getElementById('fleetSvg');
  const fleetFeatures = document.getElementById('fleetFeatures');
  const fleetPhotoLink = document.getElementById('fleetPhotoLink');

  const pluralizeRu = (n, one, few, many) => {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
    return `${n} ${many}`;
  };

  const formatMovers = (n) => {
    if (currentLang === 'kk') return `${n} жүк тиеуші`;
    return pluralizeRu(n, 'человек', 'человека', 'человек');
  };

  const formatMoversShort = (n) => {
    if (currentLang === 'kk') return `${n} жүк тиеуші`;
    return pluralizeRu(n, 'грузчик', 'грузчика', 'грузчиков');
  };

  const getSelectedVehicle = () => {
    const checked = document.querySelector('input[name="vehicle"]:checked');
    return checked ? checked.value : 'none';
  };

  const updateRequestSummary = () => {
    const movers = Number(moversRange.value);
    const vehicleKey = getSelectedVehicle();
    const dict = TRANSLATIONS[currentLang];

    moversValue.textContent = formatMovers(movers);

    const vehicleLabel = dict[`vehicle.${vehicleKey}`] || dict['vehicle.none'];
    const parts = [
      formatMoversShort(movers),
      vehicleLabel.toLowerCase()
    ];

    const extras = [];
    if (optAssembly.checked) extras.push(dict['extra.assembly']);
    if (optPacking.checked) extras.push(dict['extra.packing']);
    if (optLift.checked) extras.push(dict['extra.lift']);
    if (optRigging.checked) extras.push(dict['extra.rigging']);
    if (optDebris.checked) extras.push(dict['extra.debris']);
    if (optIntercity.checked) extras.push(dict['extra.intercity']);

    const summaryText = extras.length > 0 ? `${parts.join(' · ')} · ${extras.join(', ')}` : parts.join(' · ');
    breakdownEl.textContent = summaryText;

    const waText = `${dict['dynamic.waGreeting']} ${summaryText}`;
    waBuilderLink.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waText)}`;
  };

  // Side view drawn to one fixed scale for every vehicle, so switching tabs shows real size
  // differences. A 175 cm figure stands next to the truck for reference.
  const SCALE = 80; // px per metre in a 960×360 viewBox
  const GROUND = 320;
  const buildTruckSvg = ({ geo, volume }) => {
    const m = (v) => +(v * SCALE).toFixed(1);
    const x0 = 40;
    const cabW = m(geo.cabLen);
    const cabTop = GROUND - m(geo.cabH);
    const cabBottom = GROUND - m(0.45);
    const cabH = cabBottom - cabTop;
    const boxX = x0 + cabW + 6;
    const boxW = m(geo.lengthM);
    const deckY = GROUND - m(geo.deckH);
    const boxY = deckY - m(geo.heightM);
    const boxEnd = boxX + boxW;
    const r = m(geo.wheelR);
    const wheelY = GROUND - r;
    const rearX = boxX + boxW * 0.72;

    const wheel = (cx) => `<circle class="t-wheel" cx="${cx}" cy="${wheelY}" r="${r}"/><circle class="t-hub" cx="${cx}" cy="${wheelY}" r="${(r * 0.42).toFixed(1)}"/>`;
    const wheels = [wheel(x0 + cabW * 0.5), wheel(rearX)];
    if (geo.dualRear) wheels.push(wheel(rearX - r * 2.25));

    const liftgate = geo.liftgate
      ? `<rect class="t-liftgate" x="${boxEnd}" y="${deckY - 4}" width="${m(0.75)}" height="8" rx="2"/>
         <line class="t-liftgate-arm" x1="${boxEnd + 4}" y1="${deckY + 4}" x2="${boxEnd + 4}" y2="${deckY + m(0.35)}"/>`
      : '';

    // Person 175 cm, right edge of the scheme
    const px = 932;
    const head = 0.12;
    const person = `
      <g class="t-person">
        <circle cx="${px}" cy="${GROUND - m(1.75 - head)}" r="${m(head)}"/>
        <rect x="${px - m(0.19)}" y="${GROUND - m(1.5)}" width="${m(0.38)}" height="${m(0.68)}" rx="${m(0.1)}"/>
        <rect x="${px - m(0.15)}" y="${GROUND - m(0.86)}" width="${m(0.13)}" height="${m(0.86)}" rx="3"/>
        <rect x="${px + m(0.02)}" y="${GROUND - m(0.86)}" width="${m(0.13)}" height="${m(0.86)}" rx="3"/>
      </g>`;

    return `
      <line class="t-ground" x1="0" y1="${GROUND}" x2="960" y2="${GROUND}"/>
      <rect class="t-chassis" x="${x0 + 10}" y="${deckY}" width="${boxEnd - x0 - 10}" height="${m(0.16)}"/>
      <path class="t-cab" d="M${x0} ${cabBottom} V${cabTop + cabH * 0.4} L${x0 + cabW * 0.28} ${cabTop} H${x0 + cabW} V${cabBottom} Z"/>
      <path class="t-window" d="M${x0 + cabW * 0.1} ${cabTop + cabH * 0.42} L${x0 + cabW * 0.32} ${cabTop + cabH * 0.1} H${x0 + cabW * 0.82} V${cabTop + cabH * 0.42} Z"/>
      <rect class="t-box" x="${boxX}" y="${boxY}" width="${boxW}" height="${m(geo.heightM)}" rx="4"/>
      <text class="t-volume" x="${boxX + boxW / 2}" y="${boxY + m(geo.heightM) / 2}" text-anchor="middle" dominant-baseline="central">${volume}</text>
      ${liftgate}
      ${wheels.join('')}
      ${person}`;
  };

  const renderFleet = (key) => {
    const data = FLEET_DATA[key];
    if (!data) return;
    currentFleetKey = key;
    const localized = data[currentLang];

    fleetTitle.textContent = localized.title;
    fleetBestFor.textContent = localized.bestFor;
    specLength.textContent = data.length;
    specWidth.textContent = data.width;
    specHeight.textContent = data.height;
    specVolume.textContent = data.volume;
    specPayload.textContent = data.payload;

    const dict = TRANSLATIONS[currentLang];
    fleetFeatures.innerHTML = '';
    data.features.forEach((featKey) => {
      const li = document.createElement('li');
      li.textContent = dict[featKey];
      if (featKey === 'feat.liftgate') li.classList.add('is-highlight');
      fleetFeatures.appendChild(li);
    });

    fleetSvg.innerHTML = buildTruckSvg(data);
    fleetPhotoLink.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(dict['fleet.photoMsg'])}`;

    fleetTabs.forEach((tab) => {
      const active = tab.dataset.fleet === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active) fleetDetail.setAttribute('aria-labelledby', tab.id);
    });

    // In the horizontal (mobile/tablet) layout keep the active vehicle visible
    // by scrolling only the tab row, never the page.
    const row = fleetDetail.parentElement.querySelector('.fleet-tabs');
    const activeTab = row.querySelector('.fleet-tab.is-active');
    if (row.scrollWidth > row.clientWidth && activeTab) {
      row.scrollLeft = activeTab.offsetLeft - row.offsetLeft - 16;
    }
  };

  const applyTheme = (theme) => {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    if (currentTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    storage.set('theme', currentTheme);

    const labelKey = currentTheme === 'dark' ? 'theme.toLight' : 'theme.toDark';
    const label = TRANSLATIONS[currentLang][labelKey];
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.textContent = label;
      btn.setAttribute('aria-pressed', String(currentTheme === 'dark'));
    });
  };

  // Static texts are in the HTML; JS fills in only what depends on state.
  const initPage = () => {
    applyTheme(currentTheme);
    renderFleet(currentFleetKey);
    updateRequestSummary();
  };

  [moversRange, optAssembly, optPacking, optLift, optRigging, optDebris, optIntercity].forEach((el) => {
    el.addEventListener('input', updateRequestSummary);
    el.addEventListener('change', updateRequestSummary);
  });

  document.querySelectorAll('input[name="vehicle"]').forEach((radio) => {
    radio.addEventListener('change', updateRequestSummary);
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      moversRange.value = String(preset.movers);
      const radio = document.querySelector(`input[name="vehicle"][value="${preset.vehicle}"]`);
      if (radio) radio.checked = true;
      optAssembly.checked = preset.assembly;
      optPacking.checked = preset.packing;
      optLift.checked = preset.lift;
      optRigging.checked = preset.rigging;
      optDebris.checked = Boolean(preset.debris);
      optIntercity.checked = preset.intercity;
      updateRequestSummary();
      document.getElementById('calculator').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  const fleetTabList = Array.from(fleetTabs);
  fleetTabList.forEach((tab, i) => {
    tab.addEventListener('click', () => renderFleet(tab.dataset.fleet));
    // WAI-ARIA tabs: arrows move between vehicles, Home/End jump to the ends.
    tab.addEventListener('keydown', (e) => {
      const last = fleetTabList.length - 1;
      const target = {
        ArrowRight: i === last ? 0 : i + 1,
        ArrowDown: i === last ? 0 : i + 1,
        ArrowLeft: i === 0 ? last : i - 1,
        ArrowUp: i === 0 ? last : i - 1,
        Home: 0,
        End: last
      }[e.key];
      if (target === undefined) return;
      e.preventDefault();
      const next = fleetTabList[target];
      renderFleet(next.dataset.fleet);
      next.focus();
      next.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  });

  fleetSelectBtn.addEventListener('click', () => {
    const data = FLEET_DATA[currentFleetKey];
    if (!data) return;
    const radio = document.querySelector(`input[name="vehicle"][value="${data.calcKey}"]`);
    if (radio) radio.checked = true;
    updateRequestSummary();
    document.getElementById('calculator').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // RU/KZ are plain links between the two pages. Keep the section the visitor is on,
  // and point at index.html when the site is opened straight from disk (file://),
  // where a folder link would show a directory listing.
  document.querySelectorAll('a[data-lang]').forEach((link) => {
    if (window.location.protocol === 'file:') {
      link.setAttribute('href', link.getAttribute('href').replace(/\/$/, '/index.html'));
    }
    link.addEventListener('click', () => {
      if (window.location.hash) link.hash = window.location.hash;
    });
  });

  document.querySelectorAll('.theme-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  });

  calcForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const digits = phoneInput.value.replace(/\D/g, '');
    if (digits.length < 11) {
      bookingStatus.textContent = TRANSLATIONS[currentLang]['dynamic.phoneError'];
      bookingStatus.classList.add('is-error');
      phoneInput.focus();
      return;
    }

    // There is no backend, so the lead is delivered through WhatsApp:
    // the visitor's number and the chosen crew go into a prefilled message.
    const dict = TRANSLATIONS[currentLang];
    const waText = `${dict['dynamic.waGreeting']} ${breakdownEl.textContent}\n${dict['dynamic.waPhone']} ${phoneInput.value.trim()}`;
    const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waText)}`;

    bookingStatus.classList.remove('is-error');
    bookingStatus.textContent = dict['dynamic.sent'];

    // window.open with 'noopener' always returns null, so detach the opener by hand
    // and fall back to same-tab navigation only when a popup blocker stops us.
    const opened = window.open(waUrl, '_blank');
    if (opened) {
      opened.opener = null;
    } else {
      window.location.href = waUrl;
    }
  });

  // Light input mask: +7 (777) 123-45-67. Local "8..." numbers are rewritten to +7.
  const formatPhone = (value) => {
    let digits = value.replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') digits = `7${digits.slice(1)}`;
    if (digits[0] !== '7') digits = `7${digits}`;
    digits = digits.slice(0, 11);
    const d = digits.slice(1);
    let out = '+7';
    if (d.length > 0) out += ` (${d.slice(0, 3)}`;
    if (d.length >= 3) out += ')';
    if (d.length > 3) out += ` ${d.slice(3, 6)}`;
    if (d.length > 6) out += `-${d.slice(6, 8)}`;
    if (d.length > 8) out += `-${d.slice(8, 10)}`;
    return out;
  };

  phoneInput.addEventListener('input', (e) => {
    // Let the user delete freely; only reformat when characters are added.
    if (e.inputType && e.inputType.startsWith('delete')) return;
    let value = phoneInput.value;
    // A pasted/autofilled 10-digit number ("777 123 45 67") has no country code yet.
    if (e.inputType !== 'insertText' && value.replace(/\D/g, '').length === 10) {
      value = `7${value.replace(/\D/g, '')}`;
    }
    // Habitual local "8" typed right after the prefilled +7: KZ numbers never continue with 8.
    if (value.replace(/\D/g, '') === '78') value = '+7';
    phoneInput.value = formatPhone(value);
  });

  // Prefill the country code so a number typed as "777..." is read correctly.
  phoneInput.addEventListener('focus', () => {
    if (!phoneInput.value) phoneInput.value = '+7 ';
  });
  phoneInput.addEventListener('blur', () => {
    if (phoneInput.value.replace(/\D/g, '') === '7') phoneInput.value = '';
  });

  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Works gallery: open a photo full-size in a native <dialog>.
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightbox && typeof lightbox.showModal === 'function') {
    document.querySelectorAll('.work-open').forEach((btn) => {
      btn.addEventListener('click', () => {
        const img = btn.querySelector('img');
        lightboxImg.src = btn.dataset.full;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = img.alt;
        lightboxClose.setAttribute('aria-label', TRANSLATIONS[currentLang]['lightbox.close']);
        lightbox.showModal();
      });
    });

    lightboxClose.addEventListener('click', () => lightbox.close());
    // A click on the dimmed backdrop lands on the dialog element itself.
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.close();
    });
  }

  initPage();
})();
