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
  // Normalize dynamic strings to NFC so Vietnamese diacritics use canonical precomposed characters.
  const normalizeText = value => String(value ?? '').normalize('NFC');
  const escapeHTML = value => normalizeText(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const categoryLabels = {'chinh-dao':'PC CHÍNH ĐẠO','ta-dao':'PC TÀ ĐẠO','x99':'PC X99'};
  const categoryDescriptions = {'chinh-dao':'Các cấu hình PC tiêu chuẩn trong danh sách PHUC PC.','ta-dao':'Nhóm cấu hình phần cứng chuyên dụng, có thể gồm VGA liên quan đến đào hoặc nền tảng CPU cần kiểm tra tương thích.','x99':'Các cấu hình sử dụng nền tảng mainboard X99.'};
  let currentCategory = 'chinh-dao';
  let currentBuild = null;
  let currentBuyMessage = '';

  const pages = {
    home: $('#homePage'), category: $('#categoryPage'), detail: $('#detailPage'),
    compare: $('#comparePage'), fps: $('#fpsPage'), contact: $('#contactPage')
  };

  function getBuild(id) { return PC_BUILDS.find(build => build.id === id) || null; }
  function allBuildsSorted() { return [...PC_BUILDS].sort((a,b) => a.totalPrice - b.totalPrice || a.name.localeCompare(b.name,'vi')); }
  function routeFromHash() {
    let raw = (location.hash || '#home').slice(1);
    try { raw = decodeURIComponent(raw); } catch (_) { raw = 'home'; }
    if (raw.startsWith('category/')) return { route:'category', category:raw.slice('category/'.length) };
    if (raw.startsWith('detail/')) return { route:'detail', id:raw.slice('detail/'.length) };
    return { route: ['home','compare','fps','contact'].includes(raw) ? raw : 'home' };
  }
  function navigate(route, value) {
    let nextHash;
    if (route === 'category' && value) nextHash = `category/${encodeURIComponent(value)}`;
    else if (route === 'detail' && value) nextHash = `detail/${encodeURIComponent(value)}`;
    else if (['home','compare','fps','contact'].includes(route)) nextHash = route;
    else nextHash = 'home';

    // Close the drawer for every navigation source, not only menu selections.
    closeMenu();
    const target = `#${nextHash}`;
    if (location.hash === target) {
      // hashchange does not fire when the URL is unchanged; still re-sync the view.
      applyRoute();
    } else {
      location.hash = nextHash;
    }
  }
  function showPage(route) {
    Object.values(pages).forEach(page => { if (page) page.hidden = true; });
    const page = pages[route] || pages.home;
    page.hidden = false;
    if (route === 'category') renderCategory(currentCategory);
    if (route === 'detail') renderDetail(currentBuild);
    updateMenuActive(route);
    window.scrollTo({ top:0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function updateMenuActive(route) {
    $$('.menu-nav button').forEach(button => button.classList.toggle('active', button.dataset.route === route));
  }
  function applyRoute() {
    const parsed = routeFromHash();
    if (parsed.route === 'category') {
      currentCategory = Object.hasOwn(categoryLabels, parsed.category) ? parsed.category : 'chinh-dao';
      showPage('category');
    } else if (parsed.route === 'detail') {
      currentBuild = getBuild(parsed.id);
      if (!currentBuild) { navigate('home'); return; }
      showPage('detail');
    } else {
      showPage(parsed.route);
    }
  }

  // Sliding menu: outside click, Escape and selection all close it.
  const sideMenu = $('#sideMenu');
  const menuBackdrop = $('#menuBackdrop');
  function openMenu() {
    sideMenu.classList.add('open');
    sideMenu.setAttribute('aria-hidden','false');
    menuBackdrop.hidden = false;
    $('#menuToggle').setAttribute('aria-expanded','true');
    $('#menuToggle').setAttribute('aria-label','Đóng menu');
    document.body.classList.add('menu-open');
  }
  function closeMenu() {
    sideMenu.classList.remove('open');
    sideMenu.setAttribute('aria-hidden','true');
    menuBackdrop.hidden = true;
    $('#menuToggle').setAttribute('aria-expanded','false');
    $('#menuToggle').setAttribute('aria-label','Mở menu');
    document.body.classList.remove('menu-open');
  }
  $('#menuToggle').addEventListener('click', () => sideMenu.classList.contains('open') ? closeMenu() : openMenu());
  $('#brandHome').addEventListener('click', event => { event.preventDefault(); navigate('home'); });
  $('#menuClose').addEventListener('click', closeMenu);
  menuBackdrop.addEventListener('click', closeMenu);
  // All in-page route controls share one handler (menu, category Home, and other Home buttons).
  $$('[data-route]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.route)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { closeMenu(); closeBuyModal(); }
  });

  // Category classification, actual total and price-range filtering.
  function isInPriceRange(price, range) {
    if (range === 'all') return true;
    if (range === 'under-1') return price < 1000000;
    const [min,max] = range.split('-').map(Number);
    return price >= min * 1000000 && price < max * 1000000;
  }
  function renderCategory(category) {
    currentCategory = categoryLabels[category] ? category : 'chinh-dao';
    $('#categoryTitle').textContent = categoryLabels[currentCategory];
    $('#categorySubtitle').textContent = categoryDescriptions[currentCategory];
    const taDaoInfo = $('#taDaoInfo');
    if (taDaoInfo) taDaoInfo.hidden = currentCategory !== 'ta-dao';
    const range = $('#priceFilter').value || 'all';
    const builds = allBuildsSorted().filter(build => build.category === currentCategory && isInPriceRange(build.totalPrice, range));
    $('#buildCount').textContent = `${builds.length} cấu hình`;
    $('#buildEmpty').hidden = builds.length > 0;
    $('#buildGrid').innerHTML = builds.map(build => {
      const previewTypes = ['Mainboard','CPU','VGA','RAM'];
      const preview = previewTypes.map(type => {
        const part = build.parts.find(p => p.type.toLowerCase() === type.toLowerCase());
        return part ? `<div><b>${escapeHTML(type === 'Mainboard' ? 'MAIN' : type)}</b><span>${escapeHTML(part.displayName)}</span></div>` : '';
      }).filter(Boolean).join('');
      return `<article class="build-card">
        ${build.badge ? `<div class="build-card-top"><span class="build-badge">${escapeHTML(build.badge)}</span></div>` : ''}
        <h3>${escapeHTML(build.name)}</h3><div class="build-price">${money(build.totalPrice)}</div>
        <div class="parts-preview">${preview || '<div><b>LINH KIỆN</b><span>Xem danh sách chi tiết</span></div>'}</div>
        <button type="button" class="view-btn" data-open-build="${escapeHTML(build.id)}">XEM CHI TIẾT CẤU HÌNH ↗</button>
      </article>`;
    }).join('');
  }
  $('#priceFilter').addEventListener('change', () => renderCategory(currentCategory));
  $('#buildGrid').addEventListener('click', event => {
    const button = event.target.closest('[data-open-build]');
    if (button) navigate('detail', button.dataset.openBuild);
  });
  $$('[data-category]').forEach(button => button.addEventListener('click', () => navigate('category', button.dataset.category)));
  $('#detailBack').addEventListener('click', () => navigate('category', currentCategory));

  // Build detail and component actions.
  function renderDetail(build) {
    const box = $('#detailContent');
    if (!build) { box.innerHTML = '<p class="empty-state">Không tìm thấy cấu hình.</p>'; return; }
    currentCategory = build.category;
    box.innerHTML = `
      <div class="detail-head"><div><h1>${escapeHTML(build.name)}</h1></div>
        <div class="detail-total"><small>TỔNG GIÁ CẤU HÌNH</small><strong>${money(build.totalPrice)}</strong></div>
      </div>
      <div class="parts-list">${build.parts.map((part,index) => {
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
      }).join('')}</div>`;
  }
  $('#detailContent').addEventListener('click', event => {
    const button = event.target.closest('[data-buy-index]');
    if (!button || !currentBuild) return;
    const part = currentBuild.parts[Number(button.dataset.buyIndex)];
    if (part) openBuyModal(part);
  });

  // Buy-on-behalf modal and copy flow.
  function shortPrice(value) {
    const price = Number(value || 0);
    if (!price) return 'Chưa cập nhật giá';
    if (price < 1000000) {
      const k = price / 1000;
      return `${Number.isInteger(k) ? k : k.toFixed(1).replace(/\.0$/,'')}k`;
    }
    const million = Math.floor(price / 1000000);
    const thousand = Math.floor((price % 1000000) / 1000);
    return thousand === 0 ? `${million}m` : `${million}m${String(thousand).padStart(3,'0')}`;
  }
  function openBuyModal(part) {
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
  function closeBuyModal() { if ($('#buyModal')) $('#buyModal').hidden = true; }
  $('#buyClose').addEventListener('click', closeBuyModal);
  $('#buyModal').addEventListener('click', event => { if (event.target === $('#buyModal')) closeBuyModal(); });
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (_) {
      const textarea = document.createElement('textarea');
      textarea.value = text; textarea.style.position = 'fixed'; textarea.style.opacity = '0';
      document.body.appendChild(textarea); textarea.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      textarea.remove(); return ok;
    }
  }
  $('#copyBuyMessage').addEventListener('click', async () => {
    const ok = await copyText(currentBuyMessage);
    $('#copyStatus').textContent = ok ? '✓ Đã sao chép nội dung.' : 'Không thể sao chép tự động. Bạn hãy sao chép nội dung trong khung tin nhắn.';
    if (ok) showToast('Đã sao chép nội dung mua hộ.');
  });
  let toastTimer;
  function showToast(message) {
    const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  // FPS game previews and selectors use the original 19-game list.
  function gameById(id) { return fpsGames.find(game => game.id === id) || null; }
  function renderGamePreview(container, game) {
    container.replaceChildren();
    if (!game) {
      const empty = document.createElement('span');
      empty.textContent = 'Chưa chọn game';
      container.appendChild(empty);
      return;
    }

    const imagePath = String(game.icon || '').trim();
    const name = normalizeText(game.name);
    const image = document.createElement('img');
    image.className = 'game-preview-logo';
    image.alt = `${name} — ảnh game gốc`;
    image.loading = 'eager';
    image.decoding = 'async';
    image.addEventListener('error', () => {
      image.remove();
      container.dataset.logoStatus = 'missing';
      console.warn(`PHUC PC: Không tìm thấy ảnh game gốc "${imagePath}" cho "${name}".`);
    }, { once: true });
    image.addEventListener('load', () => {
      container.dataset.logoStatus = 'loaded';
    }, { once: true });

    const label = document.createElement('span');
    label.textContent = name;
    container.append(image, label);
    if (imagePath) image.src = imagePath;
    else {
      image.remove();
      container.dataset.logoStatus = 'missing';
      console.warn(`PHUC PC: Game "${name}" chưa khai báo đường dẫn ảnh gốc.`);
    }
  }
  function populateSelects() {
    const configs = allBuildsSorted();
    const buildOptions = configs.map(build => `<option value="${escapeHTML(build.id)}">${escapeHTML(build.name)} — ${money(build.totalPrice)}</option>`).join('');
    ['compareBuild1','compareBuild2','fpsBuild'].forEach(id => {
      const select = document.getElementById(id);
      select.insertAdjacentHTML('beforeend', buildOptions);
    });
    const gameOptions = fpsGames.map(game => `<option value="${escapeHTML(game.id)}">${escapeHTML(game.name)}</option>`).join('');
    ['compareGame','fpsGame'].forEach(id => document.getElementById(id).insertAdjacentHTML('beforeend', gameOptions));
    if (configs.length) {
      $('#compareBuild1').value = configs[0].id;
      $('#compareBuild2').value = (configs[1] || configs[0]).id;
      $('#fpsBuild').value = configs[0].id;
    }
    if (fpsGames.length) { $('#compareGame').value = fpsGames[0].id; $('#fpsGame').value = fpsGames[0].id; }
    renderGamePreview($('#compareGamePreview'), gameById($('#compareGame').value));
    renderGamePreview($('#fpsGamePreview'), gameById($('#fpsGame').value));
  }
  $('#compareGame').addEventListener('change', () => renderGamePreview($('#compareGamePreview'), gameById($('#compareGame').value)));
  $('#fpsGame').addEventListener('change', () => renderGamePreview($('#fpsGamePreview'), gameById($('#fpsGame').value)));

  function getAverageFPS(build, gameId) {
    const result = getBuildFPS(build, gameId);
    return result && Array.isArray(result.average) && result.average.length >= 3 ? result.average : null;
  }
  function fpsTable(headers, rows) {
    return `<div class="fps-table-wrap"><table class="fps-table"><thead><tr>${headers.map(h => `<th>${escapeHTML(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((cell,i) => `<td class="${i===1?'low-val':i===2?'mid-val':i===3?'high-val':''}">${escapeHTML(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function resultUnavailable(gameName) {
    return `<div class="fps-unavailable">Chưa có dữ liệu FPS cho ${escapeHTML(gameName)} ở cấu hình đã chọn. PHUC PC không tự tạo số liệu thay thế.</div>`;
  }
  const levels = ['Thấp (Low)','Trung bình (Medium)','Cao (High)'];
  $('#compareButton').addEventListener('click', () => {
    const build1 = getBuild($('#compareBuild1').value), build2 = getBuild($('#compareBuild2').value), game = gameById($('#compareGame').value);
    const result = $('#compareResult');
    if (!build1 || !build2 || !game) { result.hidden = false; result.innerHTML = '<div class="fps-unavailable">Vui lòng chọn đủ hai cấu hình và một game.</div>'; return; }
    const fps1 = getAverageFPS(build1, game.id), fps2 = getAverageFPS(build2, game.id);
    result.hidden = false;
    if (!fps1 || !fps2) { result.innerHTML = resultUnavailable(game.name); return; }
    result.innerHTML = `<h3 class="result-title">${escapeHTML(game.name.toUpperCase())} / FPS THAM KHẢO</h3>${fpsTable(['THIẾT LẬP',escapeHTML(build1.name),escapeHTML(build2.name)], levels.map((level,i)=>[level,`${fps1[i]} FPS`,`${fps2[i]} FPS`]))}<p class="fps-disclaimer">FPS là số liệu tham khảo được tính từ database gốc của PHUC PC theo thứ tự Low / Medium / High; không phải kết quả benchmark đo trực tiếp.</p>`;
  });
  $('#fpsButton').addEventListener('click', () => {
    const build = getBuild($('#fpsBuild').value), game = gameById($('#fpsGame').value), result = $('#fpsResult');
    if (!build || !game) { result.hidden = false; result.innerHTML = '<div class="fps-unavailable">Vui lòng chọn đủ cấu hình PC và game.</div>'; return; }
    const values = getAverageFPS(build, game.id);
    result.hidden = false;
    if (!values) { result.innerHTML = resultUnavailable(game.name); return; }
    result.innerHTML = `<h3 class="result-title">${escapeHTML(game.name.toUpperCase())} / ${escapeHTML(build.name.toUpperCase())}</h3>${fpsTable(['THIẾT LẬP','FPS'], levels.map((level,i)=>[level,`${values[i]} FPS`]))}<p class="fps-disclaimer">FPS là số liệu ước tính tham khảo từ database gốc của PHUC PC, theo đúng thứ tự Low / Medium / High; hiệu năng thực tế có thể khác.</p>`;
  });

  // Browser back/forward and direct hash links.
  window.addEventListener('hashchange', applyRoute);
  // Initialize the home route on normal HTTP(S) hosting. Keep embedded previews safe.
  if (!location.hash && location.protocol !== 'about:') {
    try { history.replaceState(null, '', `${location.pathname}${location.search}#home`); } catch (_) {}
  }
  populateSelects();
  applyRoute();
})();

