(async () => {
  'use strict';

  const config = window.PHUC_CFG;
  const data = window.PHUC_PC_DATA;
  const PAGE_SIZE = 500;
  const REFRESH_COOLDOWN_MS = 45_000;

  const COMPONENT_ORDER = ['MAIN', 'CPU', 'TẢN', 'RAM', 'VGA', 'SSD', 'HDD', 'NGUỒN', 'CASE'];
  const TYPE_INDEX = new Map(COMPONENT_ORDER.map((type, index) => [type, index]));

  let lastSuccessfulLoadAt = 0;
  let refreshInFlight = null;

  function normalizeComponentType(value) {
    const key = String(value ?? '').trim().toLocaleUpperCase('vi');
    const aliases = {
      MAIN: 'MAIN', MAINBOARD: 'MAIN', MOTHERBOARD: 'MAIN',
      CPU: 'CPU', PROCESSOR: 'CPU',
      TẢN: 'TẢN', TAN: 'TẢN', COOLER: 'TẢN', 'CPU COOLER': 'TẢN',
      RAM: 'RAM', MEMORY: 'RAM',
      VGA: 'VGA', GPU: 'VGA', 'GRAPHICS CARD': 'VGA',
      SSD: 'SSD', HDD: 'HDD',
      NGUỒN: 'NGUỒN', NGUON: 'NGUỒN', PSU: 'NGUỒN', 'POWER SUPPLY': 'NGUỒN',
      CASE: 'CASE', 'COMPUTER CASE': 'CASE'
    };
    return aliases[key] || key || 'Linh kiện';
  }

  function sortComponents(components) {
    return [...(components || [])]
      .map((component, originalIndex) => ({ component, originalIndex }))
      .sort((a, b) => {
        const aHasOrder = a.component.sort_order != null && Number.isFinite(Number(a.component.sort_order));
        const bHasOrder = b.component.sort_order != null && Number.isFinite(Number(b.component.sort_order));
        if (aHasOrder && bHasOrder) {
          const difference = Number(a.component.sort_order) - Number(b.component.sort_order);
          if (difference) return difference;
        } else if (aHasOrder !== bHasOrder) {
          return aHasOrder ? -1 : 1;
        }

        const aType = normalizeComponentType(a.component.component_type);
        const bType = normalizeComponentType(b.component.component_type);
        const typeDifference = (TYPE_INDEX.get(aType) ?? 99) - (TYPE_INDEX.get(bType) ?? 99);
        return typeDifference || a.originalIndex - b.originalIndex;
      })
      .map(item => item.component);
  }

  function isMissingOptionalColumn(message) {
    return /column .* does not exist|could not find .*column|schema cache.*(column|field)|unknown column/i.test(String(message || ''));
  }

  function getProjectionCandidates() {
    const componentFields = 'pc_components(id,component_type,model,quantity,unit_price_vnd,shopee_url,sort_order)';
    const base = ['id', 'category', 'name', 'shopee_url', 'sort_order'];
    return [
      [...base, 'published_at', 'updated_at', 'created_at', componentFields],
      [...base, 'published_at', 'created_at', componentFields],
      [...base, 'updated_at', 'created_at', componentFields],
      [...base, 'created_at', componentFields]
    ].map(fields => fields.join(','));
  }

  async function requestPage(select, offset) {
    const params = new URLSearchParams({
      select,
      published: 'eq.true',
      order: 'created_at.desc.nullslast,id.asc',
      limit: String(PAGE_SIZE),
      offset: String(offset)
    });
    const endpoint = `${String(config.url).replace(/\/$/, '')}/rest/v1/pc_builds?${params.toString()}`;
    const response = await fetch(endpoint, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        apikey: config.key,
        Accept: 'application/json',
        Prefer: 'count=exact'
      }
    });

    if (!response.ok) {
      let detail = '';
      try {
        const body = await response.json();
        detail = body?.message || body?.details || JSON.stringify(body);
      } catch (_) {
        try { detail = await response.text(); } catch (_) {}
      }
      const error = new Error(`Supabase REST ${response.status}${detail ? `: ${detail}` : ''}`);
      error.status = response.status;
      error.isMissingColumn = isMissingOptionalColumn(detail);
      throw error;
    }

    const rows = await response.json();
    const contentRange = response.headers.get('Content-Range') || '';
    const totalMatch = contentRange.match(/\/(\d+)$/);
    return {
      rows: Array.isArray(rows) ? rows : [],
      total: totalMatch ? Number(totalMatch[1]) : null
    };
  }

  async function fetchAllPublishedRows() {
    const candidates = getProjectionCandidates();
    let selectedProjection = null;
    let firstPage = null;

    // The project has created_at already. published_at and updated_at are optional:
    // try them when available, then safely fall back without assuming the schema.
    for (const projection of candidates) {
      try {
        firstPage = await requestPage(projection, 0);
        selectedProjection = projection;
        break;
      } catch (error) {
        if (!error.isMissingColumn) throw error;
      }
    }

    if (!selectedProjection || !firstPage) {
      throw new Error('Không thể xác định các cột thời gian của pc_builds.');
    }

    const allRows = [...firstPage.rows];
    let offset = firstPage.rows.length;
    let expectedTotal = firstPage.total;
    let lastPageLength = firstPage.rows.length;

    // Use the exact count when Supabase provides it. This also handles projects
    // whose configured API max-rows is lower than PAGE_SIZE.
    while (expectedTotal != null ? offset < expectedTotal : lastPageLength > 0) {
      const nextPage = await requestPage(selectedProjection, offset);
      lastPageLength = nextPage.rows.length;
      if (lastPageLength === 0) break;
      allRows.push(...nextPage.rows);
      offset += lastPageLength;
      if (nextPage.total != null) expectedTotal = nextPage.total;
    }

    // Defensive de-duplication: a configuration must render only once even if the
    // underlying API returns overlapping ranges after concurrent inserts.
    const unique = new Map();
    for (const row of allRows) unique.set(String(row.id), row);

    if (expectedTotal != null && unique.size < expectedTotal) {
      throw new Error(`Dữ liệu cấu hình chưa tải đủ (${unique.size}/${expectedTotal} cấu hình duy nhất). Không hiển thị danh sách thiếu dữ liệu.`);
    }
    return [...unique.values()];
  }

  function calculateCompletePrice(sourceParts) {
    if (!Array.isArray(sourceParts) || sourceParts.length === 0) return null;

    let total = 0;
    for (const part of sourceParts) {
      if (part.unit_price_vnd == null || String(part.unit_price_vnd).trim() === '') return null;
      const unitPrice = Number(part.unit_price_vnd);
      const quantity = part.quantity == null || part.quantity === '' ? 1 : Number(part.quantity);

      if (!Number.isSafeInteger(unitPrice) || unitPrice < 0) return null;
      if (!Number.isSafeInteger(quantity) || quantity < 1) return null;

      const subtotal = unitPrice * quantity;
      if (!Number.isSafeInteger(subtotal)) return null;
      total += subtotal;
      if (!Number.isSafeInteger(total)) return null;
    }
    return total;
  }

  function mapBuild(build) {
    const sourceParts = sortComponents(build.pc_components);
    const parts = sourceParts.map(part => ({
      id: part.id,
      type: normalizeComponentType(part.component_type),
      fullName: part.model || '',
      displayName: data.getDisplayPartName(part.model || ''),
      quantity: part.quantity == null || part.quantity === '' ? 1 : Number(part.quantity),
      price: part.unit_price_vnd == null || part.unit_price_vnd === '' ? null : Number(part.unit_price_vnd),
      shopeeUrl: part.shopee_url || '',
      sort_order: part.sort_order == null ? null : Number(part.sort_order)
    }));

    return {
      id: build.id,
      category: build.category,
      name: build.name,
      parts,
      shopeeUrl: build.shopee_url || '',
      // No manually entered build price is used. The full component set is the source of truth.
      salePrice: null,
      totalPrice: calculateCompletePrice(sourceParts),
      publishedAt: build.published_at || build.updated_at || build.created_at || null,
      updatedAt: build.updated_at || null,
      createdAt: build.created_at || null,
      sort_order: build.sort_order == null ? null : Number(build.sort_order)
    };
  }

  async function loadPublishedBuilds({ force = false } = {}) {
    if (!config?.url || !config?.key || !data?.PC_BUILDS) return false;
    const now = Date.now();
    if (!force && now - lastSuccessfulLoadAt < REFRESH_COOLDOWN_MS) return false;
    if (refreshInFlight) return refreshInFlight;

    refreshInFlight = (async () => {
      const rows = await fetchAllPublishedRows();
      const builds = rows.map(mapBuild);
      data.PC_BUILDS.splice(0, data.PC_BUILDS.length, ...builds);
      lastSuccessfulLoadAt = Date.now();
      window.dispatchEvent(new CustomEvent('phuc:builds-updated', {
        detail: { count: builds.length, loadedAt: lastSuccessfulLoadAt }
      }));
      return true;
    })();

    try {
      return await refreshInFlight;
    } finally {
      refreshInFlight = null;
    }
  }

  if (config?.url && config?.key && data?.PC_BUILDS) {
    try {
      // Load every published row before app.js initializes. shop_name, brand and
      // specifications are deliberately excluded from the anonymous public query.
      await loadPublishedBuilds({ force: true });
    } catch (error) {
      console.error('Không tải được đầy đủ cấu hình Supabase; dùng data.js dự phòng.', error);
    }
  }

  // Expose one throttled refresh entry point for page return/focus events and internal navigation.
  window.PHUC_PC_REFRESH_BUILDS = () => loadPublishedBuilds();

  let lastVisibilityRefreshAt = 0;
  const refreshWhenStale = () => {
    if (document.visibilityState === 'hidden') return;
    if (Date.now() - lastVisibilityRefreshAt < REFRESH_COOLDOWN_MS) return;
    lastVisibilityRefreshAt = Date.now();
    loadPublishedBuilds().catch(error => console.warn('Không thể làm mới danh sách cấu hình:', error));
  };

  window.addEventListener('pageshow', event => {
    if (event.persisted) refreshWhenStale();
  });
  window.addEventListener('focus', refreshWhenStale);
  document.addEventListener('visibilitychange', refreshWhenStale);

  const script = document.createElement('script');
  script.src = 'js/app.js';
  script.onerror = () => console.error('Không thể tải js/app.js');
  document.body.append(script);
})();
