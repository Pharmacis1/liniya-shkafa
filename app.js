(() => {
  const cfg = window.WARDROBE_CONFIG;
  if (!cfg) return;

  const state = {
    step: 1,
    type: 'built-in',
    width: cfg.dimensions.width.default,
    height: cfg.dimensions.height.default,
    depth: cfg.dimensions.depth.default,
    doors: 3,
    material: 'oak',
    profile: 'black',
    interior: 'base',
    delivery: true,
    elevationView: 'facade'
  };

  const els = {
    stepTabs: Array.from(document.querySelectorAll('[data-step-tab]')),
    stepPanels: [1, 2, 3, 4].map((n) => document.getElementById('step-panel-' + n)),
    prevBtn: document.getElementById('prev-step-btn'),
    nextBtn: document.getElementById('next-step-btn'),
    viewFacadeBtn: document.getElementById('view-facade-btn'),
    viewInsideBtn: document.getElementById('view-inside-btn'),
    svgWidthLabel: document.getElementById('svg-width-label'),
    svgHeightLabel: document.getElementById('svg-height-label'),
    svgDepthLabel: document.getElementById('svg-depth-label'),
    svgAreaLabel: document.getElementById('svg-area-label'),
    svgOuterFrame: document.getElementById('svg-outer-frame'),
    svgTopTrack: document.getElementById('svg-top-track'),
    svgBotTrack: document.getElementById('svg-bot-track'),
    svgDoorsGroup: document.getElementById('svg-doors-group'),
    typeGroup: document.getElementById('type-group'),
    inputWidth: document.getElementById('input-width'),
    inputHeight: document.getElementById('input-height'),
    inputDepth: document.getElementById('input-depth'),
    valWidth: document.getElementById('val-width'),
    valHeight: document.getElementById('val-height'),
    valDepth: document.getElementById('val-depth'),
    doorsGroup: document.getElementById('doors-group'),
    materialsList: document.getElementById('materials-list'),
    profileGroup: document.getElementById('profile-group'),
    interiorList: document.getElementById('interior-list'),
    includeDelivery: document.getElementById('include-delivery'),
    summarySpec: document.getElementById('summary-spec'),
    brBase: document.getElementById('br-base'),
    brFacade: document.getElementById('br-facade'),
    brInterior: document.getElementById('br-interior'),
    brDelivery: document.getElementById('br-delivery'),
    totalPrice: document.getElementById('total-price'),
    leadName: document.getElementById('lead-name'),
    leadPhone: document.getElementById('lead-phone'),
    tgMessage: document.getElementById('tg-message'),
    specTableBody: document.getElementById('spec-table-body'),
    menuToggle: document.getElementById('menu-toggle'),
    siteNav: document.getElementById('site-nav')
  };

  function formatRub(val) {
    return Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
  }

  function computeQuote() {
    const typeObj = cfg.types[state.type];
    const matObj = cfg.materials[state.material];
    const profObj = cfg.profiles[state.profile];
    const intObj = cfg.interiors[state.interior];

    const area = (state.width / 1000) * (state.height / 1000);
    const depthFactor = 1 + ((state.depth - 600) / 1000) * 0.25;

    const baseCost = Math.round((cfg.pricing.systemBase + typeObj.corpusAdd) / 100) * 100;
    const facadeCost = Math.round((area * matObj.pricePerSqm * depthFactor + profObj.price) / 100) * 100;
    const interiorCost = intObj.price;
    const deliveryCost = state.delivery ? cfg.pricing.deliveryPrice : 0;
    const total = baseCost + facadeCost + interiorCost + deliveryCost;

    return {
      area,
      typeObj,
      matObj,
      profObj,
      intObj,
      baseCost,
      facadeCost,
      interiorCost,
      deliveryCost,
      total
    };
  }

  function renderElevation() {
    const q = computeQuote();
    const w = state.width;
    const h = state.height;
    const d = state.depth;
    const n = state.doors;

    els.svgWidthLabel.textContent = `${w} мм`;
    els.svgHeightLabel.textContent = `${h} мм`;
    els.svgDepthLabel.textContent = `Глубина ${d} мм · ${q.typeObj.label} · ${n} створки`;
    els.svgAreaLabel.textContent = `Площадь фасада: ${q.area.toFixed(2)} м²`;

    const innerX = 80;
    const innerY = 56;
    const innerW = 360;
    const innerH = 236;
    const colW = innerW / n;

    els.svgOuterFrame.setAttribute('fill', state.elevationView === 'facade' ? q.matObj.svgFill : '#FFFFFF');
    els.svgOuterFrame.setAttribute('stroke', q.profObj.stroke);
    els.svgTopTrack.setAttribute('stroke', q.profObj.stroke);
    els.svgBotTrack.setAttribute('stroke', q.profObj.stroke);

    let svgContent = '';
    if (state.elevationView === 'facade') {
      for (let i = 0; i < n; i++) {
        const x = innerX + i * colW;
        if (i > 0) {
          svgContent += `<line x1="${x}" y1="${innerY}" x2="${x}" y2="${innerY + innerH}" stroke="${q.profObj.stroke}" stroke-width="1.4"/>`;
        }
        if (state.material === 'oak' || state.material === 'walnut') {
          svgContent += `<line x1="${x + colW * 0.3}" y1="${innerY + 14}" x2="${x + colW * 0.3}" y2="${innerY + innerH - 14}" stroke="#6B6B68" stroke-width="0.6" stroke-opacity="0.35"/>`;
          svgContent += `<line x1="${x + colW * 0.72}" y1="${innerY + 24}" x2="${x + colW * 0.72}" y2="${innerY + innerH - 24}" stroke="#6B6B68" stroke-width="0.6" stroke-opacity="0.25"/>`;
        } else if (state.material === 'mirror' || state.material === 'glass') {
          svgContent += `<line x1="${x + 14}" y1="${innerY + innerH - 28}" x2="${x + colW - 14}" y2="${innerY + 28}" stroke="#6B6B68" stroke-width="0.8" stroke-opacity="0.5"/>`;
        }
        const handleX = i % 2 === 0 ? x + colW - 10 : x + 8;
        svgContent += `<line x1="${handleX}" y1="${innerY + 86}" x2="${handleX}" y2="${innerY + 150}" stroke="${q.profObj.stroke}" stroke-width="2"/>`;
      }
    } else {
      for (let i = 0; i < n; i++) {
        const x = innerX + i * colW;
        if (i > 0) {
          svgContent += `<line x1="${x}" y1="${innerY}" x2="${x}" y2="${innerY + innerH}" stroke="#111111" stroke-width="1"/>`;
        }
        svgContent += `<line x1="${x + 4}" y1="${innerY + 42}" x2="${x + colW - 4}" y2="${innerY + 42}" stroke="#6B6B68" stroke-width="1"/>`;
        if (state.interior === 'max') {
          svgContent += `<line x1="${x + 6}" y1="${innerY + 46}" x2="${x + colW - 6}" y2="${innerY + 46}" stroke="#9F804E" stroke-width="1.2"/>`;
        }
        if (i % 2 === 0) {
          svgContent += `<line x1="${x + 6}" y1="${innerY + 62}" x2="${x + colW - 6}" y2="${innerY + 62}" stroke="#111111" stroke-width="1.5"/>`;
          svgContent += `<line x1="${x + 6}" y1="${innerY + 182}" x2="${x + colW - 6}" y2="${innerY + 182}" stroke="#6B6B68" stroke-width="1"/>`;
          if (state.interior !== 'base') {
            svgContent += `<rect x="${x + 6}" y="${innerY + 190}" width="${colW - 12}" height="34" fill="#F3F3F1" stroke="#6B6B68" stroke-width="1"/>`;
          }
        } else {
          const shelfCount = state.interior === 'base' ? 4 : 3;
          for (let s = 1; s <= shelfCount; s++) {
            const sy = innerY + 42 + s * 34;
            svgContent += `<line x1="${x + 4}" y1="${sy}" x2="${x + colW - 4}" y2="${sy}" stroke="#6B6B68" stroke-width="1"/>`;
          }
          if (state.interior !== 'base') {
            const drawCount = state.interior === 'max' ? 3 : 2;
            for (let dIdx = 0; dIdx < drawCount; dIdx++) {
              const dy = innerY + innerH - 8 - (drawCount - dIdx) * 26;
              svgContent += `<rect x="${x + 6}" y="${dy}" width="${colW - 12}" height="22" fill="#F3F3F1" stroke="#111111" stroke-width="1"/>`;
            }
          }
        }
      }
    }

    els.svgDoorsGroup.innerHTML = svgContent;
  }

  function buildTelegramText() {
    const q = computeQuote();
    const clientName = (els.leadName.value || '').trim() || 'Александр';
    const clientPhone = (els.leadPhone.value || '').trim() || '+7 999 456-78-90';

    return [
      `Заявка с сайта «${cfg.workshop.name}»`,
      ``,
      `Клиент: ${clientName}`,
      `Контакт: ${clientPhone}`,
      ``,
      `Конструкция: ${q.typeObj.label}, ${state.doors} двери`,
      `Размеры: ${state.width} × ${state.height} × ${state.depth} мм (${q.area.toFixed(2)} м²)`,
      `Фасады: ${q.matObj.label} (${q.matObj.thickness})`,
      `Профиль: ${q.profObj.label}`,
      `Наполнение: ${q.intObj.label}`,
      `Доставка и монтаж: ${state.delivery ? 'да' : 'нет'}`,
      ``,
      `Разбивка цены:`,
      `- Система и корпус: ${formatRub(q.baseCost)}`,
      `- Фасады и профиль: ${formatRub(q.facadeCost)}`,
      `- Наполнение: ${formatRub(q.interiorCost)}`,
      `- Доставка и монтаж: ${formatRub(q.deliveryCost)}`,
      `Итого: ${formatRub(q.total)}`
    ].join('\n');
  }

  function updateUI() {
    const q = computeQuote();

    els.valWidth.textContent = `${state.width} мм`;
    els.valHeight.textContent = `${state.height} мм`;
    els.valDepth.textContent = `${state.depth} мм`;

    els.totalPrice.textContent = formatRub(q.total);
    els.summarySpec.textContent = `${state.width} × ${state.height} × ${state.depth} мм · ${q.typeObj.label} · ${state.doors} двери · ${q.matObj.label}`;
    els.brBase.textContent = formatRub(q.baseCost);
    els.brFacade.textContent = formatRub(q.facadeCost);
    els.brInterior.textContent = formatRub(q.interiorCost);
    els.brDelivery.textContent = formatRub(q.deliveryCost);
    els.tgMessage.textContent = buildTelegramText();

    renderElevation();
  }

  function setStep(stepNum) {
    state.step = stepNum;
    els.stepPanels.forEach((panel, idx) => {
      panel.hidden = idx + 1 !== stepNum;
    });
    els.stepTabs.forEach((tab) => {
      const active = Number(tab.dataset.stepTab) === stepNum;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    els.prevBtn.hidden = stepNum === 1;
    els.nextBtn.textContent = stepNum === 4 ? 'Скопировать расчёт' : 'Далее';
  }

  function setElevationView(view) {
    state.elevationView = view;
    const isFacade = view === 'facade';
    els.viewFacadeBtn.classList.toggle('is-active', isFacade);
    els.viewFacadeBtn.setAttribute('aria-selected', String(isFacade));
    els.viewInsideBtn.classList.toggle('is-active', !isFacade);
    els.viewInsideBtn.setAttribute('aria-selected', String(!isFacade));
    renderElevation();
  }

  function syncButtons() {
    els.typeGroup.querySelectorAll('.type-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.type === state.type);
    });
    els.doorsGroup.querySelectorAll('.door-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.doors) === state.doors);
    });
    els.materialsList.querySelectorAll('.option-row').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.mat === state.material);
    });
    els.profileGroup.querySelectorAll('.profile-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.profile === state.profile);
    });
    els.interiorList.querySelectorAll('.option-row').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.interior === state.interior);
    });
    els.inputWidth.value = String(state.width);
    els.inputHeight.value = String(state.height);
    els.inputDepth.value = String(state.depth);
  }

  function buildControls() {
    Object.values(cfg.types).forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'type-btn' + (t.id === state.type ? ' is-active' : '');
      btn.dataset.type = t.id;
      btn.innerHTML = `<span>${t.label}</span><span class="type-note">${t.note}</span>`;
      btn.addEventListener('click', () => {
        state.type = t.id;
        syncButtons();
        updateUI();
      });
      els.typeGroup.appendChild(btn);
    });

    cfg.doorOptions.forEach((n) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'door-btn' + (n === state.doors ? ' is-active' : '');
      btn.dataset.doors = String(n);
      btn.textContent = `${n} двери`;
      btn.addEventListener('click', () => {
        state.doors = n;
        syncButtons();
        updateUI();
      });
      els.doorsGroup.appendChild(btn);
    });

    Object.values(cfg.materials).forEach((mat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-row' + (mat.id === state.material ? ' is-active' : '');
      btn.dataset.mat = mat.id;
      btn.innerHTML = `
        <span class="option-left">
          <span class="option-swatch" style="background-color: ${mat.swatch};"></span>
          <span>${mat.label} (${mat.thickness})</span>
        </span>
        <span class="option-right tabular-nums">${formatRub(mat.pricePerSqm)}/м²</span>
      `;
      btn.addEventListener('click', () => {
        state.material = mat.id;
        setElevationView('facade');
        syncButtons();
        updateUI();
      });
      els.materialsList.appendChild(btn);

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${mat.label}</td>
        <td class="table-mono tabular-nums">${mat.thickness}</td>
        <td class="table-mono tabular-nums">${formatRub(mat.pricePerSqm)}/м²</td>
        <td class="table-muted">${mat.care}</td>
        <td><button type="button" class="table-pick">Выбрать</button></td>
      `;
      tr.querySelector('.table-pick').addEventListener('click', () => {
        state.material = mat.id;
        syncButtons();
        updateUI();
        setElevationView('facade');
        setStep(2);
        document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
      });
      els.specTableBody.appendChild(tr);
    });

    Object.values(cfg.profiles).forEach((prof) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'profile-btn' + (prof.id === state.profile ? ' is-active' : '');
      btn.dataset.profile = prof.id;
      btn.textContent = prof.label.split(' ')[0];
      btn.title = prof.label;
      btn.addEventListener('click', () => {
        state.profile = prof.id;
        syncButtons();
        updateUI();
      });
      els.profileGroup.appendChild(btn);
    });

    Object.values(cfg.interiors).forEach((intObj) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-row' + (intObj.id === state.interior ? ' is-active' : '');
      btn.dataset.interior = intObj.id;
      btn.innerHTML = `<span>${intObj.label}</span><span class="option-right tabular-nums">${intObj.badge}</span>`;
      btn.addEventListener('click', () => {
        state.interior = intObj.id;
        setElevationView('inside');
        syncButtons();
        updateUI();
      });
      els.interiorList.appendChild(btn);
    });
  }

  buildControls();

  els.stepTabs.forEach((tab) => {
    tab.addEventListener('click', () => setStep(Number(tab.dataset.stepTab)));
  });

  els.prevBtn.addEventListener('click', () => {
    if (state.step > 1) setStep(state.step - 1);
  });

  els.nextBtn.addEventListener('click', async () => {
    if (state.step < 4) {
      setStep(state.step + 1);
      return;
    }
    const text = buildTelegramText();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    const prev = els.nextBtn.textContent;
    els.nextBtn.textContent = 'Расчёт скопирован';
    setTimeout(() => {
      els.nextBtn.textContent = prev;
    }, 2000);
  });

  els.viewFacadeBtn.addEventListener('click', () => setElevationView('facade'));
  els.viewInsideBtn.addEventListener('click', () => setElevationView('inside'));

  els.inputWidth.addEventListener('input', (e) => {
    state.width = Number(e.target.value);
    updateUI();
  });
  els.inputHeight.addEventListener('input', (e) => {
    state.height = Number(e.target.value);
    updateUI();
  });
  els.inputDepth.addEventListener('input', (e) => {
    state.depth = Number(e.target.value);
    updateUI();
  });

  els.includeDelivery.addEventListener('change', () => {
    state.delivery = els.includeDelivery.checked;
    updateUI();
  });

  els.leadName.addEventListener('input', () => {
    els.tgMessage.textContent = buildTelegramText();
  });
  els.leadPhone.addEventListener('input', () => {
    els.tgMessage.textContent = buildTelegramText();
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const project = cfg.projects.find((p) => p.id === btn.dataset.preset);
      if (!project) return;
      Object.assign(state, project.preset);
      syncButtons();
      updateUI();
      setElevationView('facade');
      setStep(1);
      document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  if (els.menuToggle && els.siteNav) {
    const closeMenu = () => {
      els.siteNav.classList.remove('is-open');
      els.menuToggle.setAttribute('aria-expanded', 'false');
    };
    els.menuToggle.addEventListener('click', () => {
      const open = els.siteNav.classList.toggle('is-open');
      els.menuToggle.setAttribute('aria-expanded', String(open));
    });
    els.siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  updateUI();
})();
