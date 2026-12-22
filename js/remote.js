(async () => {
  const config = window.PHUC_CFG;
  const data = window.PHUC_PC_DATA;

  const COMPONENT_ORDER = ['MAIN', 'CPU', 'TẢN', 'RAM', 'VGA', 'SSD', 'HDD', 'NGUỒN', 'CASE'];
  const TYPE_INDEX = new Map(COMPONENT_ORDER.map((type, index) => [type, index]));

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
    return [...(components || [])].map((component, originalIndex) => ({ component, originalIndex })).sort((a, b) => {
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
    }).map(item => item.component);
  }

  if (config?.url && config?.key && data?.PC_BUILDS) {
    try {
      // Explicit projection is intentional: shop_name is private and is never requested
      // by the anonymous public website. Do not replace this with pc_components(*).
      const select = [
        'id', 'category', 'name', 'shopee_url', 'sort_order', 'created_at',
        'pc_components(id,component_type,model,quantity,unit_price_vnd,shopee_url,sort_order)'
      ].join(',');
      const endpoint = `${config.url}/rest/v1/pc_builds?select=${encodeURIComponent(select)}&published=eq.true&order=sort_order.asc,created_at.asc`;
      const response = await fetch(endpoint, {
        headers: { apikey: config.key, Accept: 'application/json' }
      });
      if (!response.ok) throw new Error(`Supabase REST ${response.status}`);

      const builds = (await response.json()).map(build => {
        const sourceParts = sortComponents(build.pc_components);
        const parts = sourceParts.map(part => ({
          id: part.id,
          type: normalizeComponentType(part.component_type),
          fullName: part.model || '',
          displayName: data.getDisplayPartName(part.model || ''),
          quantity: Number(part.quantity || 1),
          price: part.unit_price_vnd == null ? 0 : Number(part.unit_price_vnd),
          shopeeUrl: part.shopee_url || '',
          sort_order: part.sort_order == null ? null : Number(part.sort_order)
        }));

        const allComponentsPriced = parts.length > 0 && sourceParts.every(part => part.unit_price_vnd != null);
        const componentTotal = allComponentsPriced
          ? parts.reduce((sum, part) => sum + part.price * part.quantity, 0)
          : null;

        return {
          id: build.id,
          category: build.category,
          name: build.name,
          parts,
          shopeeUrl: build.shopee_url || '',
          salePrice: null,
          totalPrice: componentTotal
        };
      });

      data.PC_BUILDS.splice(0, data.PC_BUILDS.length, ...builds);
    } catch (error) {
      console.error('Không tải được Supabase, dùng data.js', error);
    }
  }

  const script = document.createElement('script');
  script.src = 'js/app.js';
  document.body.append(script);
})();
