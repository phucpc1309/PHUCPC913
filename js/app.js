(() => {
  'use strict';

  const DATA = window.PHUC_PC_DATA;
  if (!DATA) {
    console.error('PHUC PC data module was not loaded.');
    return;
  }

  const { PC_BUILDS, fpsGames, getBuildFPS, getDisplayPartName } = DATA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const money = value => Number(value || 0).toLocaleString('vi-VN') + 'đ';
  const normalizeText = value => String(value ?? '').normalize('NFC');
  const normalizeSearch = value => normalizeText(value)
    .trim()
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ');
  const escapeHTML = value => normalizeText(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  const categoryLabels = {
    'chinh-dao': 'PC CHÍNH ĐẠO',
    'ta-dao': 'PC TÀ ĐẠO',
    x99: 'PC X99'
  };
  const categoryDescriptions = {
    'chinh-dao': 'Danh sách cấu hình PC Chính Đạo hiện có.',
    'ta-dao': 'Có thể sử dụng CMP 30HX/40HX, P104-100 hoặc P106-100; một số tổ hợp CPU – nền tảng (ví dụ Xeon E5-1230 v5) cần xác minh riêng.',
    x99: 'Các cấu hình sử dụng hoặc được phân loại theo nền tảng mainboard X99.'
  };

  let currentCategory = 'chinh-dao';
  let currentBuild = null;
  let currentBuyMessage = '';
  let lastCategoryRoute = 'chinh-dao';

  const pages = {
    home: $('#homePage'),
    category: $('#categoryPage'),
    detail: $('#detailPage'),
    compare: $('#comparePage'),
    fps: $('#fpsPage'),
    contact: $('#contactPage')
  };

  function getBuild(id) {
    return PC_BUILDS.find(build => build.id === id) || null;
  }

  function allBuildsSorted() {
    return [...PC_BUILDS].sort((a, b) =>
      Number(a.totalPrice || 0) - Number(b.totalPrice || 0) || a.name.localeCompare(b.name, 'vi')
    );
  }

  function routeFromHash() {
    let raw = (location.hash || '#home').slice(1);
    try { raw = decodeURIComponent(raw); } catch (_) { raw = 'home'; }
    if (raw.startsWith('category/')) return { route: 'category', category: raw.slice('category/'.length) };
    if (raw.startsWith('detail/')) return { route: 'detail', id: raw.slice('detail/'.length) };
    return { route: ['home', 'compare', 'fps', 'contact'].includes(raw) ? raw : 'home' };
  }

  function navigate(route, value) {
    let nextHash = route;
    if (route === 'category' && value) nextHash = `category/${encodeURIComponent(value)}`;
    else if (route === 'detail' && value) nextHash = `detail/${encodeURIComponent(value)}`;
    else if (!['home', 'compare', 'fps', 'contact'].includes(route)) nextHash = 'home';

    const next = `#${nextHash}`;
    if (location.hash === next) applyRoute();
    else location.hash = next;
    closeMenu();
  }

  function showPage(route) {
    Object.entries(pages).forEach(([key, element]) => {
      if (element) element.hidden = key !== route;
    });
    updateMenuActive(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function updateMenuActive(route) {
    $$('.menu-nav [data-route]').forEach(button => {
      button.classList.toggle('active', button.dataset.route === route);
    });
  }

  function applyRoute() {
    const parsed = routeFromHash();
    if (parsed.route === 'category') {
      renderCategory(parsed.category);
      lastCategoryRoute = currentCategory;
      showPage('category');
      return;
    }
    if (parsed.route === 'detail') {
      currentBuild = getBuild(parsed.id);
      if (!currentBuild) { navigate('home'); return; }
      currentCategory = currentBuild.category;
      renderDetail(currentBuild);
      showPage('detail');
      return;
    }
    currentBuild = null;
    showPage(parsed.route);
  }

  // Sliding navigation menu.
  const sideMenu = $('#sideMenu');
  const menuBackdrop = $('#menuBackdrop');
  sideMenu.inert = true;

  function openMenu() {
    sideMenu.inert = false;
    sideMenu.style.visibility = 'visible';
    sideMenu.classList.add('open');
    sideMenu.setAttribute('aria-hidden', 'false');
    menuBackdrop.hidden = false;
    $('#menuToggle').setAttribute('aria-expanded', 'true');
    $('#menuToggle').setAttribute('aria-label', 'Đóng menu');
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    const wasOpen = sideMenu.classList.contains('open');
    sideMenu.classList.remove('open');
    sideMenu.setAttribute('aria-hidden', 'true');
    sideMenu.inert = true;
    sideMenu.style.removeProperty('visibility');
    menuBackdrop.hidden = true;
    $('#menuToggle').setAttribute('aria-expanded', 'false');
    $('#menuToggle').setAttribute('aria-label', 'Mở menu');
    document.body.classList.remove('menu-open');
    if (wasOpen) $('#menuToggle').focus();
  }

  $('#menuToggle').addEventListener('click', () =>
    sideMenu.classList.contains('open') ? closeMenu() : openMenu()
  );
  $('#brandHome').addEventListener('click', event => {
    event.preventDefault();
    navigate('home');
  });
  $('#menuClose').addEventListener('click', closeMenu);
  menuBackdrop.addEventListener('click', closeMenu);
  $$('[data-route]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.route)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu();
      closeBuyModal();
      return;
    }

    if (event.key !== 'Tab') return;

    if (sideMenu.classList.contains('open')) {
      const controls = $$('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])', sideMenu);
      if (controls.length) {
        const first = controls[0];
        const last = controls[controls.length - 1];
        const focusIsInsideMenu = sideMenu.contains(document.activeElement);
        if (!focusIsInsideMenu) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
    }

    const modal = $('#buyModal');
    if (modal && !modal.hidden) {
      const controls = $$('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])', modal);
        if (controls.length) {
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault(); last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault(); first.focus();
          }
        }
    }
  });

  // One data-backed hardware search used on the homepage and category pages.
  function partOf(build, type) {
    return (build?.parts || []).find(part =>
      String(part.type).trim().toLocaleLowerCase('vi') === String(type).trim().toLocaleLowerCase('vi')
    ) || null;
  }

  function partText(build, type) {
    return partOf(build, type)?.displayName || '';
  }

  function getSearchablePartText(part) {
    return [part?.type, part?.displayName, part?.fullName].filter(Boolean).join(' ');
  }

  function matchesHardwareSearch(build, query, type = 'all') {
    const needle = normalizeSearch(query);
    if (!needle) return true;

    if (type === 'CPU' || type === 'MAIN' || type === 'VGA') {
      const partType = type === 'MAIN' ? 'Mainboard' : type;
      const part = partOf(build, partType);
      if (part && normalizeSearch(getSearchablePartText(part)).includes(needle)) return true;
      // X99 is an explicit category in the migrated source; include that category when searching X99 in MAIN mode.
      if (type === 'MAIN' && needle.includes('x99') && build.category === 'x99') return true;
      return false;
    }

    const wholeBuildText = normalizeSearch([
      build.name,
      categoryLabels[build.category],
      ...(build.parts || []).flatMap(part => [part.type, part.displayName, part.fullName])
    ].join(' '));
    return wholeBuildText.includes(needle);
  }

  function buildCardHTML(build) {
    const previewTypes = ['CPU', 'Mainboard', 'RAM', 'VGA'];
    const preview = previewTypes.map(type => {
      const part = partOf(build, type);
      if (!part) return '';
      const label = type === 'Mainboard' ? 'MAIN' : type;
      return `<div><b>${escapeHTML(label)}</b><span>${escapeHTML(part.displayName)}</span></div>`;
    }).filter(Boolean).join('');

    return `<article class="build-card" data-build-id="${escapeHTML(build.id)}">
      ${build.badge ? `<div class="build-card-top"><span class="build-badge">${escapeHTML(build.badge)}</span></div>` : ''}
      <div class="build-card-category">${escapeHTML(categoryLabels[build.category] || 'CẤU HÌNH PC')}</div>
      <h3>${escapeHTML(build.name)}</h3>
      <div class="build-price">${money(build.totalPrice)}</div>
      <div class="parts-preview">${preview || '<div><b>LINH KIỆN</b><span>Xem danh sách chi tiết</span></div>'}</div>
      <div class="build-card-actions"><button type="button" class="view-btn" data-open-build="${escapeHTML(build.id)}">XEM CHI TIẾT ↗</button></div>
    </article>`;
  }

  function renderHomeSearch() {
    const input = $('#homeBuildSearch');
    const panel = $('#homeSearchResults');
    const grid = $('#homeSearchGrid');
    const empty = $('#homeSearchEmpty');
    const query = input.value.trim();
    const type = $('#homeSearchType').value;

    if (!query) {
      panel.hidden = true;
      grid.innerHTML = '';
      $('#homeSearchClear').hidden = true;
      return;
    }

    const matches = allBuildsSorted().filter(build => matchesHardwareSearch(build, query, type));
    panel.hidden = false;
    $('#homeSearchClear').hidden = false;
    $('#homeSearchCount').textContent = `${matches.length} cấu hình phù hợp`;
    empty.hidden = matches.length > 0;
    grid.innerHTML = matches.map(buildCardHTML).join('');
  }

  $('#homeBuildSearch').addEventListener('input', renderHomeSearch);
  $('#homeSearchType').addEventListener('change', renderHomeSearch);
  $('#homeSearchClear').addEventListener('click', () => {
    $('#homeBuildSearch').value = '';
    $('#homeSearchType').value = 'all';
    renderHomeSearch();
    $('#homeBuildSearch').focus();
  });
  $('#homeSearchHide').addEventListener('click', () => {
    $('#homeBuildSearch').value = '';
    $('#homeSearchType').value = 'all';
    renderHomeSearch();
  });
  $('#homeSearchGrid').addEventListener('click', event => {
    const button = event.target.closest('[data-open-build]');
    if (button) navigate('detail', button.dataset.openBuild);
  });

  function isInPriceRange(price, range) {
    if (range === 'all') return true;
    if (range === 'under-1') return price < 1000000;
    const [min, max] = range.split('-').map(Number);
    return price >= min * 1000000 && price < max * 1000000;
  }

  // Keep the original price bands, but disable ranges that have no builds in the active category.
  // This avoids sending visitors into guaranteed-empty filters while remaining future-proof as data grows.
  function updatePriceFilterAvailability(category) {
    const select = $('#priceFilter');
    Array.from(select.options).forEach(option => {
      if (option.value === 'all') {
        option.disabled = false;
        return;
      }
      const hasBuild = PC_BUILDS.some(build =>
        build.category === category && isInPriceRange(Number(build.totalPrice || 0), option.value)
      );
      option.disabled = !hasBuild;
      option.title = hasBuild ? '' : 'Chưa có cấu hình trong danh mục này';
    });
    if (select.selectedOptions[0]?.disabled) select.value = 'all';
  }

  function renderCategory(category) {
    currentCategory = categoryLabels[category] ? category : 'chinh-dao';
    currentBuild = null;
    $('#categoryTitle').textContent = categoryLabels[currentCategory];
    $('#categorySubtitle').textContent = categoryDescriptions[currentCategory];
    updatePriceFilterAvailability(currentCategory);

    const range = $('#priceFilter').value || 'all';
    const query = $('#categorySearch').value.trim();
    const type = $('#categorySearchType').value;

    const builds = allBuildsSorted().filter(build =>
      build.category === currentCategory &&
      isInPriceRange(Number(build.totalPrice || 0), range) &&
      matchesHardwareSearch(build, query, type)
    );

    $('#buildCount').textContent = `${builds.length} / ${PC_BUILDS.filter(build => build.category === currentCategory).length} cấu hình`;
    $('#buildEmpty').hidden = builds.length > 0;
    $('#buildEmpty').textContent = query
      ? 'Không tìm thấy cấu hình có linh kiện khớp từ khóa trong danh mục này.'
      : 'Không có cấu hình trong mức giá đã chọn.';
    $('#buildGrid').innerHTML = builds.map(buildCardHTML).join('');
    $('#clearCategorySearch').hidden = !query && type === 'all';
  }

  $('#priceFilter').addEventListener('change', () => renderCategory(currentCategory));
  $('#categorySearch').addEventListener('input', () => renderCategory(currentCategory));
  $('#categorySearchType').addEventListener('change', () => renderCategory(currentCategory));
  $('#clearCategorySearch').addEventListener('click', () => {
    $('#categorySearch').value = '';
    $('#categorySearchType').value = 'all';
    $('#priceFilter').value = 'all';
    renderCategory(currentCategory);
    $('#categorySearch').focus();
  });

  $('#buildGrid').addEventListener('click', event => {
    const button = event.target.closest('[data-open-build]');
    if (button) navigate('detail', button.dataset.openBuild);
  });

  $$('[data-category]').forEach(button => button.addEventListener('click', () => {
    $('#categorySearch').value = '';
    $('#categorySearchType').value = 'all';
    $('#priceFilter').value = 'all';
    navigate('category', button.dataset.category);
  }));

  $('#detailBack').addEventListener('click', () => navigate('category', lastCategoryRoute || currentCategory));

  // Configuration details: actual stored components, prices, and original Shopee URLs.
  function renderDetail(build) {
    const box = $('#detailContent');
    if (!build) {
      box.innerHTML = '<p class="empty-state">Không tìm thấy cấu hình.</p>';
      return;
    }

    currentCategory = build.category;
    lastCategoryRoute = build.category;
    const specs = [
      ['CPU', 'CPU'], ['MAIN', 'Mainboard'], ['RAM', 'RAM'], ['VGA', 'VGA'],
      ['LƯU TRỮ', 'Storage'], ['NGUỒN', 'Nguồn'], ['CASE', 'Case'], ['TẢN', 'Tản']
    ];

    const groupedSpecs = specs.map(([label, type]) => {
      let value = '';
      if (type === 'Storage') {
        value = build.parts
          .filter(part => ['ssd', 'hdd'].includes(String(part.type).toLowerCase()))
          .map(part => `${part.type}: ${part.displayName}`)
          .join(' · ');
      } else {
        value = partText(build, type);
      }
      return `<div class="detail-spec"><span>${escapeHTML(label)}</span><strong>${value ? escapeHTML(value) : 'Chưa cung cấp'}</strong></div>`;
    }).join('');

    const safeZalo = 'https://zalo.me/0368075650';
    box.innerHTML = `
      <div class="detail-head">
        <div><span class="detail-category-tag">${escapeHTML(categoryLabels[build.category] || 'CẤU HÌNH PC')}</span><h1>${escapeHTML(build.name)}</h1></div>
        <div class="detail-total"><small>TỔNG GIÁ LINH KIỆN ĐANG LƯU</small><strong>${money(build.totalPrice)}</strong></div>
      </div>
      <p class="detail-price-note">Giá được tổng hợp từ dữ liệu giá linh kiện hiện có trong website. Giá bán và tình trạng hàng có thể thay đổi; vui lòng xác nhận lại với PHUC PC trước khi mua.</p>
      <section class="detail-overview">
        <div class="section-heading-row compact-heading"><div><span class="section-kicker">THÔNG SỐ</span><h2>Thông số cấu hình</h2></div></div>
        <div class="detail-spec-grid">${groupedSpecs}</div>
      </section>
      <div class="detail-action-row"><a class="detail-contact-btn" href="${safeZalo}" target="_blank" rel="noopener noreferrer">HỎI VỀ CẤU HÌNH QUA ZALO ↗</a></div>
      <section class="detail-components">
        <div class="section-heading-row compact-heading"><div><span class="section-kicker">LINH KIỆN CHI TIẾT</span><h2>Danh sách phần cứng</h2></div></div>
        <div class="parts-list">${build.parts.map((part, index) => {
          const link = part.shopeeUrl;
          const safeLink = link && /^https:\/\//i.test(link) ? link : '';
          return `<article class="part-row">
            <div class="part-main"><span class="part-type">${escapeHTML(part.type)}</span><div class="part-name">${escapeHTML(part.displayName)}</div></div>
            <div class="part-price">${part.price > 0 ? money(part.price) : 'Chưa cập nhật giá'}</div>
            <div class="part-actions">
              ${safeLink ? `<a class="shop-btn" href="${escapeHTML(safeLink)}" target="_blank" rel="noopener noreferrer"><img src="images/shopee-logo.png" alt="" onerror="this.hidden=true">SHOPEE</a>` : `<span class="shop-btn disabled" aria-disabled="true"><img src="images/shopee-logo.png" alt="" onerror="this.hidden=true">CHƯA CÓ LINK</span>`}
              <button type="button" class="buy-btn" data-buy-index="${index}">MUA HỘ</button>
            </div>
          </article>`;
        }).join('')}</div>
      </section>`;
  }

  $('#detailContent').addEventListener('click', event => {
    const button = event.target.closest('[data-buy-index]');
    if (!button || !currentBuild) return;
    const part = currentBuild.parts[Number(button.dataset.buyIndex)];
    if (part) openBuyModal(part, button);
  });

  // Buy-on-behalf message and copy action.
  function shortPrice(value) {
    const price = Number(value || 0);
    if (!price) return 'Chưa cập nhật giá';
    if (price < 1000000) {
      const k = price / 1000;
      return `${Number.isInteger(k) ? k : k.toFixed(1).replace(/\.0$/, '')}k`;
    }
    const million = Math.floor(price / 1000000);
    const thousand = Math.floor((price % 1000000) / 1000);
    return thousand === 0 ? `${million}m` : `${million}m${String(thousand).padStart(3, '0')}`;
  }

  let lastBuyTrigger = null;

  function openBuyModal(part, trigger) {
    lastBuyTrigger = trigger || document.activeElement;
    const productName = normalizeText(part.displayName || getDisplayPartName(part.fullName));
    const price = Number(part.price || 0);
    const priceLabel = price > 0 ? shortPrice(price) : 'Chưa cập nhật giá';
    currentBuyMessage = normalizeText(`Mình muốn bạn mua hộ sản phẩm ${productName} với giá ${priceLabel}.`);
    $('#buyProduct').textContent = productName;
    $('#buyPrice').textContent = price > 0 ? `${money(price)} (${priceLabel})` : 'Chưa cập nhật giá';
    $('#buyMessage').textContent = currentBuyMessage;
    $('#copyStatus').textContent = '';
    $('#buyModal').hidden = false;
    $('#buyClose').focus();
  }

  function closeBuyModal() {
    const modal = $('#buyModal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastBuyTrigger && lastBuyTrigger.isConnected) lastBuyTrigger.focus();
    lastBuyTrigger = null;
  }

  $('#buyClose').addEventListener('click', closeBuyModal);
  $('#buyModal').addEventListener('click', event => {
    if (event.target === $('#buyModal')) closeBuyModal();
  });

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) {}
      textarea.remove();
      return ok;
    }
  }

  let toastTimer;
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  $('#copyBuyMessage').addEventListener('click', async () => {
    const ok = await copyText(currentBuyMessage);
    $('#copyStatus').textContent = ok
      ? '✓ Đã sao chép nội dung.'
      : 'Không thể sao chép tự động. Bạn hãy sao chép nội dung trong khung tin nhắn.';
    if (ok) showToast('Đã sao chép nội dung mua hộ.');
  });

  // Existing FPS game data and original image paths.
  function gameById(id) {
    return fpsGames.find(game => game.id === id) || null;
  }

  function renderGamePreview(container, game) {
    if (!game) {
      container.innerHTML = '<span class="game-logo-missing">Chưa chọn game</span><span>Chưa chọn game</span>';
      return;
    }
    container.innerHTML = `<span class="game-logo-slot"><span class="game-logo-loading" aria-hidden="true"></span></span><span>${escapeHTML(game.name)}</span>`;
    const holder = $('.game-logo-slot', container);
    const img = new Image();
    img.decoding = 'async';
    img.loading = 'eager';
    img.alt = `${normalizeText(game.name)} — logo game`;
    img.className = 'game-preview-logo';
    img.onload = () => holder.replaceWith(img);
    img.onerror = () => {
      holder.innerHTML = '<span class="game-logo-missing" role="img" aria-label="Chưa có ảnh logo game">Ảnh game chưa có</span>';
    };
    img.src = game.icon;
  }

  function populateSelects() {
    const configs = allBuildsSorted();
    const buildOptions = configs.map(build =>
      `<option value="${escapeHTML(build.id)}">${escapeHTML(build.name)} — ${money(build.totalPrice)}</option>`
    ).join('');

    ['compareBuild1', 'compareBuild2', 'fpsBuild'].forEach(id => {
      const select = document.getElementById(id);
      if (select) select.insertAdjacentHTML('beforeend', buildOptions);
    });

    const gameOptions = fpsGames.map(game =>
      `<option value="${escapeHTML(game.id)}">${escapeHTML(game.name)}</option>`
    ).join('');
    ['compareGame', 'fpsGame'].forEach(id => {
      const select = document.getElementById(id);
      if (select) select.insertAdjacentHTML('beforeend', gameOptions);
    });

    if (configs.length) {
      if ($('#compareBuild1')) $('#compareBuild1').value = configs[0].id;
      if ($('#compareBuild2')) $('#compareBuild2').value = (configs[1] || configs[0]).id;
      if ($('#fpsBuild')) $('#fpsBuild').value = configs[0].id;
    }
    if (fpsGames.length) {
      if ($('#compareGame')) $('#compareGame').value = fpsGames[0].id;
      if ($('#fpsGame')) $('#fpsGame').value = fpsGames[0].id;
    }
    if ($('#compareGamePreview')) renderGamePreview($('#compareGamePreview'), gameById($('#compareGame').value));
    if ($('#fpsGamePreview')) renderGamePreview($('#fpsGamePreview'), gameById($('#fpsGame').value));
  }

  $('#compareGame').addEventListener('change', () => renderGamePreview($('#compareGamePreview'), gameById($('#compareGame').value)));
  $('#fpsGame').addEventListener('change', () => renderGamePreview($('#fpsGamePreview'), gameById($('#fpsGame').value)));

  function getAverageFPS(build, gameId) {
    const result = getBuildFPS(build, gameId);
    return result && Array.isArray(result.average) && result.average.length >= 3 ? result.average : null;
  }

  function fpsTable(headers, rows) {
    return `<div class="fps-table-wrap"><table class="fps-table"><thead><tr>${headers.map(header => `<th>${escapeHTML(header)}</th>`).join('')}</tr></thead><tbody>${rows.map(row =>
      `<tr>${row.map((cell, index) => `<td class="${index === 1 ? 'low-val' : index === 2 ? 'mid-val' : index === 3 ? 'high-val' : ''}">${escapeHTML(cell)}</td>`).join('')}</tr>`
    ).join('')}</tbody></table></div>`;
  }

  function resultUnavailable(gameName) {
    return `<div class="fps-unavailable">Chưa có dữ liệu FPS cho ${escapeHTML(gameName)} ở cấu hình đã chọn. PHUC PC không tự tạo số liệu thay thế.</div>`;
  }

  const levels = ['Thấp (Low)', 'Trung bình (Medium)', 'Cao (High)'];

  $('#compareButton').addEventListener('click', () => {
    const build1 = getBuild($('#compareBuild1').value);
    const build2 = getBuild($('#compareBuild2').value);
    const game = gameById($('#compareGame').value);
    const result = $('#compareResult');
    if (!build1 || !build2 || !game) {
      result.hidden = false;
      result.innerHTML = '<div class="fps-unavailable">Vui lòng chọn đủ hai cấu hình và một game.</div>';
      return;
    }
    const fps1 = getAverageFPS(build1, game.id);
    const fps2 = getAverageFPS(build2, game.id);
    result.hidden = false;
    if (!fps1 || !fps2) {
      result.innerHTML = resultUnavailable(game.name);
      return;
    }
    result.innerHTML = `<h3 class="result-title">${escapeHTML(game.name.toUpperCase())} / FPS THAM KHẢO</h3>${fpsTable(
      ['THIẾT LẬP', escapeHTML(build1.name), escapeHTML(build2.name)],
      levels.map((level, index) => [level, `${fps1[index]} FPS`, `${fps2[index]} FPS`])
    )}<p class="fps-disclaimer">FPS là số liệu tham khảo từ database gốc của PHUC PC theo thứ tự Low / Medium / High; không phải kết quả benchmark đo trực tiếp.</p>`;
  });

  $('#fpsButton').addEventListener('click', () => {
    const build = getBuild($('#fpsBuild').value);
    const game = gameById($('#fpsGame').value);
    const result = $('#fpsResult');
    if (!build || !game) {
      result.hidden = false;
      result.innerHTML = '<div class="fps-unavailable">Vui lòng chọn đủ cấu hình PC và game.</div>';
      return;
    }
    const values = getAverageFPS(build, game.id);
    result.hidden = false;
    if (!values) {
      result.innerHTML = resultUnavailable(game.name);
      return;
    }
    result.innerHTML = `<h3 class="result-title">${escapeHTML(game.name.toUpperCase())} / ${escapeHTML(build.name.toUpperCase())}</h3>${fpsTable(
      ['THIẾT LẬP', 'FPS'],
      levels.map((level, index) => [level, `${values[index]} FPS`])
    )}<p class="fps-disclaimer">FPS là số liệu ước tính tham khảo từ database gốc của PHUC PC theo thứ tự Low / Medium / High; hiệu năng thực tế có thể khác.</p>`;
  });

  // Browser Back / Forward and direct links.
  window.addEventListener('hashchange', applyRoute);
  if (!location.hash && location.protocol !== 'about:') {
    try { history.replaceState(null, '', `${location.pathname}${location.search}#home`); } catch (_) {}
  }

  // Initial states.
  $('#homeSearchClear').hidden = true;
  $('#clearCategorySearch').hidden = true;
  populateSelects();
  applyRoute();
})();
(() => {
  'use strict';

  const DATA = window.PHUC_PC_DATA;
  if (!DATA) {
    console.error('PHUC PC data module was not loaded.');
    return;
  }

  const { PC_BUILDS, fpsGames, getBuildFPS, getDisplayPartName } = DATA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const money = value => Number(value || 0).toLocaleString('vi-VN') + 'đ';
  const normalizeText = value => String(value ?? '').normalize('NFC');
  const normalizeSearch = value => normalizeText(value)
    .trim()
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ');
  const escapeHTML = value => normalizeText(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  const categoryLabels = {
    'chinh-dao': 'PC CHÍNH ĐẠO',
    'ta-dao': 'PC TÀ ĐẠO',
    x99: 'PC X99'
  };
  const categoryDescriptions = {
    'chinh-dao': 'Danh sách cấu hình PC Chính Đạo hiện có.',
    'ta-dao': 'Có thể sử dụng CMP 30HX/40HX, P104-100 hoặc P106-100; một số tổ hợp CPU – nền tảng (ví dụ Xeon E5-1230 v5) cần xác minh riêng.',
    x99: 'Các cấu hình sử dụng hoặc được phân loại theo nền tảng mainboard X99.'
  };

  let currentCategory = 'chinh-dao';
  let currentBuild = null;
  let currentBuyMessage = '';
  let lastCategoryRoute = 'chinh-dao';

  const pages = {
    home: $('#homePage'),
    category: $('#categoryPage'),
    detail: $('#detailPage'),
    compare: $('#comparePage'),
    fps: $('#fpsPage'),
    contact: $('#contactPage')
  };

  function getBuild(id) {
    return PC_BUILDS.find(build => build.id === id) || null;
  }

  function allBuildsSorted() {
    return [...PC_BUILDS].sort((a, b) =>
      Number(a.totalPrice || 0) - Number(b.totalPrice || 0) || a.name.localeCompare(b.name, 'vi')
    );
  }

  function routeFromHash() {
    let raw = (location.hash || '#home').slice(1);
    try { raw = decodeURIComponent(raw); } catch (_) { raw = 'home'; }
    if (raw.startsWith('category/')) return { route: 'category', category: raw.slice('category/'.length) };
    if (raw.startsWith('detail/')) return { route: 'detail', id: raw.slice('detail/'.length) };
    return { route: ['home', 'compare', 'fps', 'contact'].includes(raw) ? raw : 'home' };
  }

  function navigate(route, value) {
    let nextHash = route;
    if (route === 'category' && value) nextHash = `category/${encodeURIComponent(value)}`;
    else if (route === 'detail' && value) nextHash = `detail/${encodeURIComponent(value)}`;
    else if (!['home', 'compare', 'fps', 'contact'].includes(route)) nextHash = 'home';

    const next = `#${nextHash}`;
    if (location.hash === next) applyRoute();
    else location.hash = next;
    closeMenu();
  }

  function showPage(route) {
    Object.entries(pages).forEach(([key, element]) => {
      if (element) element.hidden = key !== route;
    });
    updateMenuActive(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function updateMenuActive(route) {
    $$('.menu-nav [data-route]').forEach(button => {
      button.classList.toggle('active', button.dataset.route === route);
    });
  }

  function applyRoute() {
    const parsed = routeFromHash();
    if (parsed.route === 'category') {
      renderCategory(parsed.category);
      lastCategoryRoute = currentCategory;
      showPage('category');
      return;
    }
    if (parsed.route === 'detail') {
      currentBuild = getBuild(parsed.id);
      if (!currentBuild) { navigate('home'); return; }
      currentCategory = currentBuild.category;
      renderDetail(currentBuild);
      showPage('detail');
      return;
    }
    currentBuild = null;
    showPage(parsed.route);
  }

  // Sliding navigation menu.
  const sideMenu = $('#sideMenu');
  const menuBackdrop = $('#menuBackdrop');
  sideMenu.inert = true;

  function openMenu() {
    sideMenu.inert = false;
    sideMenu.style.visibility = 'visible';
    sideMenu.classList.add('open');
    sideMenu.setAttribute('aria-hidden', 'false');
    menuBackdrop.hidden = false;
    $('#menuToggle').setAttribute('aria-expanded', 'true');
    $('#menuToggle').setAttribute('aria-label', 'Đóng menu');
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    const wasOpen = sideMenu.classList.contains('open');
    sideMenu.classList.remove('open');
    sideMenu.setAttribute('aria-hidden', 'true');
    sideMenu.inert = true;
    sideMenu.style.removeProperty('visibility');
    menuBackdrop.hidden = true;
    $('#menuToggle').setAttribute('aria-expanded', 'false');
    $('#menuToggle').setAttribute('aria-label', 'Mở menu');
    document.body.classList.remove('menu-open');
    if (wasOpen) $('#menuToggle').focus();
  }

  $('#menuToggle').addEventListener('click', () =>
    sideMenu.classList.contains('open') ? closeMenu() : openMenu()
  );
  $('#brandHome').addEventListener('click', event => {
    event.preventDefault();
    navigate('home');
  });
  $('#menuClose').addEventListener('click', closeMenu);
  menuBackdrop.addEventListener('click', closeMenu);
  $$('[data-route]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.route)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu();
      closeBuyModal();
      return;
    }

    if (event.key !== 'Tab') return;

    if (sideMenu.classList.contains('open')) {
      const controls = $$('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])', sideMenu);
      if (controls.length) {
        const first = controls[0];
        const last = controls[controls.length - 1];
        const focusIsInsideMenu = sideMenu.contains(document.activeElement);
        if (!focusIsInsideMenu) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
    }

    const modal = $('#buyModal');
    if (modal && !modal.hidden) {
      const controls = $$('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])', modal);
        if (controls.length) {
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault(); last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault(); first.focus();
          }
        }
    }
  });

  // One data-backed hardware search used on the homepage and category pages.
  function partOf(build, type) {
    return (build?.parts || []).find(part =>
      String(part.type).trim().toLocaleLowerCase('vi') === String(type).trim().toLocaleLowerCase('vi')
    ) || null;
  }

  function partText(build, type) {
    return partOf(build, type)?.displayName || '';
  }

  function getSearchablePartText(part) {
    return [part?.type, part?.displayName, part?.fullName].filter(Boolean).join(' ');
  }

  function matchesHardwareSearch(build, query, type = 'all') {
    const needle = normalizeSearch(query);
    if (!needle) return true;

    if (type === 'CPU' || type === 'MAIN' || type === 'VGA') {
      const partType = type === 'MAIN' ? 'Mainboard' : type;
      const part = partOf(build, partType);
      if (part && normalizeSearch(getSearchablePartText(part)).includes(needle)) return true;
      // X99 is an explicit category in the migrated source; include that category when searching X99 in MAIN mode.
      if (type === 'MAIN' && needle.includes('x99') && build.category === 'x99') return true;
      return false;
    }

    const wholeBuildText = normalizeSearch([
      build.name,
      categoryLabels[build.category],
      ...(build.parts || []).flatMap(part => [part.type, part.displayName, part.fullName])
    ].join(' '));
    return wholeBuildText.includes(needle);
  }

  function buildCardHTML(build) {
    const previewTypes = ['CPU', 'Mainboard', 'RAM', 'VGA'];
    const preview = previewTypes.map(type => {
      const part = partOf(build, type);
      if (!part) return '';
      const label = type === 'Mainboard' ? 'MAIN' : type;
      return `<div><b>${escapeHTML(label)}</b><span>${escapeHTML(part.displayName)}</span></div>`;
    }).filter(Boolean).join('');

    return `<article class="build-card" data-build-id="${escapeHTML(build.id)}">
      ${build.badge ? `<div class="build-card-top"><span class="build-badge">${escapeHTML(build.badge)}</span></div>` : ''}
      <div class="build-card-category">${escapeHTML(categoryLabels[build.category] || 'CẤU HÌNH PC')}</div>
      <h3>${escapeHTML(build.name)}</h3>
      <div class="build-price">${money(build.totalPrice)}</div>
      <div class="parts-preview">${preview || '<div><b>LINH KIỆN</b><span>Xem danh sách chi tiết</span></div>'}</div>
      <div class="build-card-actions"><button type="button" class="view-btn" data-open-build="${escapeHTML(build.id)}">XEM CHI TIẾT ↗</button></div>
    </article>`;
  }

  function renderHomeSearch() {
    const input = $('#homeBuildSearch');
    const panel = $('#homeSearchResults');
    const grid = $('#homeSearchGrid');
    const empty = $('#homeSearchEmpty');
    const query = input.value.trim();
    const type = $('#homeSearchType').value;

    if (!query) {
      panel.hidden = true;
      grid.innerHTML = '';
      $('#homeSearchClear').hidden = true;
      return;
    }

    const matches = allBuildsSorted().filter(build => matchesHardwareSearch(build, query, type));
    panel.hidden = false;
    $('#homeSearchClear').hidden = false;
    $('#homeSearchCount').textContent = `${matches.length} cấu hình phù hợp`;
    empty.hidden = matches.length > 0;
    grid.innerHTML = matches.map(buildCardHTML).join('');
  }

  $('#homeBuildSearch').addEventListener('input', renderHomeSearch);
  $('#homeSearchType').addEventListener('change', renderHomeSearch);
  $('#homeSearchClear').addEventListener('click', () => {
    $('#homeBuildSearch').value = '';
    $('#homeSearchType').value = 'all';
    renderHomeSearch();
    $('#homeBuildSearch').focus();
  });
  $('#homeSearchHide').addEventListener('click', () => {
    $('#homeBuildSearch').value = '';
    $('#homeSearchType').value = 'all';
    renderHomeSearch();
  });
  $('#homeSearchGrid').addEventListener('click', event => {
    const button = event.target.closest('[data-open-build]');
    if (button) navigate('detail', button.dataset.openBuild);
  });

  function isInPriceRange(price, range) {
    if (range === 'all') return true;
    if (range === 'under-1') return price < 1000000;
    const [min, max] = range.split('-').map(Number);
    return price >= min * 1000000 && price < max * 1000000;
  }

  // Keep the original price bands, but disable ranges that have no builds in the active category.
  // This avoids sending visitors into guaranteed-empty filters while remaining future-proof as data grows.
  function updatePriceFilterAvailability(category) {
    const select = $('#priceFilter');
    Array.from(select.options).forEach(option => {
      if (option.value === 'all') {
        option.disabled = false;
        return;
      }
      const hasBuild = PC_BUILDS.some(build =>
        build.category === category && isInPriceRange(Number(build.totalPrice || 0), option.value)
      );
      option.disabled = !hasBuild;
      option.title = hasBuild ? '' : 'Chưa có cấu hình trong danh mục này';
    });
    if (select.selectedOptions[0]?.disabled) select.value = 'all';
  }

  function renderCategory(category) {
    currentCategory = categoryLabels[category] ? category : 'chinh-dao';
    currentBuild = null;
    $('#categoryTitle').textContent = categoryLabels[currentCategory];
    $('#categorySubtitle').textContent = categoryDescriptions[currentCategory];
    updatePriceFilterAvailability(currentCategory);

    const range = $('#priceFilter').value || 'all';
    const query = $('#categorySearch').value.trim();
    const type = $('#categorySearchType').value;

    const builds = allBuildsSorted().filter(build =>
      build.category === currentCategory &&
      isInPriceRange(Number(build.totalPrice || 0), range) &&
      matchesHardwareSearch(build, query, type)
    );

    $('#buildCount').textContent = `${builds.length} / ${PC_BUILDS.filter(build => build.category === currentCategory).length} cấu hình`;
    $('#buildEmpty').hidden = builds.length > 0;
    $('#buildEmpty').textContent = query
      ? 'Không tìm thấy cấu hình có linh kiện khớp từ khóa trong danh mục này.'
      : 'Không có cấu hình trong mức giá đã chọn.';
    $('#buildGrid').innerHTML = builds.map(buildCardHTML).join('');
    $('#clearCategorySearch').hidden = !query && type === 'all';
  }

  $('#priceFilter').addEventListener('change', () => renderCategory(currentCategory));
  $('#categorySearch').addEventListener('input', () => renderCategory(currentCategory));
  $('#categorySearchType').addEventListener('change', () => renderCategory(currentCategory));
  $('#clearCategorySearch').addEventListener('click', () => {
    $('#categorySearch').value = '';
    $('#categorySearchType').value = 'all';
    $('#priceFilter').value = 'all';
    renderCategory(currentCategory);
    $('#categorySearch').focus();
  });

  $('#buildGrid').addEventListener('click', event => {
    const button = event.target.closest('[data-open-build]');
    if (button) navigate('detail', button.dataset.openBuild);
  });

  $$('[data-category]').forEach(button => button.addEventListener('click', () => {
    $('#categorySearch').value = '';
    $('#categorySearchType').value = 'all';
    $('#priceFilter').value = 'all';
    navigate('category', button.dataset.category);
  }));

  $('#detailBack').addEventListener('click', () => navigate('category', lastCategoryRoute || currentCategory));

  // Configuration details: actual stored components, prices, and original Shopee URLs.
  function renderDetail(build) {
    const box = $('#detailContent');
    if (!build) {
      box.innerHTML = '<p class="empty-state">Không tìm thấy cấu hình.</p>';
      return;
    }

    currentCategory = build.category;
    lastCategoryRoute = build.category;
    const specs = [
      ['CPU', 'CPU'], ['MAIN', 'Mainboard'], ['RAM', 'RAM'], ['VGA', 'VGA'],
      ['LƯU TRỮ', 'Storage'], ['NGUỒN', 'Nguồn'], ['CASE', 'Case'], ['TẢN', 'Tản']
    ];

    const groupedSpecs = specs.map(([label, type]) => {
      let value = '';
      if (type === 'Storage') {
        value = build.parts
          .filter(part => ['ssd', 'hdd'].includes(String(part.type).toLowerCase()))
          .map(part => `${part.type}: ${part.displayName}`)
          .join(' · ');
      } else {
        value = partText(build, type);
      }
      return `<div class="detail-spec"><span>${escapeHTML(label)}</span><strong>${value ? escapeHTML(value) : 'Chưa cung cấp'}</strong></div>`;
    }).join('');

    const safeZalo = 'https://zalo.me/0368075650';
    box.innerHTML = `
      <div class="detail-head">
        <div><span class="detail-category-tag">${escapeHTML(categoryLabels[build.category] || 'CẤU HÌNH PC')}</span><h1>${escapeHTML(build.name)}</h1></div>
        <div class="detail-total"><small>TỔNG GIÁ LINH KIỆN ĐANG LƯU</small><strong>${money(build.totalPrice)}</strong></div>
      </div>
      <p class="detail-price-note">Giá được tổng hợp từ dữ liệu giá linh kiện hiện có trong website. Giá bán và tình trạng hàng có thể thay đổi; vui lòng xác nhận lại với PHUC PC trước khi mua.</p>
      <section class="detail-overview">
        <div class="section-heading-row compact-heading"><div><span class="section-kicker">THÔNG SỐ</span><h2>Thông số cấu hình</h2></div></div>
        <div class="detail-spec-grid">${groupedSpecs}</div>
      </section>
      <div class="detail-action-row"><a class="detail-contact-btn" href="${safeZalo}" target="_blank" rel="noopener noreferrer">HỎI VỀ CẤU HÌNH QUA ZALO ↗</a></div>
      <section class="detail-components">
        <div class="section-heading-row compact-heading"><div><span class="section-kicker">LINH KIỆN CHI TIẾT</span><h2>Danh sách phần cứng</h2></div></div>
        <div class="parts-list">${build.parts.map((part, index) => {
          const link = part.shopeeUrl;
          const safeLink = link && /^https:\/\//i.test(link) ? link : '';
          return `<article class="part-row">
            <div class="part-main"><span class="part-type">${escapeHTML(part.type)}</span><div class="part-name">${escapeHTML(part.displayName)}</div></div>
            <div class="part-price">${part.price > 0 ? money(part.price) : 'Chưa cập nhật giá'}</div>
            <div class="part-actions">
              ${safeLink ? `<a class="shop-btn" href="${escapeHTML(safeLink)}" target="_blank" rel="noopener noreferrer"><img src="images/shopee-logo.png" alt="" onerror="this.hidden=true">SHOPEE</a>` : `<span class="shop-btn disabled" aria-disabled="true"><img src="images/shopee-logo.png" alt="" onerror="this.hidden=true">CHƯA CÓ LINK</span>`}
              <button type="button" class="buy-btn" data-buy-index="${index}">MUA HỘ</button>
            </div>
          </article>`;
        }).join('')}</div>
      </section>`;
  }

  $('#detailContent').addEventListener('click', event => {
    const button = event.target.closest('[data-buy-index]');
    if (!button || !currentBuild) return;
    const part = currentBuild.parts[Number(button.dataset.buyIndex)];
    if (part) openBuyModal(part, button);
  });

  // Buy-on-behalf message and copy action.
  function shortPrice(value) {
    const price = Number(value || 0);
    if (!price) return 'Chưa cập nhật giá';
    if (price < 1000000) {
      const k = price / 1000;
      return `${Number.isInteger(k) ? k : k.toFixed(1).replace(/\.0$/, '')}k`;
    }
    const million = Math.floor(price / 1000000);
    const thousand = Math.floor((price % 1000000) / 1000);
    return thousand === 0 ? `${million}m` : `${million}m${String(thousand).padStart(3, '0')}`;
  }

  let lastBuyTrigger = null;

  function openBuyModal(part, trigger) {
    lastBuyTrigger = trigger || document.activeElement;
    const productName = normalizeText(part.displayName || getDisplayPartName(part.fullName));
    const price = Number(part.price || 0);
    const priceLabel = price > 0 ? shortPrice(price) : 'Chưa cập nhật giá';
    currentBuyMessage = normalizeText(`Mình muốn bạn mua hộ sản phẩm ${productName} với giá ${priceLabel}.`);
    $('#buyProduct').textContent = productName;
    $('#buyPrice').textContent = price > 0 ? `${money(price)} (${priceLabel})` : 'Chưa cập nhật giá';
    $('#buyMessage').textContent = currentBuyMessage;
    $('#copyStatus').textContent = '';
    $('#buyModal').hidden = false;
    $('#buyClose').focus();
  }

  function closeBuyModal() {
    const modal = $('#buyModal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastBuyTrigger && lastBuyTrigger.isConnected) lastBuyTrigger.focus();
    lastBuyTrigger = null;
  }

  $('#buyClose').addEventListener('click', closeBuyModal);
  $('#buyModal').addEventListener('click', event => {
    if (event.target === $('#buyModal')) closeBuyModal();
  });

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) {}
      textarea.remove();
      return ok;
    }
  }

  let toastTimer;
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  $('#copyBuyMessage').addEventListener('click', async () => {
    const ok = await copyText(currentBuyMessage);
    $('#copyStatus').textContent = ok
      ? '✓ Đã sao chép nội dung.'
      : 'Không thể sao chép tự động. Bạn hãy sao chép nội dung trong khung tin nhắn.';
    if (ok) showToast('Đã sao chép nội dung mua hộ.');
  });

  // Existing FPS game data and original image paths.
  function gameById(id) {
    return fpsGames.find(game => game.id === id) || null;
  }

  function renderGamePreview(container, game) {
    if (!game) {
      container.innerHTML = '<span class="game-logo-missing">Chưa chọn game</span><span>Chưa chọn game</span>';
      return;
    }
    container.innerHTML = `<span class="game-logo-slot"><span class="game-logo-loading" aria-hidden="true"></span></span><span>${escapeHTML(game.name)}</span>`;
    const holder = $('.game-logo-slot', container);
    const img = new Image();
    img.decoding = 'async';
    img.loading = 'eager';
    img.alt = `${normalizeText(game.name)} — logo game`;
    img.className = 'game-preview-logo';
    img.onload = () => holder.replaceWith(img);
    img.onerror = () => {
      holder.innerHTML = '<span class="game-logo-missing" role="img" aria-label="Chưa có ảnh logo game">Ảnh game chưa có</span>';
    };
    img.src = game.icon;
  }

  function populateSelects() {
    const configs = allBuildsSorted();
    const buildOptions = configs.map(build =>
      `<option value="${escapeHTML(build.id)}">${escapeHTML(build.name)} — ${money(build.totalPrice)}</option>`
    ).join('');

    ['compareBuild1', 'compareBuild2', 'fpsBuild'].forEach(id => {
      const select = document.getElementById(id);
      if (select) select.insertAdjacentHTML('beforeend', buildOptions);
    });

    const gameOptions = fpsGames.map(game =>
      `<option value="${escapeHTML(game.id)}">${escapeHTML(game.name)}</option>`
    ).join('');
    ['compareGame', 'fpsGame'].forEach(id => {
      const select = document.getElementById(id);
      if (select) select.insertAdjacentHTML('beforeend', gameOptions);
    });

    if (configs.length) {
      if ($('#compareBuild1')) $('#compareBuild1').value = configs[0].id;
      if ($('#compareBuild2')) $('#compareBuild2').value = (configs[1] || configs[0]).id;
      if ($('#fpsBuild')) $('#fpsBuild').value = configs[0].id;
    }
    if (fpsGames.length) {
      if ($('#compareGame')) $('#compareGame').value = fpsGames[0].id;
      if ($('#fpsGame')) $('#fpsGame').value = fpsGames[0].id;
    }
    if ($('#compareGamePreview')) renderGamePreview($('#compareGamePreview'), gameById($('#compareGame').value));
    if ($('#fpsGamePreview')) renderGamePreview($('#fpsGamePreview'), gameById($('#fpsGame').value));
  }

  $('#compareGame').addEventListener('change', () => renderGamePreview($('#compareGamePreview'), gameById($('#compareGame').value)));
  $('#fpsGame').addEventListener('change', () => renderGamePreview($('#fpsGamePreview'), gameById($('#fpsGame').value)));

  function getAverageFPS(build, gameId) {
    const result = getBuildFPS(build, gameId);
    return result && Array.isArray(result.average) && result.average.length >= 3 ? result.average : null;
  }

  function fpsTable(headers, rows) {
    return `<div class="fps-table-wrap"><table class="fps-table"><thead><tr>${headers.map(header => `<th>${escapeHTML(header)}</th>`).join('')}</tr></thead><tbody>${rows.map(row =>
      `<tr>${row.map((cell, index) => `<td class="${index === 1 ? 'low-val' : index === 2 ? 'mid-val' : index === 3 ? 'high-val' : ''}">${escapeHTML(cell)}</td>`).join('')}</tr>`
    ).join('')}</tbody></table></div>`;
  }

  function resultUnavailable(gameName) {
    return `<div class="fps-unavailable">Chưa có dữ liệu FPS cho ${escapeHTML(gameName)} ở cấu hình đã chọn. PHUC PC không tự tạo số liệu thay thế.</div>`;
  }

  const levels = ['Thấp (Low)', 'Trung bình (Medium)', 'Cao (High)'];

  $('#compareButton').addEventListener('click', () => {
    const build1 = getBuild($('#compareBuild1').value);
    const build2 = getBuild($('#compareBuild2').value);
    const game = gameById($('#compareGame').value);
    const result = $('#compareResult');
    if (!build1 || !build2 || !game) {
      result.hidden = false;
      result.innerHTML = '<div class="fps-unavailable">Vui lòng chọn đủ hai cấu hình và một game.</div>';
      return;
    }
    const fps1 = getAverageFPS(build1, game.id);
    const fps2 = getAverageFPS(build2, game.id);
    result.hidden = false;
    if (!fps1 || !fps2) {
      result.innerHTML = resultUnavailable(game.name);
      return;
    }
    result.innerHTML = `<h3 class="result-title">${escapeHTML(game.name.toUpperCase())} / FPS THAM KHẢO</h3>${fpsTable(
      ['THIẾT LẬP', escapeHTML(build1.name), escapeHTML(build2.name)],
      levels.map((level, index) => [level, `${fps1[index]} FPS`, `${fps2[index]} FPS`])
    )}<p class="fps-disclaimer">FPS là số liệu tham khảo từ database gốc của PHUC PC theo thứ tự Low / Medium / High; không phải kết quả benchmark đo trực tiếp.</p>`;
  });

  $('#fpsButton').addEventListener('click', () => {
    const build = getBuild($('#fpsBuild').value);
    const game = gameById($('#fpsGame').value);
    const result = $('#fpsResult');
    if (!build || !game) {
      result.hidden = false;
      result.innerHTML = '<div class="fps-unavailable">Vui lòng chọn đủ cấu hình PC và game.</div>';
      return;
    }
    const values = getAverageFPS(build, game.id);
    result.hidden = false;
    if (!values) {
      result.innerHTML = resultUnavailable(game.name);
      return;
    }
    result.innerHTML = `<h3 class="result-title">${escapeHTML(game.name.toUpperCase())} / ${escapeHTML(build.name.toUpperCase())}</h3>${fpsTable(
      ['THIẾT LẬP', 'FPS'],
      levels.map((level, index) => [level, `${values[index]} FPS`])
    )}<p class="fps-disclaimer">FPS là số liệu ước tính tham khảo từ database gốc của PHUC PC theo thứ tự Low / Medium / High; hiệu năng thực tế có thể khác.</p>`;
  });

  // Browser Back / Forward and direct links.
  window.addEventListener('hashchange', applyRoute);
  if (!location.hash && location.protocol !== 'about:') {
    try { history.replaceState(null, '', `${location.pathname}${location.search}#home`); } catch (_) {}
  }

  // Initial states.
  $('#homeSearchClear').hidden = true;
  $('#clearCategorySearch').hidden = true;
  populateSelects();
  applyRoute();
})();
