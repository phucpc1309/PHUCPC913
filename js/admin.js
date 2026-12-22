'use strict';

(() => {
  const $ = selector => document.querySelector(selector);
  const say = message => { $('#msg').textContent = message; };
  const cfg = window.PHUC_CFG;
  if (!cfg?.url || !cfg?.key) {
    say('Thiếu URL hoặc publishable key. Hãy kiểm tra file js/config.js.');
    return;
  }
  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    say('Không tải được thư viện Supabase. Kiểm tra kết nối Internet/CDN rồi tải lại trang.');
    return;
  }
  const db = window.supabase.createClient(cfg.url, cfg.key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
  });

  const COMPONENT_TYPES = [
    { value: 'MAIN', label: 'MAIN' },
    { value: 'CPU', label: 'CPU' },
    { value: 'TẢN', label: 'TẢN' },
    { value: 'RAM', label: 'RAM' },
    { value: 'VGA', label: 'VGA' },
    { value: 'SSD', label: 'SSD' },
    { value: 'HDD', label: 'HDD' },
    { value: 'NGUỒN', label: 'NGUỒN' },
    { value: 'CASE', label: 'CASE' }
  ];
  const TYPE_ORDER = new Map(COMPONENT_TYPES.map((item, index) => [item.value, index]));
  const MAX_PRICE_VND = 999_999_999_999;

  let builds = [];
  let id = null;

  function normalizeType(value) {
    const key = String(value ?? '').trim().toLocaleUpperCase('vi');
    const aliases = {
      MAIN: 'MAIN', MAINBOARD: 'MAIN', MOTHERBOARD: 'MAIN',
      CPU: 'CPU', PROCESSOR: 'CPU',
      'TẢN': 'TẢN', TAN: 'TẢN', COOLER: 'TẢN', 'CPU COOLER': 'TẢN',
      RAM: 'RAM', MEMORY: 'RAM',
      VGA: 'VGA', GPU: 'VGA', 'GRAPHICS CARD': 'VGA',
      SSD: 'SSD', HDD: 'HDD',
      'NGUỒN': 'NGUỒN', NGUON: 'NGUỒN', PSU: 'NGUỒN', 'POWER SUPPLY': 'NGUỒN',
      CASE: 'CASE', 'COMPUTER CASE': 'CASE'
    };
    return aliases[key] || 'MAIN';
  }

  function formatVnd(value) {
    return value == null ? '' : Number(value).toLocaleString('vi-VN');
  }

  // Accepts Vietnamese shorthand without changing the text while the user is typing.
  function parseVnd(raw) {
    const text = String(raw ?? '').trim().toLocaleLowerCase('vi').replace(/\s+/g, '');
    if (!text) return { valid: true, empty: true, value: null };
    if (text.startsWith('-') || /[^0-9km.,]/.test(text)) return { valid: false, empty: false, value: null };

    let value;
    let match = text.match(/^(\d+)m(\d{0,3})$/);
    if (match) {
      const millions = Number(match[1]);
      const thousandSuffix = match[2] ? Number(match[2].padEnd(3, '0')) : 0;
      value = millions * 1_000_000 + thousandSuffix * 1_000;
    } else if ((match = text.match(/^(\d+)k$/))) {
      value = Number(match[1]) * 1_000;
    } else if (/^\d+$/.test(text)) {
      value = Number(text);
    } else if (/^\d{1,3}(?:[.,]\d{3})+$/.test(text)) {
      value = Number(text.replace(/[.,]/g, ''));
    } else {
      return { valid: false, empty: false, value: null };
    }

    if (!Number.isSafeInteger(value) || value < 0 || value > MAX_PRICE_VND) {
      return { valid: false, empty: false, value: null };
    }
    return { valid: true, empty: false, value };
  }

  function makeField(labelText, control, className = '') {
    const label = document.createElement('label');
    if (className) label.className = className;
    const caption = document.createElement('span');
    caption.textContent = labelText;
    label.append(caption, control);
    return label;
  }

  function makeInput(name, value, placeholder = '') {
    const input = document.createElement('input');
    input.name = name;
    input.value = value ?? '';
    input.placeholder = placeholder;
    input.autocomplete = 'off';
    return input;
  }

  function makeButton(text, action, title, className = '') {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.dataset.action = action;
    button.title = title;
    button.setAttribute('aria-label', title);
    if (className) button.className = className;
    return button;
  }

  function row(component = {}) {
    const card = document.createElement('fieldset');
    card.className = 'component-card';
    card.dataset.id = component.id || '';
    // Preserve legacy DB values invisibly; the form no longer asks for these fields.
    card.dataset.legacyBrand = component.brand || '';
    card.dataset.legacySpecifications = component.specifications || '';

    const head = document.createElement('div');
    head.className = 'component-head';
    const heading = document.createElement('div');
    heading.className = 'component-heading';
    const index = document.createElement('strong');
    index.className = 'component-index';
    const typeLabel = document.createElement('span');
    typeLabel.className = 'component-type-label';
    heading.append(index, typeLabel);

    const controls = document.createElement('div');
    controls.className = 'component-controls';
    controls.append(
      makeButton('↑', 'up', 'Di chuyển lên'),
      makeButton('↓', 'down', 'Di chuyển xuống'),
      makeButton('Đầu', 'top', 'Di chuyển lên đầu'),
      makeButton('Cuối', 'bottom', 'Di chuyển xuống cuối')
    );
    head.append(heading, controls);
    card.append(head);

    const identification = document.createElement('div');
    identification.className = 'component-input-row';

    const type = document.createElement('select');
    type.name = 'component_type';
    for (const item of COMPONENT_TYPES) {
      const option = new Option(item.label, item.value);
      type.add(option);
    }
    type.value = normalizeType(component.component_type);

    const model = makeInput('model', component.model, 'Nhập tên linh kiện hoặc mã model...');
    model.required = false;

    const shop = makeInput('shop_name', component.shop_name, 'Nhập tên shop...');
    shop.setAttribute('list', 'shopSuggestions');

    identification.append(
      makeField('LOẠI LINH KIỆN', type),
      makeField('TÊN / MODEL', model),
      makeField('SHOP (CHỈ ADMIN)', shop, 'private-field')
    );

    const purchase = document.createElement('div');
    purchase.className = 'component-input-row component-purchase-row';

    const quantity = makeInput('quantity', component.quantity ?? 1, 'Số lượng');
    quantity.type = 'number';
    quantity.min = '1';
    quantity.step = '1';
    quantity.inputMode = 'numeric';

    const price = makeInput('unit_price_vnd', formatVnd(component.unit_price_vnd), 'Ví dụ: 55k hoặc 1m245');
    price.className = 'money';
    price.inputMode = 'decimal';
    price.setAttribute('aria-describedby', 'priceHelp');

    const url = makeInput('shopee_url', component.shopee_url, 'Dán link sản phẩm Shopee...');
    url.type = 'url';
    url.inputMode = 'url';
    url.placeholder = 'Dán link sản phẩm Shopee...';

    purchase.append(
      makeField('SỐ LƯỢNG', quantity),
      makeField('ĐƠN GIÁ (₫)', price),
      makeField('LINK SHOPEE', url)
    );

    const footer = document.createElement('div');
    footer.className = 'component-footer';
    const subtotal = document.createElement('output');
    subtotal.className = 'component-subtotal';
    subtotal.setAttribute('aria-live', 'polite');
    const linkActions = document.createElement('div');
    linkActions.className = 'component-footer-actions';
    const openLink = makeButton('Mở link ↗', 'open-link', 'Mở link Shopee để kiểm tra');
    openLink.className = 'subtle-button';
    const remove = makeButton('Xóa linh kiện', 'remove', 'Xóa linh kiện này', 'remove-button');
    linkActions.append(openLink, remove);
    footer.append(subtotal, linkActions);

    card.append(identification, purchase, footer);
    $('#parts').append(card);
    updateOrderUI();
    return card;
  }

  function cards() {
    return [...$('#parts').querySelectorAll(':scope > .component-card')];
  }

  function updateOrderUI() {
    const items = cards();
    items.forEach((card, position) => {
      card.querySelector('.component-index').textContent = `LINH KIỆN ${String(position + 1).padStart(2, '0')}`;
      card.querySelector('.component-type-label').textContent = card.querySelector('[name="component_type"]').value;
      const buttons = Object.fromEntries([...card.querySelectorAll('[data-action]')].map(button => [button.dataset.action, button]));
      buttons.up.disabled = position === 0;
      buttons.top.disabled = position === 0;
      buttons.down.disabled = position === items.length - 1;
      buttons.bottom.disabled = position === items.length - 1;
    });
  }

  function moveCard(card, action) {
    const items = cards();
    const position = items.indexOf(card);
    if (position < 0) return;
    if (action === 'up' && position > 0) $('#parts').insertBefore(card, items[position - 1]);
    if (action === 'down' && position < items.length - 1) $('#parts').insertBefore(items[position + 1], card);
    if (action === 'top' && position > 0) $('#parts').insertBefore(card, items[0]);
    if (action === 'bottom' && position < items.length - 1) $('#parts').append(card);
    updateOrderUI();
    total();
  }

  function read() {
    return cards().map((card, sortOrder) => {
      const get = name => card.querySelector(`[name="${name}"]`);
      const priceResult = parseVnd(get('unit_price_vnd').value);
      const quantityRaw = get('quantity').value.trim();
      return {
        id: card.dataset.id || null,
        component_type: get('component_type').value,
        model: get('model').value.trim() || null,
        shop_name: get('shop_name').value.trim() || null,
        brand: card.dataset.legacyBrand || null,
        specifications: card.dataset.legacySpecifications || null,
        quantity: quantityRaw === '' ? 1 : Number(quantityRaw),
        unit_price_vnd: priceResult.value,
        priceResult,
        shopee_url: get('shopee_url').value.trim() || null,
        sort_order: sortOrder,
        el: card
      };
    });
  }

  function total() {
    let sum = 0;
    let missing = 0;
    let invalid = 0;
    for (const part of read()) {
      const result = part.priceResult;
      const output = part.el.querySelector('.component-subtotal');
      const typeName = part.component_type;
      part.el.querySelector('.component-type-label').textContent = typeName;
      if (!Number.isInteger(part.quantity) || part.quantity < 1) {
        invalid++;
        output.textContent = 'Số lượng phải từ 1 trở lên';
        output.classList.add('invalid');
        continue;
      }
      if (!result.valid) {
        invalid++;
        output.textContent = 'Đơn giá không hợp lệ';
        output.classList.add('invalid');
        continue;
      }
      output.classList.remove('invalid');
      if (!part.model) {
        output.textContent = 'Nhập tên linh kiện để tính tổng';
        continue;
      }
      if (result.empty) {
        missing++;
        output.textContent = 'Thành tiền: chưa có giá';
        continue;
      }
      const subtotal = result.value * part.quantity;
      if (!Number.isSafeInteger(subtotal) || subtotal > MAX_PRICE_VND * 100) {
        invalid++;
        output.textContent = 'Thành tiền vượt giới hạn';
        output.classList.add('invalid');
        continue;
      }
      sum += subtotal;
      output.textContent = `Thành tiền: ${formatVnd(subtotal)} ₫`;
    }
    const summary = `Tổng giá PC tự động: ${formatVnd(sum)} ₫`;
    const completeness = missing ? ` · Chưa đầy đủ: thiếu giá ${missing} linh kiện` : ' · Đã có đủ giá';
    const validation = invalid ? ` · Có ${invalid} ô giá cần kiểm tra` : '';
    $('#sum').textContent = summary + completeness + validation;
    $('#sum').classList.toggle('has-warning', missing > 0 || invalid > 0);
  }

  function fallbackSort(parts) {
    return [...parts].map((part, index) => ({ part, index })).sort((a, b) => {
      const aOrder = Number(a.part.sort_order);
      const bOrder = Number(b.part.sort_order);
      const aHasOrder = a.part.sort_order != null && Number.isFinite(aOrder);
      const bHasOrder = b.part.sort_order != null && Number.isFinite(bOrder);
      if (aHasOrder && bHasOrder && aOrder !== bOrder) return aOrder - bOrder;
      if (aHasOrder !== bHasOrder) return aHasOrder ? -1 : 1;
      const typeDiff = (TYPE_ORDER.get(normalizeType(a.part.component_type)) ?? 99)
        - (TYPE_ORDER.get(normalizeType(b.part.component_type)) ?? 99);
      return typeDiff || a.index - b.index;
    }).map(item => item.part);
  }

  function open(build) {
    id = build?.id || `pc-${Date.now()}`;
    $('#name').value = build?.name || '';
    $('#cat').value = build?.category || 'chinh-dao';
    $('#url').value = build?.shopee_url || '';
    $('#pub').checked = !!build?.published;
    $('#parts').replaceChildren();

    if (build) {
      fallbackSort(build.pc_components || []).forEach(component => row(component));
    } else {
      COMPONENT_TYPES.forEach(item => row({ component_type: item.value, quantity: 1 }));
    }
    updateOrderUI();
    total();
    say('');
  }

  async function load() {
    say('Đang tải cấu hình...');
    const { data, error } = await db
      .from('pc_builds')
      .select('*,pc_components(*)')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (error) return say('Không tải được cấu hình: ' + error.message);

    builds = data || [];
    $('#login').hidden = true;
    $('#app').hidden = false;
    const options = builds.map(build => {
      const cpu = (build.pc_components || []).find(part => normalizeType(part.component_type) === 'CPU');
      return new Option(`${build.name} (${cpu?.model || build.id})`, build.id);
    });
    $('#list').replaceChildren(new Option('+ Cấu hình mới', ''), ...options);
    refreshShopSuggestions();
    const current = builds.find(build => String(build.id) === String(id));
    $('#list').value = current?.id || '';
    open(current);
  }

  function validateShopeeUrl(value) {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && /(^|\.)shopee\.(vn|com|ph|sg|my|th|id|tw|br|cl|co\.id)$|(^|\.)shope\.ee$/.test(url.hostname.toLowerCase());
    } catch (_) {
      return false;
    }
  }

  async function persistPrivateFields(orderedParts) {
    async function fetchSavedComponents() {
      const { data, error } = await db
        .from('pc_builds')
        .select('id,pc_components(id,shop_name,sort_order)')
        .eq('id', id)
        .single();
      if (error) throw new Error('Cấu hình đã lưu nhưng không đọc lại được linh kiện: ' + error.message);
      return [...(data.pc_components || [])].sort((a, b) => {
        const aOrder = a.sort_order == null ? Number.MAX_SAFE_INTEGER : Number(a.sort_order);
        const bOrder = b.sort_order == null ? Number.MAX_SAFE_INTEGER : Number(b.sort_order);
        return aOrder - bOrder;
      });
    }

    let saved = await fetchSavedComponents();
    if (saved.length !== orderedParts.length) {
      throw new Error('Cấu hình đã lưu nhưng số dòng linh kiện đọc lại không khớp; SHOP/thứ tự chưa được xác nhận.');
    }

    const alreadyPersisted = saved.every((component, index) =>
      (component.shop_name || null) === (orderedParts[index].shop_name || null)
      && Number(component.sort_order) === index
    );
    if (alreadyPersisted) return;

    // Fallback for an older save_build RPC that ignores the newly added JSON keys.
    for (let index = 0; index < saved.length; index++) {
      const component = saved[index];
      if (!component.id) throw new Error('Không tìm thấy ID linh kiện để lưu SHOP/thứ tự.');
      const { error: updateError } = await db
        .from('pc_components')
        .update({ shop_name: orderedParts[index].shop_name, sort_order: index })
        .eq('id', component.id);
      if (updateError) {
        // Some projects intentionally permit writes only through save_build.
        // Verify once more before reporting an error; the RPC may already have saved it.
        saved = await fetchSavedComponents();
        const verified = saved.length === orderedParts.length && saved.every((item, rowIndex) =>
          (item.shop_name || null) === (orderedParts[rowIndex].shop_name || null)
          && Number(item.sort_order) === rowIndex
        );
        if (verified) return;
        throw new Error('SHOP/thứ tự chưa được lưu. Kiểm tra quyền UPDATE theo RLS hoặc bổ sung hai cột này vào RPC save_build: ' + updateError.message);
      }
    }

    saved = await fetchSavedComponents();
    const verified = saved.length === orderedParts.length && saved.every((item, index) =>
      (item.shop_name || null) === (orderedParts[index].shop_name || null)
      && Number(item.sort_order) === index
    );
    if (!verified) throw new Error('Đã gửi cập nhật nhưng chưa xác minh được SHOP/thứ tự trong Supabase.');
  }

  // Keep the shorthand visible while typing; format only after the field loses focus.
  document.addEventListener('input', event => {
    if (event.target.matches('.money')) {
      const parsed = parseVnd(event.target.value);
      event.target.setAttribute('aria-invalid', String(!parsed.valid));
    }
    if (event.target.closest('#parts')) total();
    if (event.target.matches('[name="component_type"]')) updateOrderUI();
  });

  document.addEventListener('change', event => {
    if (event.target.matches('[name="component_type"]')) updateOrderUI();
    if (event.target.closest('#parts')) total();
  });

  document.addEventListener('focusout', event => {
    if (!event.target.matches('.money')) return;
    const parsed = parseVnd(event.target.value);
    if (parsed.valid && !parsed.empty) event.target.value = formatVnd(parsed.value);
    event.target.setAttribute('aria-invalid', String(!parsed.valid));
    total();
  });

  $('#parts').addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const card = button.closest('.component-card');
    if (!card) return;
    const action = button.dataset.action;
    if (['up', 'down', 'top', 'bottom'].includes(action)) moveCard(card, action);
    else if (action === 'remove') {
      card.remove();
      updateOrderUI();
      total();
    } else if (action === 'open-link') {
      const link = card.querySelector('[name="shopee_url"]').value.trim();
      if (!validateShopeeUrl(link)) return say('Link Shopee không hợp lệ. Hãy kiểm tra lại đường dẫn.');
      if (link) window.open(link, '_blank', 'noopener,noreferrer');
      else say('Dòng này chưa có link Shopee.');
    }
  });

  $('#list').addEventListener('change', event => {
    if (!event.target.value) open(null);
    else open(builds.find(build => String(build.id) === String(event.target.value)));
  });

  $('#add').addEventListener('click', () => {
    row({ component_type: 'MAIN', quantity: 1 });
    total();
  });

  $('#login').addEventListener('submit', async event => {
    event.preventDefault();
    const email = $('#email').value.trim();
    const password = $('#pass').value; // Do not trim passwords: leading/trailing spaces may be intentional.
    const button = $('#in');

    if (!email || !password) {
      say('Bạn hãy nhập đầy đủ email và mật khẩu tài khoản Admin.');
      (!email ? $('#email') : $('#pass')).focus();
      return;
    }

    button.disabled = true;
    button.textContent = 'Đang đăng nhập...';
    say('Đang xác thực tài khoản...');
    try {
      const { error } = await db.auth.signInWithPassword({ email, password });
      if (error) {
        const message = String(error.message || 'Lỗi xác thực không xác định.');
        if (/invalid login credentials/i.test(message)) {
          say('Email hoặc mật khẩu không đúng. Hãy kiểm tra tài khoản trong Supabase → Authentication → Users; đây phải là tài khoản Auth, không phải tài khoản đăng nhập Supabase Dashboard.');
        } else if (/email not confirmed/i.test(message)) {
          say('Email tài khoản chưa được xác nhận. Hãy xác nhận email hoặc kiểm tra cấu hình xác nhận email trong Supabase Auth.');
        } else if (/too many requests|rate limit/i.test(message)) {
          say('Bạn đã thử đăng nhập quá nhiều lần. Hãy đợi một lúc rồi thử lại.');
        } else {
          say('Supabase từ chối đăng nhập: ' + message);
        }
        return;
      }
      await load();
    } catch (error) {
      say('Không kết nối được Supabase: ' + (error?.message || String(error)) + '. Hãy kiểm tra mạng và URL/key trong js/config.js.');
    } finally {
      button.disabled = false;
      button.textContent = 'Đăng nhập';
    }
  });

  $('#out').addEventListener('click', async () => {
    await db.auth.signOut();
    location.reload();
  });

  $('#save').addEventListener('click', async () => {
    const all = read();
    const name = $('#name').value.trim();
    if (!name) return say('Hãy nhập tên cấu hình.');

    for (let index = 0; index < all.length; index++) {
      const part = all[index];
      if (!part.model && (part.shop_name || part.unit_price_vnd != null || part.shopee_url)) {
        return say(`Linh kiện ${index + 1}: hãy nhập tên/model trước khi điền SHOP, giá hoặc link.`);
      }
      if (!Number.isInteger(part.quantity) || part.quantity < 1) {
        return say(`Linh kiện ${index + 1}: số lượng phải là số nguyên từ 1 trở lên.`);
      }
      if (!part.priceResult.valid) {
        return say(`Linh kiện ${index + 1}: giá không hợp lệ. Ví dụ hợp lệ: 55k, 1m245, 1.245.000.`);
      }
      if (!validateShopeeUrl(part.shopee_url)) {
        return say(`Linh kiện ${index + 1}: link Shopee không hợp lệ.`);
      }
    }

    const parts = all.filter(part => part.model).map(({ el, priceResult, ...part }) => ({
      ...part,
      component_type: part.component_type,
      unit_price_vnd: part.unit_price_vnd,
      quantity: part.quantity || 1
    }));

    $('#save').disabled = true;
    say('Đang lưu cấu hình...');
    try {
      const { error } = await db.rpc('save_build', {
        b: {
          id,
          category: $('#cat').value,
          name,
          shopee_url: $('#url').value.trim() || null,
          published: $('#pub').checked
        },
        parts
      });
      if (error) throw new Error(error.message);

      await persistPrivateFields(parts);
      await load();
      say('Đã lưu cấu hình, thứ tự linh kiện và SHOP.');
    } catch (error) {
      say('Lỗi khi lưu: ' + (error?.message || String(error)));
    } finally {
      $('#save').disabled = false;
    }
  });

  // The component names are admin-only suggestions and never enter public data.
  function refreshShopSuggestions() {
    const values = new Set();
    for (const build of builds) {
      for (const component of build.pc_components || []) {
        if (component.shop_name) values.add(String(component.shop_name).trim());
      }
    }
    const list = document.createElement('datalist');
    list.id = 'shopSuggestions';
    [...values].sort((a, b) => a.localeCompare(b, 'vi')).forEach(value => list.append(new Option(value, value)));
    $('#shopSuggestions')?.remove();
    document.body.append(list);
  }

  // Restore the existing authenticated Admin session without changing login behavior.
  db.auth.getSession()
    .then(({ data, error }) => {
      if (error) say('Không kiểm tra được phiên đăng nhập: ' + error.message);
      else if (data.session) load();
    })
    .catch(error => say('Không khôi phục được phiên đăng nhập: ' + (error?.message || String(error))));
})();
