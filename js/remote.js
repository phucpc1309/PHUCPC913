(async () => {
  const c = window.PHUC_CFG, D = window.PHUC_PC_DATA;
  if (c.url && c.key) try {
    const r = await fetch(c.url + '/rest/v1/pc_builds?select=*,pc_components(*)&published=eq.true&order=sort_order,created_at', { headers: { apikey: c.key } });
    if (!r.ok) throw new Error(r.status);
    const list = (await r.json()).map(b => {
      const parts = b.pc_components.sort((x, y) => x.sort_order - y.sort_order).map(p => ({
        id: p.id, type: p.component_type, fullName: p.model, quantity: p.quantity, specs: p.specifications,
        displayName: [p.brand, D.getDisplayPartName(p.model)].filter(Boolean).join(' '),
        price: Number(p.unit_price_vnd || 0), shopeeUrl: p.shopee_url }));
      const complete = parts.length && parts.every(p => p.price);
      const sum = complete ? parts.reduce((s, p) => s + p.price * p.quantity, 0) : 0;
      return { id: b.id, category: b.category, name: b.name, parts, shopeeUrl: b.shopee_url,
        salePrice: b.price_vnd == null ? null : Number(b.price_vnd),
        totalPrice: b.price_vnd == null ? sum : Number(b.price_vnd) };
    });
    D.PC_BUILDS.splice(0, D.PC_BUILDS.length, ...list);
  } catch (e) { console.error('Không tải được Supabase, dùng data.js', e); }
  const s = document.createElement('script'); s.src = 'js/app.js'; document.body.append(s);
})();
