const $ = s => document.querySelector(s), say = t => $('#msg').textContent = t;
if (!PHUC_CFG.url) say('Chưa điền url và key trong js/config.js');
const db = supabase.createClient(PHUC_CFG.url, PHUC_CFG.key);
let builds = [], id;
const num = v => { const d = String(v ?? '').replace(/\D/g, '').slice(0, 15); return d ? Number(d) : null; };
const fmt = v => v == null ? '' : Number(v).toLocaleString('vi-VN');
const FIELDS = [['component_type','Loại'],['brand','Hãng'],['model','Tên / Model'],['specifications','Thông số'],['quantity','Số lượng'],['unit_price_vnd','Đơn giá (₫)'],['shopee_url','Link Shopee']];
function row(p = {}) {
  const f = document.createElement('fieldset'); f.dataset.id = p.id || '';
  for (const [k, t] of FIELDS) {
    const l = document.createElement('label'), i = document.createElement('input');
    i.name = k; i.value = k === 'unit_price_vnd' ? fmt(p[k]) : p[k] ?? (k === 'quantity' ? 1 : '');
    if (k === 'quantity') { i.type = 'number'; i.min = 1; }
    if (k === 'unit_price_vnd') { i.className = 'money'; i.inputMode = 'numeric'; }
    l.append(t, i); f.append(l);
  }
  const s = document.createElement('output'), x = document.createElement('button');
  x.textContent = 'Xóa dòng'; x.onclick = () => { f.remove(); total(); };
  f.append(s, x); $('#parts').append(f);
}
const read = () => [...document.querySelectorAll('#parts fieldset')].map(f => {
  const p = { id: f.dataset.id || null };
  for (const [k] of FIELDS) p[k] = f.querySelector(`[name=${k}]`).value.trim() || null;
  p.quantity = Number(p.quantity || 1); p.unit_price_vnd = num(p.unit_price_vnd);
  p.el = f; return p;
});
function total() {
  let sum = 0, missing = 0;
  for (const p of read()) {
    const v = p.unit_price_vnd == null ? null : p.unit_price_vnd * p.quantity;
    p.el.querySelector('output').textContent = 'Thành tiền: ' + (v == null ? 'chưa có giá' : fmt(v) + ' ₫');
    if (!p.model) continue;
    if (v == null) missing++; else sum += v;
  }
  $('#sum').textContent = `Tổng linh kiện ước tính: ${fmt(sum)} ₫` + (missing ? ` (chưa đầy đủ, thiếu giá ${missing} linh kiện)` : '');
}
function open(b) {
  id = b?.id || 'pc-' + Date.now();
  $('#name').value = b?.name || ''; $('#cat').value = b?.category || 'chinh-dao';
  $('#url').value = b?.shopee_url || ''; $('#pub').checked = !!b?.published; $('#sale').value = fmt(b?.price_vnd);
  $('#parts').textContent = '';
  if (b) b.pc_components.sort((x, y) => x.sort_order - y.sort_order).forEach(row);
  else ['CPU','Mainboard','RAM','VGA','SSD','Nguồn','Case','Tản'].forEach(t => row({ component_type: t }));
  total();
}
async function load() {
  const { data, error } = await db.from('pc_builds').select('*,pc_components(*)').order('sort_order').order('created_at');
  if (error) return say(error.message);
  builds = data; $('#login').hidden = true; $('#app').hidden = false;
  $('#list').replaceChildren(new Option('+ Cấu hình mới', ''), ...data.map(b => new Option(`${b.name} (${b.pc_components.find(p => p.component_type === 'CPU')?.model || b.id})`, b.id)));
  const cur = data.find(b => b.id === id); $('#list').value = cur?.id || ''; open(cur);
}
document.addEventListener('input', e => { if (e.target.matches('.money')) e.target.value = fmt(num(e.target.value)); if (e.target.closest('#parts')) total(); });
$('#list').onchange = e => open(builds.find(b => b.id === e.target.value));
$('#add').onclick = () => row();
$('#in').onclick = async () => { const { error } = await db.auth.signInWithPassword({ email: $('#email').value, password: $('#pass').value }); error ? say(error.message) : load(); };
$('#out').onclick = async () => { await db.auth.signOut(); location.reload(); };
$('#save').onclick = async () => {
  const all = read();
  if (!$('#name').value.trim()) return say('Hãy nhập tên cấu hình.');
  if (all.some(p => !p.model && (p.unit_price_vnd != null || p.shopee_url))) return say('Có dòng đã nhập giá hoặc link nhưng thiếu tên.');
  const parts = all.filter(p => p.model).map(({ el, ...p }) => ({ ...p, component_type: p.component_type || 'Khác' }));
  $('#save').disabled = true;
  const { error } = await db.rpc('save_build', { b: { id, category: $('#cat').value, name: $('#name').value.trim(), price_vnd: num($('#sale').value), shopee_url: $('#url').value.trim() || null, published: $('#pub').checked }, parts });
  $('#save').disabled = false;
  if (error) return say('Không lưu được: ' + error.message);
  await load(); say('Đã lưu.');
};
db.auth.getSession().then(({ data }) => data.session && load());
