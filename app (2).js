/* دفتر العقار — تطبيق وحدات وعملاء لهدير محمود
   يعمل بالكامل في المتصفح: البيانات محفوظة في localStorage على نفس الجهاز. */
'use strict';

const DB_KEY = 'aqar_v1';
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];

const TYPES = [
  { v: 'apartment', l: 'شقة', e: '🏢' },
  { v: 'villa', l: 'فيلا', e: '🏡' },
  { v: 'chalet', l: 'شاليه', e: '🌊' },
  { v: 'land', l: 'أرض', e: '📐' },
  { v: 'commercial', l: 'تجاري', e: '🏬' },
  { v: 'project', l: 'مشروع / كمبوند', e: '🏗️' }
];
const PURPOSES = [{ v: 'sale', l: 'للبيع' }, { v: 'rent', l: 'للإيجار' }];
const FINISHING = ['بدون تشطيب', 'نصف تشطيب', 'تشطيب كامل', 'سوبر لوكس', 'ألترا سوبر لوكس', 'مفروش'];
const AVAIL = [{ v: 'available', l: 'متاحة' }, { v: 'reserved', l: 'محجوزة' }, { v: 'sold', l: 'تم البيع / الإيجار' }];
const STATUSES = [
  { v: 'new', l: 'جديد', c: 'var(--gold)', bg: 'var(--gold-soft)' },
  { v: 'contacted', l: 'تم التواصل', c: '#235b76', bg: 'var(--blue-soft)' },
  { v: 'viewing', l: 'معاينة محددة', c: '#553a75', bg: 'var(--violet-soft)' },
  { v: 'viewed', l: 'تمت المعاينة', c: '#235347', bg: 'var(--green-soft)' },
  { v: 'negotiating', l: 'تفاوض', c: '#8b3d1f', bg: 'var(--accent-soft)' },
  { v: 'won', l: 'تم البيع / الإيجار', c: '#1f6b3a', bg: '#dcf0e2' },
  { v: 'lost', l: 'خسارة', c: '#7a7268', bg: '#eeeae3' }
];
const SOURCES = ['واتساب', 'فيسبوك', 'إنستجرام', 'تيك توك', 'اتصال', 'توصية', 'أخرى'];

const ICON = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.6-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7.2 7.2 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.5c.1-.1.1-.3.2-.4s0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4 5 5 0 0 0 3.1.6 2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.2-.2-.4-.3z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="M8 15h3"/></svg>',
  units: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21V9l9-6 9 6v12"/><path d="M9 21v-6h6v6"/><path d="M3 21h18"/></svg>',
  leads: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 8.5a3 3 0 0 1 0 5.8M19 20a5.5 5.5 0 0 0-3-4.9"/></svg>',
  data: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.01"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5-9 9"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>'
};


const TYPE_ICON = {
  apartment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V7l7-4v18M11 21V3l7 4v14M2 21h20"/><path d="M7 9h.5M7 13h.5M7 17h.5M15 10h.5M15 14h.5M15 18h.5"/></svg>',
  villa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21h20"/><path d="M5 21V11l7-5.5L19 11v10"/><path d="M10 21v-5h4v5"/><path d="M3.5 12.5 5 11M20.5 12.5 19 11"/></svg>',
  chalet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0z"/><path d="M12 13v4.5a2.5 2.5 0 0 0 5 0"/><path d="M2 21c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1"/></svg>',
  land: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
  commercial: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16l1 5H3z"/><path d="M4.5 9v11h15V9"/><path d="M10 20v-5h4v5"/></svg>',
  project: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21h20"/><path d="M6 21V11h7v10"/><path d="M9.5 11V6.5L20 4"/><path d="M17 4v4"/><path d="M14.5 8H20"/></svg>'
};

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = (p) => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const num = (v) => (v === '' || v == null || isNaN(Number(v)) ? null : Number(v));
const money = (n) => (n == null || n === '' ? '—' : Number(n).toLocaleString('en-US'));
const pad2 = (n) => String(n).padStart(2, '0');
const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
const stamp = (d) => isoOf(d) + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
const nowStamp = () => stamp(new Date());
const isoOf = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const dateOf = (iso) => { const p = String(iso || '').split('-').map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1); };
const fmtDate = (iso) => {
  if (!iso) return '—';
  const d = dateOf(iso); if (isNaN(d)) return '—';
  const y = d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : '';
  return d.getDate() + ' ' + MONTHS[d.getMonth()] + y;
};
const fmtDateFull = (iso) => { const d = dateOf(iso); return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); };
const daysFromToday = (iso) => Math.round((dateOf(iso) - dateOf(todayISO())) / 86400000);
const relDays = (iso) => {
  const n = daysFromToday(iso);
  if (isNaN(n)) return '—';
  if (n === 0) return 'اليوم'; if (n === 1) return 'غدًا'; if (n === -1) return 'أمس';
  if (n > 1) return 'بعد ' + n + ' يوم'; return 'متأخر ' + Math.abs(n) + ' يوم';
};
const digits = (p) => String(p || '').replace(/[^\d+]/g, '');
const waNumber = (p) => { let d = digits(p).replace(/^\+/, ''); if (d.startsWith('00')) d = d.slice(2); if (d.startsWith('0')) d = '20' + d.slice(1); return d; };
const waLink = (p, text) => 'https://wa.me/' + waNumber(p) + (text ? '?text=' + encodeURIComponent(text) : '');
const telLink = (p) => 'tel:' + digits(p);
const typeOf = (v) => TYPES.find((t) => t.v === v) || TYPES[0];
const purposeOf = (v) => PURPOSES.find((t) => t.v === v) || PURPOSES[0];
const statusOf = (v) => STATUSES.find((t) => t.v === v) || STATUSES[0];
const availOf = (v) => AVAIL.find((t) => t.v === v) || AVAIL[0];

function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._tm); t._tm = setTimeout(() => t.classList.remove('show'), 2200);
}

function askDialog(title, text, okLabel, danger) {
  return new Promise((resolve) => {
    const back = document.createElement('div');
    back.className = 'dialog-back';
    back.innerHTML = '<div class="dialog"><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' +
      '<div class="row"><button class="btn btn-ghost" data-no>إلغاء</button>' +
      '<button class="btn ' + (danger ? 'btn-danger' : 'btn-primary') + '" data-yes>' + esc(okLabel) + '</button></div></div>';
    const done = (v) => { back.remove(); resolve(v); };
    back.addEventListener('click', (e) => {
      if (e.target === back || e.target.closest('[data-no]')) done(false);
      if (e.target.closest('[data-yes]')) done(true);
    });
    document.body.appendChild(back);
  });
}

async function copyText(text, okMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
    else {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    toast(okMsg || 'تم النسخ');
  } catch (e) { toast('مش قادر أنسخ، جرّب تختار النص بإيدك'); }
}

async function compressImage(file, max = 1100, q = 0.66) {
  const dataUrl = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = dataUrl; });
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale)), h = Math.max(1, Math.round(img.height * scale));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  c.getContext('2d').drawImage(img, 0, 0, w, h);
  return c.toDataURL('image/jpeg', q);
}

/* ---------------- data ---------------- */
let state = null;
let ui = { q: '', sort: 'new', showFilters: false, leadFilter: '', formPhotos: null };

function seedData() {
  const now = Date.now();
  const iso = (n) => stamp(new Date(now + n * 86400000));
  const day = (n) => isoOf(new Date(now + n * 86400000));
  const U = (o) => Object.assign({
    type: 'apartment', purpose: 'sale', area: '', city: 'الإسكندرية', size: null, floor: '', rooms: null,
    baths: null, reception: '', finishing: '', price: null, garage: false, downPayment: null, years: null,
    delivery: '', available: 'available', contactName: 'هدير محمود', contactPhone: '01222662899',
    notes: '', photos: [], createdAt: iso(-20), updatedAt: iso(-20)
  }, o);
  const units = [
    U({ id: 'u_laurent', area: 'لوران', size: 185, floor: '10', rooms: 3, baths: 2, reception: '3', finishing: 'سوبر لوكس', price: 6000000, garage: true,
      notes: 'على خط الترام، برج 15 دور بـ2 أسانسير، الريسبشن على منور. نفس النموذج اللي تحت اتباع أرخص. السعر قابل للتفاوض.' }),
    U({ id: 'u_sabapasha', area: 'سابا باشا', size: 180, floor: '4', rooms: 3, baths: 2, reception: '4', finishing: 'سوبر لوكس', price: 7500000, garage: true,
      notes: 'بين شارع أبو قير والترام، مدخلين واحد بحديقة خاصة، مفروشة بالكامل، ترخيص كامل وعدادات، تسليم فوري.' }),
    U({ id: 'u_smouha', area: 'سموحة', size: 145, floor: '6', rooms: 3, baths: 2, reception: '3', finishing: 'نصف تشطيب', price: 5650000,
      notes: 'فيو مفتوح وقريبة من نادي سموحة، أسانسير، عايزة تشطيب بسيط.' }),
    U({ id: 'u_smouha_rent', area: 'سموحة', purpose: 'rent', size: 105, floor: '3', rooms: 2, baths: 1, reception: '2', finishing: 'مفروش', price: 20000,
      notes: 'تعاونيات سموحة، مفروشة بالكامل، فيو نادي سموحة، إيجار شهري (شقة كاملة).' }),
    U({ id: 'u_malaaz', type: 'project', area: 'برج العرب الجديدة', size: 295, floor: '', rooms: 5, baths: 3, reception: '3', finishing: 'نصف تشطيب',
      price: 12500000, downPayment: 625000, years: 8, delivery: '2028-06-01', garage: true,
      notes: 'ملاذ برج العرب — تاون هاوس 295م² بـ5 غرف. المقدم 5% والتقسيط 8 سنين، التسليم 2028، عضوية نادي مع الشراء في اللانش. المنطقة الرابعة.' }),
    U({ id: 'u_chalet', type: 'chalet', area: 'سيدي عبد الرحمن', size: 90, rooms: 2, baths: 2, reception: '2', finishing: 'تشطيب كامل',
      price: 4900000, delivery: '2026-03-01',
      notes: 'شاليه فيو بحر مباشر داخل قرية، التسليم فوري، إدارة القرية سنوية على المالك.' }),
    U({ id: 'u_villa', type: 'villa', area: 'كينج مريوط', size: 420, rooms: 4, baths: 4, reception: '4', finishing: 'سوبر لوكس',
      price: 15500000, garage: true,
      notes: 'دورين، 4 غرف ماستر، حديقة كبيرة وحمام سباحة وبي بي كيو، داخل كومباوند، شبابيك زجاج كبيرة.' }),
    U({ id: 'u_land', type: 'land', area: 'برج العرب الجديدة', size: 500, price: 3200000, finishing: '',
      notes: 'أرض سكنية، ترخيص 4 أدوار، واجهة 20 متر، على شارع 16 متر.' }),
    U({ id: 'u_shop', type: 'commercial', area: 'سموحة', size: 85, price: 2900000, finishing: 'تشطيب كامل',
      notes: 'محل على شارع رئيسي، واجهة 8 متر، مرخص تجاري، مناسب صيدلية أو كافيه.' })
  ];
  const L = (o) => Object.assign({
    name: '', phone: '', unitId: '', interest: '', source: 'واتساب', status: 'new', notes: '', followUp: '',
    history: [{ ts: iso(-3), text: 'تم إضافة العميل' }], createdAt: iso(-3), updatedAt: iso(-3)
  }, o);
  const leads = [
    L({ id: 'l_ahmed', name: 'أحمد سمير', phone: '01001234567', unitId: 'u_laurent', interest: 'شقة لوران', source: 'واتساب', status: 'new',
      followUp: day(0), notes: 'سأل على السعر النهائي وهل الباكيه داخل. محتاج رد النهاردة.', createdAt: iso(0), updatedAt: iso(0), history: [{ ts: iso(0), text: 'تم إضافة العميل' }] }),
    L({ id: 'l_mona', name: 'منى عبد الله', phone: '01122334455', unitId: 'u_sabapasha', interest: 'شقة سابا باشا', source: 'فيسبوك', status: 'contacted',
      followUp: day(0), notes: 'عايزة تعاين يوم الخميس بعد العصر، هتأكد مع جوزها.', createdAt: iso(-2), updatedAt: iso(-1), history: [{ ts: iso(-2), text: 'تم إضافة العميل' }, { ts: iso(-1), text: 'تم التواصل — بانتظار ميعاد المعاينة' }] }),
    L({ id: 'l_karim', name: 'كريم فتحي', phone: '01233445566', interest: 'شقة سموحة', source: 'تيك توك', status: 'viewing',
      followUp: day(-1), notes: 'ميزانيته 5.5 مليون، عايز 3 غرف، شاف سموحة بس مقلق من الدور العالي.', createdAt: iso(-6), updatedAt: iso(-2), history: [{ ts: iso(-6), text: 'تم إضافة العميل' }, { ts: iso(-2), text: 'اتحدد معاه ميعاد معاينة' }] }),
    L({ id: 'l_sara', name: 'سارة حسن', phone: '01555667788', unitId: 'u_malaaz', interest: 'تاون هاوس ملاذ', source: 'توصية', status: 'viewed',
      followUp: day(2), notes: 'شافت الموقع وعجبها، بتسأل على جدول الأقساط المكتوب.', createdAt: iso(-9), updatedAt: iso(-1), history: [{ ts: iso(-9), text: 'تم إضافة العميل' }, { ts: iso(-3), text: 'تمت المعاينة' }] }),
    L({ id: 'l_mahmoud', name: 'محمود الشريف', phone: '01099887766', unitId: 'u_chalet', interest: 'شاليه سيدي عبد الرحمن', source: 'اتصال', status: 'negotiating',
      followUp: day(1), notes: 'فاوض على 4.6 مليون، مستني رد المالك.', createdAt: iso(-11), updatedAt: iso(-1), history: [{ ts: iso(-11), text: 'تم إضافة العميل' }, { ts: iso(-4), text: 'تمت المعاينة' }, { ts: iso(-1), text: 'بدأ التفاوض' }] }),
    L({ id: 'l_heba', name: 'هبة مصطفى', phone: '01277889900', unitId: 'u_smouha_rent', interest: 'إيجار سموحة مفروش', source: 'واتساب', status: 'won',
      notes: 'استلمت الشقة أول الشهر، الإيجار 20 ألف.', createdAt: iso(-24), updatedAt: iso(-15), history: [{ ts: iso(-24), text: 'تم إضافة العميل' }, { ts: iso(-15), text: 'تم الإيجار' }] }),
    L({ id: 'l_omar', name: 'عمر خالد', phone: '01234567890', interest: 'أرض برج العرب', source: 'فيسبوك', status: 'new',
      followUp: day(1), notes: 'بيسأل على أرض 500 متر للبناء.', createdAt: iso(0), updatedAt: iso(0), history: [{ ts: iso(0), text: 'تم إضافة العميل' }] })
  ];
  return {
    version: 1,
    settings: { appName: 'دفتر العقار', agent: 'هدير محمود', phone: '01222662899', seeded: true },
    units, leads
  };
}

function defaultSettings() {
  return { appName: 'دفتر العقار', agent: 'هدير محمود', phone: '', seeded: false };
}

function loadCache() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && Array.isArray(d.units)) {
        d.leads = Array.isArray(d.leads) ? d.leads : [];
        d.settings = Object.assign(defaultSettings(), d.settings || {});
        return d;
      }
    }
  } catch (e) { console.warn('cache read failed', e); }
  return null;
}

function persistLocalOnly(d) {
  try { localStorage.setItem(DB_KEY, JSON.stringify(d)); } catch (e) { console.warn('cache write failed', e); }
}

function persist(d) { persistLocalOnly(d); queueSync(); return true; }
function save() { state.updatedAt = nowStamp(); persist(state); }

function storageKB() { try { return Math.round((localStorage.getItem(DB_KEY) || '').length / 1024); } catch (e) { return 0; } }

/* ---------------- cloud (Supabase) ---------------- */
const SB_URL = 'https://ggawsxgczvyfoqpxtoli.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdnYXdzeGdjenZ5Zm9xcHh0b2xpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg1NTkwMzEsImV4cCI6MjExNDEzNTAzMX0.wT9MJXUNfnwb8fjK3uCWF6q5gvjanM4147YxotXxx_U';
const sb = window.supabase.createClient(SB_URL, SB_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
});
let session = null;
let rtChannel = null;

const toNum = (v) => (v === '' || v == null || isNaN(Number(v)) ? null : Number(v));
const toIso = (v) => { const d = new Date(v); return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString(); };
const tsToLocal = (v) => { if (!v) return nowStamp(); const d = new Date(v); return isNaN(d.getTime()) ? nowStamp() : stamp(d); };

function unitToRow(u) {
  return {
    id: u.id, type: u.type || 'apartment', purpose: u.purpose || 'sale',
    area: u.area || '', city: u.city || '', size: toNum(u.size),
    floor: u.floor == null ? '' : String(u.floor), rooms: toNum(u.rooms), baths: toNum(u.baths),
    reception: u.reception == null ? '' : String(u.reception), finishing: u.finishing || '',
    price: toNum(u.price), garage: !!u.garage, down_payment: toNum(u.downPayment), years: toNum(u.years),
    delivery: u.delivery || '', available: u.available || 'available',
    contact_name: u.contactName || '', contact_phone: u.contactPhone || '', notes: u.notes || '',
    photos: Array.isArray(u.photos) ? u.photos : [],
    created_at: toIso(u.createdAt), updated_at: toIso(u.updatedAt)
  };
}
function rowToUnit(r) {
  return {
    id: r.id, type: r.type, purpose: r.purpose, area: r.area || '', city: r.city || '',
    size: r.size, floor: r.floor || '', rooms: r.rooms, baths: r.baths, reception: r.reception || '',
    finishing: r.finishing || '', price: r.price, garage: !!r.garage, downPayment: r.down_payment,
    years: r.years, delivery: r.delivery || '', available: r.available || 'available',
    contactName: r.contact_name || '', contactPhone: r.contact_phone || '', notes: r.notes || '',
    photos: Array.isArray(r.photos) ? r.photos : [],
    createdAt: tsToLocal(r.created_at), updatedAt: tsToLocal(r.updated_at)
  };
}
function leadToRow(l) {
  return {
    id: l.id, name: l.name || '', phone: l.phone || '', unit_id: l.unitId || null,
    interest: l.interest || '', source: l.source || 'واتساب', status: l.status || 'new',
    notes: l.notes || '', follow_up: l.followUp || null, history: Array.isArray(l.history) ? l.history : [],
    created_at: toIso(l.createdAt), updated_at: toIso(l.updatedAt)
  };
}
function rowToLead(r) {
  return {
    id: r.id, name: r.name || '', phone: r.phone || '', unitId: r.unit_id || '',
    interest: r.interest || '', source: r.source || 'واتساب', status: r.status || 'new',
    notes: r.notes || '', followUp: r.follow_up || '', history: Array.isArray(r.history) ? r.history : [],
    createdAt: tsToLocal(r.created_at), updatedAt: tsToLocal(r.updated_at)
  };
}

function setBanner(offline) {
  let el = document.getElementById('net-banner');
  if (offline) {
    if (!el) {
      el = document.createElement('div');
      el.id = 'net-banner';
      el.style.cssText = 'position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#8a3d22;color:#fff;font-family:Cairo,sans-serif;font-size:13px;padding:9px 14px;text-align:center;box-shadow:0 -2px 10px rgba(0,0,0,.15)';
      el.textContent = 'مفيش نت — التغييرات محفوظة على الجهاز وهتترفع لوحدها لما الاتصال يرجع';
      document.body.appendChild(el);
    }
  } else if (el) { el.remove(); }
}

let syncTimer = null, syncing = false, syncAgain = false;
function queueSync() { clearTimeout(syncTimer); syncTimer = setTimeout(() => { syncNow(); }, 500); }

async function syncNow() {
  if (!session) return;
  if (syncing) { syncAgain = true; return; }
  syncing = true;
  try {
    const us = state.units.map(unitToRow);
    const ls = state.leads.map(leadToRow);
    if (us.length) { const r = await sb.from('units').upsert(us); if (r.error) throw r.error; }
    if (ls.length) { const r = await sb.from('leads').upsert(ls); if (r.error) throw r.error; }
    const du = await sb.from('units').select('id');
    if (du.error) throw du.error;
    const dl = await sb.from('leads').select('id');
    if (dl.error) throw dl.error;
    const keepU = new Set(us.map((x) => x.id));
    const keepL = new Set(ls.map((x) => x.id));
    const delL = (dl.data || []).map((r) => r.id).filter((id) => !keepL.has(id));
    const delU = (du.data || []).map((r) => r.id).filter((id) => !keepU.has(id));
    if (delL.length) { const r = await sb.from('leads').delete().in('id', delL); if (r.error) throw r.error; }
    if (delU.length) { const r = await sb.from('units').delete().in('id', delU); if (r.error) throw r.error; }
    setBanner(false);
  } catch (e) {
    console.warn('sync failed', e);
    setBanner(true);
  } finally {
    syncing = false;
    if (syncAgain) { syncAgain = false; syncNow(); }
  }
}

function isTyping() {
  const a = document.activeElement;
  return !!(a && ['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName));
}

async function refreshFromCloud() {
  try {
    const u = await sb.from('units').select('*');
    if (u.error) throw u.error;
    const l = await sb.from('leads').select('*');
    if (l.error) throw l.error;
    state.units = (u.data || []).map(rowToUnit);
    state.leads = (l.data || []).map(rowToLead);
    persistLocalOnly(state);
    setBanner(false);
    render();
  } catch (e) {
    console.warn('refresh failed', e);
    setBanner(true);
  }
}

let remoteTimer = null;
function onRemoteChange() {
  clearTimeout(remoteTimer);
  remoteTimer = setTimeout(() => {
    if (syncing) return;
    if (isTyping()) return;
    refreshFromCloud();
  }, 800);
}

function subscribeRealtime() {
  if (rtChannel) return;
  rtChannel = sb.channel('aqar-live')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'units' }, onRemoteChange)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'leads' }, onRemoteChange)
    .subscribe();
}

window.addEventListener('online', () => { if (session) { syncNow(); } });
window.addEventListener('offline', () => setBanner(true));

/* ---------------- auth ---------------- */
function renderAuth(message) {
  document.body.innerHTML =
    '<div style="min-height:100vh;display:grid;place-items:center;padding:22px;background:#f7f1e7">' +
      '<div style="width:100%;max-width:380px;background:#fff;border:1px solid #eadfce;border-radius:18px;padding:22px;box-shadow:0 10px 30px rgba(120,90,50,.08)">' +
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">' +
          '<div style="width:38px;height:38px;border-radius:12px;background:#a84a29;color:#fff;display:grid;place-items:center;font-weight:800">د</div>' +
          '<div style="font-family:Cairo,sans-serif;font-weight:800;font-size:18px;color:#2f2a24">دفتر العقار</div>' +
        '</div>' +
        '<div style="font-family:Cairo,sans-serif;color:#8b8175;font-size:13px;margin-bottom:16px">ادخلي بإيميلك وباسورد الفريق.</div>' +
        '<form id="auth-form" style="display:grid;gap:10px;font-family:Cairo,sans-serif">' +
          '<input name="email" type="email" required placeholder="الإيميل" autocomplete="username" style="padding:12px;border:1px solid #e3d8c6;border-radius:12px;font-size:15px">' +
          '<input name="password" type="password" required placeholder="الباسورد" autocomplete="current-password" style="padding:12px;border:1px solid #e3d8c6;border-radius:12px;font-size:15px">' +
          '<button type="submit" style="padding:12px;border:0;border-radius:12px;background:#a84a29;color:#fff;font-weight:800;font-size:15px">دخول</button>' +
          '<div id="auth-msg" style="color:#a03024;font-size:13px;min-height:18px">' + esc(message || '') + '</div>' +
        '</form>' +
      '</div>' +
    '</div>';
  const form = document.getElementById('auth-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const msg = document.getElementById('auth-msg');
    msg.style.color = '#8b8175';
    msg.textContent = 'بندخل…';
    const { error } = await sb.auth.signInWithPassword({
      email: String(fd.get('email') || '').trim(),
      password: String(fd.get('password') || '')
    });
    if (error) {
      msg.style.color = '#a03024';
      msg.textContent = error.message === 'Invalid login credentials'
        ? 'الإيميل أو الباسورد غلط'
        : (error.message || 'مش قادر أدخل');
      return;
    }
    location.reload();
  });
}

async function startApp(s) {
  session = s;
  const cached = loadCache();
  state = {
    version: 1,
    settings: cached ? cached.settings : defaultSettings(),
    units: cached ? cached.units : [],
    leads: cached ? cached.leads : []
  };
  ui.filters = { type: '', purpose: '', area: '', pmin: '', pmax: '', smin: '', smax: '', rooms: '', avail: '' };
  render();
  await refreshFromCloud();
  subscribeRealtime();
}

async function boot() {
  try {
    const { data } = await sb.auth.getSession();
    if (data && data.session) { await startApp(data.session); return; }
  } catch (e) { console.warn('session check failed', e); }
  renderAuth();
}

sb.auth.onAuthStateChange((ev) => { if (ev === 'SIGNED_OUT') { session = null; renderAuth(); } });

/* ---------------- shell ---------------- */
function navBar(active) {
  const items = [['today', 'اليوم', ICON.today], ['units', 'الوحدات', ICON.units], ['leads', 'العملاء', ICON.leads], ['data', 'البيانات', ICON.data]];
  return '<nav class="nav"><div class="nav-in">' + items.map(([k, l, i]) =>
    '<a href="#/' + k + '" class="' + (active === k ? 'on' : '') + '">' + i + '<span>' + l + '</span></a>').join('') + '</div></nav>';
}

function shell(o) {
  const left = o.back
    ? '<a class="icon-btn" href="#/' + o.back + '" aria-label="رجوع">' + ICON.back + '</a>'
    : '<div class="mark">' + esc((state.settings.appName || 'ع').trim().charAt(0)) + '</div>';
  return '<header class="topbar"><div class="topbar-in">' + left +
    '<div class="brand"><div class="brand-name">' + esc(o.title) + '</div>' +
    (o.subtitle ? '<div class="brand-sub">' + esc(o.subtitle) + '</div>' : '') + '</div>' +
    (o.right || '') + '</div></header>' +
    '<main class="wrap">' + o.body + '</main>' + navBar(o.active);
}

/* ---------------- router ---------------- */
function routeParts() {
  const h = (location.hash || '').replace(/^#\/?/, '');
  const p = h.split('/').filter(Boolean);
  return p.length ? p : ['today'];
}
function go(path) { location.hash = '#/' + path; }

function render() {
  const p = routeParts();
  const root = p[0];
  if (root === 'units') {
    if (!p[1]) return viewUnits();
    if (p[1] === 'new') return viewUnitForm(null);
    if (p[2] === 'edit') return viewUnitForm(p[1]);
    return viewUnit(p[1]);
  }
  if (root === 'leads') {
    if (!p[1]) return viewLeads();
    if (p[1] === 'new') return viewLeadForm(null);
    if (p[2] === 'edit') return viewLeadForm(p[1]);
    return viewLead(p[1]);
  }
  if (root === 'data') return viewData();
  return viewToday();
}

/* ---------------- units: list ---------------- */
function activeFilterCount() {
  const f = ui.filters || {};
  return ['type', 'purpose', 'area', 'pmin', 'pmax', 'smin', 'smax', 'rooms', 'avail'].filter((k) => f[k] !== '' && f[k] != null).length;
}

function viewUnits() {
  const total = state.units.length;
  const avail = state.units.filter((u) => u.available === 'available').length;
  $('#app').innerHTML = shell({
    title: 'الوحدات',
    subtitle: total + ' وحدة • ' + avail + ' متاحة',
    active: 'units',
    right: '<a class="icon-btn" href="#/units/new" aria-label="إضافة وحدة" style="background:var(--accent);border-color:var(--accent);color:#fff">' + ICON.plus + '</a>',
    body:
      '<div class="searchbar">' +
        '<label class="search">' + ICON.search + '<input id="unit-q" type="search" placeholder="دوّر بالمنطقة أو النوع أو السعر…" value="' + esc(ui.q) + '"></label>' +
        '<button class="icon-btn filter-toggle" data-act="toggle-filters" aria-label="فلترة">' + ICON.filter +
          (activeFilterCount() ? '<span class="dot">' + activeFilterCount() + '</span>' : '') + '</button>' +
      '</div>' +
      '<div class="chips" style="margin-top:10px">' + quickChips() + '</div>' +
      (ui.showFilters ? filtersPanel() : '') +
      '<div id="unit-results"></div>'
  });
  renderUnitResults();
}

function quickChips() {
  const f = ui.filters;
  const cnt = (k, v) => state.units.filter((u) => u[k] === v).length;
  let h = '<button class="chip ' + (f.purpose === '' ? 'on' : '') + '" data-act="filter" data-k="purpose" data-v="">الكل</button>';
  h += PURPOSES.map((p) => '<button class="chip ' + (f.purpose === p.v ? 'on' : '') + '" data-act="filter" data-k="purpose" data-v="' + p.v + '">' + p.l + ' <span class="n">' + cnt('purpose', p.v) + '</span></button>').join('');
  h += '<span style="width:6px;flex:none"></span>';
  h += TYPES.map((t) => '<button class="chip ' + (f.type === t.v ? 'on' : '') + '" data-act="filter" data-k="type" data-v="' + t.v + '">' + t.l + '</button>').join('');
  return h;
}

function filtersPanel() {
  const f = ui.filters;
  const areas = Array.from(new Set(state.units.map((u) => u.area).filter(Boolean))).sort();
  const sel = (k, opts, ph) => '<select class="select" data-filter="' + k + '"><option value="">' + ph + '</option>' +
    opts.map((o) => '<option value="' + esc(o.v) + '"' + (f[k] === String(o.v) ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('') + '</select>';
  return '<div class="filters">' +
    '<div><span class="lbl">المنطقة</span>' + sel('area', areas.map((a) => ({ v: a, l: a })), 'كل المناطق') + '</div>' +
    '<div><span class="lbl">السعر (ج.م)</span><div class="two">' +
      '<input class="input num" type="number" inputmode="numeric" placeholder="من" data-filter="pmin" value="' + esc(f.pmin) + '">' +
      '<input class="input num" type="number" inputmode="numeric" placeholder="إلى" data-filter="pmax" value="' + esc(f.pmax) + '">' +
    '</div></div>' +
    '<div><span class="lbl">المساحة (م²)</span><div class="two">' +
      '<input class="input num" type="number" inputmode="numeric" placeholder="من" data-filter="smin" value="' + esc(f.smin) + '">' +
      '<input class="input num" type="number" inputmode="numeric" placeholder="إلى" data-filter="smax" value="' + esc(f.smax) + '">' +
    '</div></div>' +
    '<div class="two">' +
      '<div><span class="lbl">الغرف</span>' + sel('rooms', [1, 2, 3, 4, 5].map((n) => ({ v: n, l: n + ' غرف أو أكثر' })), 'أي عدد') + '</div>' +
      '<div><span class="lbl">الحالة</span>' + sel('avail', AVAIL.map((a) => ({ v: a.v, l: a.l })), 'أي حالة') + '</div>' +
    '</div>' +
    '<div class="row" style="margin-top:2px">' +
      '<button class="btn btn-ghost btn-sm" data-act="clear-filters">مسح الفلاتر</button>' +
      '<button class="btn btn-primary btn-sm" data-act="toggle-filters">تم</button>' +
    '</div>' +
  '</div>';
}

function unitMatches(u, q) {
  if (!q) return true;
  const t = typeOf(u.type).l, p = purposeOf(u.purpose).l;
  const hay = [u.area, u.city, u.notes, t, p, u.size, u.rooms, u.floor, u.price, u.contactName, u.finishing].join(' ').toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
}

function filteredUnits() {
  const f = ui.filters;
  const q = (ui.q || '').trim();
  let list = state.units.filter((u) => {
    if (f.type && u.type !== f.type) return false;
    if (f.purpose && u.purpose !== f.purpose) return false;
    if (f.area && u.area !== f.area) return false;
    if (f.avail && u.available !== f.avail) return false;
    if (f.rooms && !(Number(u.rooms) >= Number(f.rooms))) return false;
    if (f.pmin !== '' && !(Number(u.price) >= Number(f.pmin))) return false;
    if (f.pmax !== '' && !(Number(u.price) <= Number(f.pmax))) return false;
    if (f.smin !== '' && !(Number(u.size) >= Number(f.smin))) return false;
    if (f.smax !== '' && !(Number(u.size) <= Number(f.smax))) return false;
    return unitMatches(u, q);
  });
  const s = ui.sort;
  list.sort((a, b) => {
    if (s === 'price-asc') return (a.price || 0) - (b.price || 0);
    if (s === 'price-desc') return (b.price || 0) - (a.price || 0);
    if (s === 'size-desc') return (b.size || 0) - (a.size || 0);
    return String(b.createdAt).localeCompare(String(a.createdAt));
  });
  return list;
}

function unitCard(u) {
  const t = typeOf(u.type), p = purposeOf(u.purpose), av = availOf(u.available);
  const photo = u.photos && u.photos[0];
  const meta = [
    u.rooms ? u.rooms + ' غرف' : '',
    u.baths ? u.baths + ' حمام' : '',
    u.floor ? 'دور ' + u.floor : ''
  ].filter(Boolean).join(' • ');
  return '<a class="unit-card" href="#/units/' + u.id + '">' +
    '<div class="thumb">' + (photo ? '<img src="' + photo + '" alt="">' : (TYPE_ICON[u.type] || TYPE_ICON.apartment)) + '</div>' +
    '<div class="unit-body">' +
      '<div class="unit-title">' + esc(t.l) + (u.size ? ' ' + u.size + ' م²' : '') + ' — ' + esc(u.area) + '</div>' +
      '<div class="unit-meta">' + esc(meta) + '</div>' +
      '<div class="unit-badges"><span class="badge ' + (u.purpose === 'rent' ? 'rent' : 'sale') + '">' + p.l + '</span>' +
        (u.available !== 'available' ? '<span class="badge ' + (u.available === 'sold' ? 'dim' : 'warn') + '">' + av.l + '</span>' : '') +
        (u.garage ? '<span class="badge garage">باكيه جراج</span>' : '') +
        (u.type === 'project' && u.downPayment ? '<span class="badge ok">مقدم ' + money(u.downPayment) + '</span>' : '') +
      '</div>' +
      '<div class="unit-price num">' + money(u.price) + ' <small>ج.م' + (u.purpose === 'rent' ? ' / شهر' : '') + '</small></div>' +
    '</div></a>';
}

function renderUnitResults() {
  const box = $('#unit-results');
  if (!box) return;
  const list = filteredUnits();
  box.innerHTML = '<div class="section-head" style="margin-top:16px">' +
      '<h2>النتائج <span class="count-pill">' + list.length + '</span></h2>' +
      '<select class="select" style="width:auto;min-height:36px;padding:4px 10px;font-size:12.5px;border-radius:10px" data-act="sort">' +
        '<option value="new"' + (ui.sort === 'new' ? ' selected' : '') + '>الأحدث</option>' +
        '<option value="price-asc"' + (ui.sort === 'price-asc' ? ' selected' : '') + '>السعر: الأقل</option>' +
        '<option value="price-desc"' + (ui.sort === 'price-desc' ? ' selected' : '') + '>السعر: الأعلى</option>' +
        '<option value="size-desc"' + (ui.sort === 'size-desc' ? ' selected' : '') + '>الأكبر مساحة</option>' +
      '</select></div>' +
    (list.length
      ? '<div class="unit-list">' + list.map(unitCard).join('') + '</div>'
      : '<div class="empty"><div class="big">' + ICON.search + '</div><div>مفيش وحدات مطابقة للفلاتر دي</div><div class="small" style="margin-top:6px">جرّب تشيل فلتر أو توسّع في السعر</div></div>');
}

/* ---------------- units: detail ---------------- */
function viewUnit(id) {
  const u = state.units.find((x) => x.id === id);
  if (!u) { go('units'); return; }
  const t = typeOf(u.type), p = purposeOf(u.purpose), av = availOf(u.available);
  const leads = state.leads.filter((l) => l.unitId === u.id);
  const spec = (k, v) => (v === '' || v == null || v === '—' ? '' : '<div class="spec"><span class="k">' + esc(k) + '</span><span class="v num">' + esc(v) + '</span></div>');
  const specs = [
    spec('النوع', t.l), spec('الغرض', p.l), spec('المساحة', u.size ? u.size + ' م²' : ''), spec('الدور', u.floor),
    spec('الغرف', u.rooms), spec('الحمامات', u.baths), spec('الريسبشن', u.reception), spec('التشطيب', u.finishing),
    spec('الحالة', av.l), spec('باكيه جراج', u.garage ? 'نعم' : 'لا'), spec('المنطقة', u.area), spec('المدينة', u.city),
    u.type === 'project' ? spec('المقدم', u.downPayment ? money(u.downPayment) + ' ج.م' : '') : '',
    u.type === 'project' ? spec('التقسيط', u.years ? u.years + ' سنة' : '') : '',
    u.type === 'project' ? spec('التسليم', u.delivery ? fmtDate(u.delivery) : '') : ''
  ].filter(Boolean).join('');
  const gallery = (u.photos && u.photos.length)
    ? '<div class="gallery">' + u.photos.map((src) => '<img src="' + src + '" alt="">').join('') + '</div>'
    : '<div class="hero-empty">' + (TYPE_ICON[u.type] || TYPE_ICON.apartment) + '</div>';

  $('#app').innerHTML = shell({
    title: t.l + (u.size ? ' ' + u.size + ' م²' : '') + ' — ' + u.area,
    subtitle: p.l + ' • ' + money(u.price) + ' ج.م',
    active: 'units', back: 'units',
    right: '<a class="icon-btn" href="#/units/' + u.id + '/edit" aria-label="تعديل">' + ICON.edit + '</a>',
    body:
      gallery +
      '<div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:6px">' +
        '<span class="badge ' + (u.purpose === 'rent' ? 'rent' : 'sale') + '">' + p.l + '</span>' +
        '<span class="badge ' + (u.available === 'available' ? 'ok' : u.available === 'reserved' ? 'warn' : 'dim') + '">' + av.l + '</span>' +
        (u.garage ? '<span class="badge garage">باكيه جراج</span>' : '') +
        '<span class="badge">' + esc(u.area) + '</span>' +
      '</div>' +
      '<div class="price-hero" style="margin-top:10px"><span class="p num">' + money(u.price) + '</span><span class="u">ج.م' + (u.purpose === 'rent' ? ' / شهر' : '') + '</span></div>' +
      '<div class="specs" style="margin-top:14px">' + specs + '</div>' +
      (u.notes ? '<div class="note-box" style="margin-top:12px">' + esc(u.notes) + '</div>' : '') +
      '<div class="card pad" style="margin-top:12px">' +
        '<div class="small muted" style="font-weight:700">جهة الاتصال</div>' +
        '<div style="font-weight:800;margin-top:2px">' + esc(u.contactName || '—') + '</div>' +
        '<div class="small muted num" style="direction:ltr;text-align:right">' + esc(u.contactPhone || '') + '</div>' +
        (u.contactPhone ? '<div class="row" style="margin-top:10px">' +
          '<a class="btn btn-green btn-sm" href="' + telLink(u.contactPhone) + '">' + ICON.phone + ' اتصال</a>' +
          '<a class="btn btn-soft btn-sm" href="' + waLink(u.contactPhone, unitText(u)) + '" target="_blank" rel="noopener">' + ICON.whatsapp + ' واتساب</a>' +
        '</div>' : '') +
      '</div>' +
      '<div class="section">' +
        '<div class="section-head"><h2>عملاء مهتمين بالوحدة <span class="count-pill">' + leads.length + '</span></h2>' +
        '<button class="link-btn" data-act="lead-for-unit" data-id="' + u.id + '">+ إضافة عميل</button></div>' +
        (leads.length ? leads.map(leadRow).join('') : '<div class="small muted" style="padding:2px 0 6px">مفيش عملاء مرتبطين بالوحدة دي لسه.</div>') +
      '</div>' +
      '<div class="section actions-grid">' +
        '<button class="btn btn-sm" data-act="copy-unit" data-id="' + u.id + '">' + ICON.copy + ' بيانات الوحدة</button>' +
        '<button class="btn btn-sm btn-soft" data-act="copy-reply" data-id="' + u.id + '">' + ICON.whatsapp + ' رد جاهز للعميل</button>' +
      '</div>' +
      '<div class="section"><button class="btn btn-sm btn-danger btn-block" data-act="del-unit" data-id="' + u.id + '">' + ICON.trash + ' حذف الوحدة</button></div>' +
      '<div style="height:8px"></div>'
  });
}

function replyText(u) {
  const t = typeOf(u.type), p = purposeOf(u.purpose);
  const lines = [];
  lines.push('مساء الخير، بخصوص ' + t.l + (u.size ? ' ' + u.size + ' م²' : '') + ' في ' + u.area + ':');
  const specs = [];
  if (u.rooms) specs.push(u.rooms + ' غرف');
  if (u.baths) specs.push(u.baths + ' حمام');
  if (u.reception) specs.push('ريسبشن ' + u.reception);
  if (u.finishing) specs.push(u.finishing);
  if (specs.length) lines.push('• ' + specs.join(' • '));
  if (u.garage) lines.push('• السعر شامل باكيه جراج');
  if (u.type === 'project' && u.downPayment) lines.push('• المقدم ' + money(u.downPayment) + ' ج.م وتقسيط ' + (u.years || '—') + ' سنة' + (u.delivery ? '، التسليم ' + fmtDate(u.delivery) : ''));
  lines.push('• السعر: ' + money(u.price) + ' ج.م' + (u.purpose === 'rent' ? ' في الشهر' : ''));
  if (u.notes) lines.push('');
  if (u.notes) lines.push(u.notes);
  lines.push('');
  lines.push('تحب أبعتلك الصور والتفاصيل كاملة، ولا نحدد معاينة؟');
  lines.push((u.contactName || '') + ' — ' + (u.contactPhone || ''));
  return lines.join('\n');
}

function unitText(u) {
  const t = typeOf(u.type), p = purposeOf(u.purpose);
  const lines = [];
  lines.push(t.l + (u.size ? ' ' + u.size + ' م²' : '') + ' — ' + u.area + (u.city ? '، ' + u.city : ''));
  lines.push(p.l + ' — ' + money(u.price) + ' ج.م' + (u.purpose === 'rent' ? ' في الشهر' : ''));
  const specs = [];
  if (u.rooms) specs.push(u.rooms + ' غرف');
  if (u.baths) specs.push(u.baths + ' حمام');
  if (u.reception) specs.push('ريسبشن ' + u.reception);
  if (u.floor) specs.push('دور ' + u.floor);
  if (u.finishing) specs.push(u.finishing);
  if (specs.length) lines.push(specs.join(' • '));
  if (u.garage) lines.push('السعر شامل باكيه جراج');
  if (u.type === 'project' && u.downPayment) lines.push('المقدم ' + money(u.downPayment) + ' ج.م — تقسيط ' + (u.years || '—') + ' سنة' + (u.delivery ? ' — التسليم ' + fmtDate(u.delivery) : ''));
  if (u.notes) lines.push(u.notes);
  lines.push('للتواصل: ' + (u.contactName || '') + ' ' + (u.contactPhone || ''));
  return lines.join('\n');
}

/* ---------------- units: form ---------------- */
function viewUnitForm(id) {
  const editing = !!id;
  const u = editing ? state.units.find((x) => x.id === id) : null;
  if (editing && !u) { go('units'); return; }
  ui.formPhotos = u ? (u.photos || []).slice() : [];
  const v = u || {
    type: 'apartment', purpose: 'sale', available: 'available', area: '', city: 'الإسكندرية', size: '', floor: '',
    rooms: '', baths: '', reception: '', finishing: 'سوبر لوكس', price: '', garage: false, downPayment: '', years: '',
    delivery: '', contactName: state.settings.agent, contactPhone: state.settings.phone, notes: ''
  };
  const opt = (arr, cur) => arr.map((o) => '<option value="' + esc(o.v) + '"' + (String(cur) === String(o.v) ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('');
  const areas = Array.from(new Set(state.units.map((x) => x.area).filter(Boolean)));

  $('#app').innerHTML = shell({
    title: editing ? 'تعديل الوحدة' : 'وحدة جديدة',
    subtitle: editing ? (typeOf(v.type).l + ' — ' + (v.area || '')) : 'املأ البيانات الأساسية على الأقل',
    active: 'units', back: editing ? 'units/' + id : 'units',
    body:
    '<form id="unit-form" class="form" data-id="' + (editing ? id : '') + '" style="margin-top:14px">' +
      '<div class="card pad" style="display:grid;gap:12px">' +
        '<div class="two">' +
          '<div class="field"><label>النوع</label><select class="select" name="type">' + opt(TYPES, v.type) + '</select></div>' +
          '<div class="field"><label>الغرض</label><select class="select" name="purpose">' + opt(PURPOSES, v.purpose) + '</select></div>' +
        '</div>' +
        '<div class="two">' +
          '<div class="field"><label>المنطقة</label><input class="input" name="area" list="areas-list" value="' + esc(v.area) + '" placeholder="لوران، سموحة…" required></div>' +
          '<div class="field"><label>المدينة</label><input class="input" name="city" value="' + esc(v.city) + '"></div>' +
        '</div>' +
        '<datalist id="areas-list">' + areas.map((a) => '<option value="' + esc(a) + '">').join('') + '</datalist>' +
        '<div class="two">' +
          '<div class="field"><label>المساحة (م²)</label><input class="input num" name="size" type="number" inputmode="numeric" value="' + esc(v.size) + '" required></div>' +
          '<div class="field"><label>الدور</label><input class="input" name="floor" value="' + esc(v.floor) + '" placeholder="3 أو أرضي"></div>' +
        '</div>' +
        '<div class="two">' +
          '<div class="field"><label>الغرف</label><input class="input num" name="rooms" type="number" inputmode="numeric" value="' + esc(v.rooms) + '"></div>' +
          '<div class="field"><label>الحمامات</label><input class="input num" name="baths" type="number" inputmode="numeric" value="' + esc(v.baths) + '"></div>' +
        '</div>' +
        '<div class="two">' +
          '<div class="field"><label>الريسبشن</label><input class="input" name="reception" value="' + esc(v.reception) + '" placeholder="3 قطع"></div>' +
          '<div class="field"><label>التشطيب</label><select class="select" name="finishing">' + opt(FINISHING.map((f) => ({ v: f, l: f })), v.finishing) + '</select></div>' +
        '</div>' +
      '</div>' +
      '<div class="card pad" style="display:grid;gap:12px">' +
        '<div class="two">' +
          '<div class="field"><label>السعر (ج.م)</label><input class="input num" name="price" type="number" inputmode="numeric" value="' + esc(v.price) + '" required></div>' +
          '<div class="field"><label>الحالة</label><select class="select" name="available">' + opt(AVAIL, v.available) + '</select></div>' +
        '</div>' +
        '<div class="switch-row" style="padding:2px 0"><div><div style="font-weight:700;font-size:13.5px">السعر شامل باكيه جراج</div><div class="tiny muted">باكيه الجراج داخل في السعر</div></div>' +
          '<label class="switch"><input type="checkbox" name="garage"' + (v.garage ? ' checked' : '') + '><span></span></label></div>' +
        '<div class="divider" style="margin:2px 0"></div>' +
        '<div class="tiny muted" style="font-weight:700">للمشروعات والكمبوندات (اختياري)</div>' +
        '<div class="two">' +
          '<div class="field"><label>المقدم (ج.م)</label><input class="input num" name="downPayment" type="number" inputmode="numeric" value="' + esc(v.downPayment) + '"></div>' +
          '<div class="field"><label>سنوات التقسيط</label><input class="input num" name="years" type="number" inputmode="numeric" value="' + esc(v.years) + '"></div>' +
        '</div>' +
        '<div class="field"><label>تاريخ التسليم</label><input class="input" name="delivery" type="date" value="' + esc(v.delivery) + '"></div>' +
      '</div>' +
      '<div class="card pad" style="display:grid;gap:12px">' +
        '<div class="two">' +
          '<div class="field"><label>جهة الاتصال</label><input class="input" name="contactName" value="' + esc(v.contactName) + '"></div>' +
          '<div class="field"><label>الرقم</label><input class="input num" name="contactPhone" type="tel" inputmode="tel" value="' + esc(v.contactPhone) + '"></div>' +
        '</div>' +
        '<div class="field"><label>ملاحظات</label><textarea class="textarea" name="notes" placeholder="أي تفاصيل تفيد العميل أو الفريق">' + esc(v.notes) + '</textarea></div>' +
      '</div>' +
      '<div class="card pad">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><div style="font-weight:800;font-size:13.5px">الصور</div><div class="tiny muted">بتترفع مع الوحدة</div></div>' +
        '<div class="photos" id="photo-grid"></div>' +
        '<input type="file" id="photo-input" accept="image/*" multiple hidden>' +
      '</div>' +
      '<button class="btn btn-primary btn-block" type="submit">' + (editing ? 'حفظ التعديلات' : 'إضافة الوحدة') + '</button>' +
      '<div style="height:6px"></div>' +
    '</form>'
  });
  renderPhotos();
}

function renderPhotos() {
  const grid = $('#photo-grid');
  if (!grid) return;
  grid.innerHTML = (ui.formPhotos || []).map((src, i) =>
    '<div class="photo"><img src="' + src + '" alt=""><button type="button" class="x" data-act="rm-photo" data-i="' + i + '" aria-label="حذف الصورة">✕</button></div>'
  ).join('') +
  '<button type="button" class="photo-add" data-act="pick-photo">' + ICON.image + '<span>أضف صورة</span></button>';
}

/* ---------------- leads: rows ---------------- */
function leadRow(l) {
  const st = statusOf(l.status);
  const unit = l.unitId ? state.units.find((u) => u.id === l.unitId) : null;
  const what = unit ? (typeOf(unit.type).l + ' ' + unit.area) : (l.interest || '');
  const due = l.followUp && l.status !== 'won' && l.status !== 'lost';
  const overdue = due && daysFromToday(l.followUp) < 0;
  const today = due && daysFromToday(l.followUp) === 0;
  return '<a class="lead" href="#/leads/' + l.id + '">' +
    '<div class="avatar">' + esc((l.name || '؟').trim().charAt(0)) + '</div>' +
    '<div class="lead-main">' +
      '<div class="lead-name">' + esc(l.name || 'بدون اسم') + '</div>' +
      '<div class="lead-sub">' + esc(what || 'بدون وحدة محددة') + ' • ' + esc(l.source || '') + '</div>' +
      (due ? '<div class="tiny" style="margin-top:3px;font-weight:700;color:' + (overdue ? 'var(--red)' : today ? 'var(--accent)' : 'var(--muted)') + '">متابعة: ' + relDays(l.followUp) + '</div>' : '') +
    '</div>' +
    '<div class="lead-side"><span class="badge" style="background:' + st.bg + ';color:' + st.c + '">' + st.l + '</span></div>' +
  '</a>';
}

/* ---------------- leads: pipeline ---------------- */
function viewLeads() {
  const all = state.leads;
  const fresh = all.filter((l) => l.status === 'new').length;
  $('#app').innerHTML = shell({
    title: 'العملاء',
    subtitle: all.length + ' عميل • ' + fresh + ' في انتظار الرد',
    active: 'leads',
    right: '<a class="icon-btn" href="#/leads/new" aria-label="إضافة عميل" style="background:var(--accent);border-color:var(--accent);color:#fff">' + ICON.plus + '</a>',
    body:
      '<div class="chips" style="margin-top:12px">' +
        '<button class="chip ' + (ui.leadFilter === '' ? 'on' : '') + '" data-act="lead-filter" data-v="">الكل <span class="n">' + all.length + '</span></button>' +
        STATUSES.map((s) => {
          const n = all.filter((l) => l.status === s.v).length;
          return '<button class="chip ' + (ui.leadFilter === s.v ? 'on' : '') + '" data-act="lead-filter" data-v="' + s.v + '">' + s.l + ' <span class="n">' + n + '</span></button>';
        }).join('') +
      '</div>' +
      '<div id="lead-results" style="margin-top:12px"></div>'
  });
  renderLeadResults();
}

function renderLeadResults() {
  const box = $('#lead-results');
  if (!box) return;
  const list = state.leads.filter((l) => !ui.leadFilter || l.status === ui.leadFilter);
  if (!list.length) {
    box.innerHTML = '<div class="empty"><div class="big">' + ICON.leads + '</div><div>مفيش عملاء في الحالة دي</div></div>';
    return;
  }
  if (ui.leadFilter) {
    box.innerHTML = list.slice().sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt))).map(leadRow).join('');
    return;
  }
  let html = '';
  STATUSES.forEach((s) => {
    const items = list.filter((l) => l.status === s.v);
    if (!items.length) return;
    items.sort((a, b) => {
      const da = a.followUp || '9999', db = b.followUp || '9999';
      if (da !== db) return da.localeCompare(db);
      return String(b.updatedAt).localeCompare(String(a.updatedAt));
    });
    html += '<div class="group-head"><span class="status-dot" style="background:' + s.c + '"></span>' + s.l +
      ' <span class="count-pill">' + items.length + '</span><span class="line"></span></div>' + items.map(leadRow).join('');
  });
  box.innerHTML = html;
}

/* ---------------- leads: detail ---------------- */
function viewLead(id) {
  const l = state.leads.find((x) => x.id === id);
  if (!l) { go('leads'); return; }
  const st = statusOf(l.status);
  const unit = l.unitId ? state.units.find((u) => u.id === l.unitId) : null;
  const due = l.followUp && l.status !== 'won' && l.status !== 'lost';
  const rows = [
    ['الرقم', '<span class="num" style="direction:ltr;display:inline-block">' + esc(l.phone || '—') + '</span>'],
    ['المصدر', esc(l.source || '—')],
    ['الوحدة', unit ? '<a href="#/units/' + unit.id + '" style="color:var(--accent);font-weight:700">' + esc(typeOf(unit.type).l + ' ' + unit.size + ' م² — ' + unit.area) + '</a>' : esc(l.interest || '—')],
    ['متابعة', l.followUp ? esc(fmtDate(l.followUp) + ' (' + relDays(l.followUp) + ')') : '—'],
    ['أُضيف', esc(fmtDate(String(l.createdAt).slice(0, 10)))]
  ];
  $('#app').innerHTML = shell({
    title: l.name || 'عميل',
    subtitle: (unit ? typeOf(unit.type).l + ' ' + unit.area : l.interest) + ' • ' + st.l,
    active: 'leads', back: 'leads',
    right: '<a class="icon-btn" href="#/leads/' + l.id + '/edit" aria-label="تعديل">' + ICON.edit + '</a>',
    body:
      '<div style="margin-top:14px;display:flex;align-items:center;gap:12px">' +
        '<div class="avatar" style="width:52px;height:52px;border-radius:16px;font-size:19px">' + esc((l.name || '؟').trim().charAt(0)) + '</div>' +
        '<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:18px">' + esc(l.name || 'بدون اسم') + '</div>' +
        '<div class="small muted num" style="direction:ltr">' + esc(l.phone || '') + '</div></div>' +
        '<span class="badge" style="background:' + st.bg + ';color:' + st.c + ';font-size:12px;padding:7px 10px">' + st.l + '</span>' +
      '</div>' +
      (due ? '<div class="hint" style="margin-top:12px">' + ICON.info + '<div>متابعة ' + esc(relDays(l.followUp)) + ' — ' + esc(fmtDate(l.followUp)) + '</div></div>' : '') +
      (l.phone ? '<div class="row" style="margin-top:12px">' +
        '<a class="btn btn-green" href="' + telLink(l.phone) + '">' + ICON.phone + ' اتصال</a>' +
        '<a class="btn btn-soft" href="' + waLink(l.phone) + '" target="_blank" rel="noopener">' + ICON.whatsapp + ' واتساب</a>' +
      '</div>' : '') +
      '<div class="section"><div class="section-head"><h2>الحالة</h2></div>' +
        '<div class="chips" style="flex-wrap:wrap">' + STATUSES.map((s) =>
          '<button class="chip ' + (l.status === s.v ? 'on' : '') + '" data-act="set-status" data-id="' + l.id + '" data-v="' + s.v + '">' + s.l + '</button>').join('') +
        '</div></div>' +
      '<div class="card pad section" style="margin-top:16px">' +
        rows.map(([k, v]) => '<div style="display:flex;justify-content:space-between;gap:14px;padding:7px 0;border-bottom:1px solid var(--line-2)">' +
          '<span class="small muted" style="font-weight:700">' + k + '</span><span style="font-size:13.5px;font-weight:700;text-align:left">' + v + '</span></div>').join('') +
      '</div>' +
      (l.notes ? '<div class="note-box section">' + esc(l.notes) + '</div>' : '') +
      '<div class="section"><div class="section-head"><h2>سجل المتابعة</h2></div>' +
        '<div class="card pad">' + (l.history || []).slice().reverse().map((h) =>
          '<div style="display:flex;gap:10px;padding:6px 0">' +
            '<span class="status-dot" style="background:var(--accent-2);margin-top:8px"></span>' +
            '<div style="flex:1"><div style="font-size:13.5px;font-weight:600">' + esc(h.text) + '</div>' +
            '<div class="tiny muted">' + esc(fmtDate(String(h.ts).slice(0, 10))) + '</div></div>' +
          '</div>').join('') + '</div></div>' +
      '<div class="section actions-grid">' +
        '<button class="btn btn-sm" data-act="lead-copy" data-id="' + l.id + '">' + ICON.copy + ' نسخ بيانات العميل</button>' +
        '<button class="btn btn-sm btn-danger" data-act="del-lead" data-id="' + l.id + '">' + ICON.trash + ' حذف العميل</button>' +
      '</div><div style="height:8px"></div>'
  });
}

/* ---------------- leads: form ---------------- */
function viewLeadForm(id) {
  const editing = !!id;
  const l = editing ? state.leads.find((x) => x.id === id) : null;
  if (editing && !l) { go('leads'); return; }
  const pre = ui.prefillUnit || '';
  ui.prefillUnit = null;
  const v = l || { name: '', phone: '', unitId: pre, interest: '', source: 'واتساب', status: 'new', notes: '', followUp: '' };
  const opt = (arr, cur) => arr.map((o) => '<option value="' + esc(o.v) + '"' + (String(cur) === String(o.v) ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('');
  const unitOpts = [{ v: '', l: 'بدون وحدة محددة' }].concat(state.units.map((u) => ({ v: u.id, l: typeOf(u.type).l + ' ' + (u.size ? u.size + ' م² ' : '') + '— ' + u.area })));

  $('#app').innerHTML = shell({
    title: editing ? 'تعديل العميل' : 'عميل جديد',
    subtitle: editing ? (l.name || '') : 'سجّل كل من كلّمك على أي وحدة',
    active: 'leads', back: editing ? 'leads/' + id : 'leads',
    body:
    '<form id="lead-form" class="form" data-id="' + (editing ? id : '') + '" style="margin-top:14px">' +
      '<div class="card pad" style="display:grid;gap:12px">' +
        '<div class="field"><label>الاسم</label><input class="input" name="name" value="' + esc(v.name) + '" placeholder="اسم العميل" required></div>' +
        '<div class="field"><label>رقم الموبايل</label><input class="input num" name="phone" type="tel" inputmode="tel" value="' + esc(v.phone) + '" placeholder="01xxxxxxxxx"></div>' +
        '<div class="two">' +
          '<div class="field"><label>المصدر</label><select class="select" name="source">' + opt(SOURCES.map((s) => ({ v: s, l: s })), v.source) + '</select></div>' +
          '<div class="field"><label>الحالة</label><select class="select" name="status">' + opt(STATUSES, v.status) + '</select></div>' +
        '</div>' +
      '</div>' +
      '<div class="card pad" style="display:grid;gap:12px">' +
        '<div class="field"><label>الوحدة اللي سأل عليها</label><select class="select" name="unitId">' + opt(unitOpts, v.unitId) + '</select></div>' +
        '<div class="field"><label>أو المنطقة / الطلب بكلامه</label><input class="input" name="interest" value="' + esc(v.interest) + '" placeholder="شقة 3 غرف في سموحة، ميزانية 5 مليون"></div>' +
        '<div class="field"><label>ميعاد المتابعة</label><input class="input" name="followUp" type="date" value="' + esc(v.followUp) + '"></div>' +
        '<div class="field"><label>ملاحظات</label><textarea class="textarea" name="notes" placeholder="اتكلمتوا في إيه، ووعدته بإيه">' + esc(v.notes) + '</textarea></div>' +
      '</div>' +
      '<button class="btn btn-primary btn-block" type="submit">' + (editing ? 'حفظ التعديلات' : 'إضافة العميل') + '</button>' +
      '<div style="height:6px"></div>' +
    '</form>'
  });
}

/* ---------------- daily report ---------------- */
function reportData() {
  const today = todayISO();
  const open = state.leads.filter((l) => l.status !== 'won' && l.status !== 'lost');
  const leadsToday = state.leads.filter((l) => String(l.createdAt).slice(0, 10) === today);
  const waiting = state.leads.filter((l) => l.status === 'new');
  const dueToday = open.filter((l) => l.followUp === today);
  const overdue = open.filter((l) => l.followUp && l.followUp < today);
  const reached = state.leads.filter((l) => ['viewing', 'viewed', 'negotiating', 'won'].includes(l.status));
  const viewed = state.leads.filter((l) => ['viewed', 'negotiating', 'won'].includes(l.status));
  return { today, open, leadsToday, waiting, dueToday, overdue, reached, viewed };
}

function reportText() {
  const r = reportData();
  const unitName = (l) => {
    const u = l.unitId ? state.units.find((x) => x.id === l.unitId) : null;
    return u ? (typeOf(u.type).l + ' ' + u.area) : (l.interest || '');
  };
  const lines = [];
  lines.push('📋 تقرير اليوم — ' + fmtDateFull(r.today));
  lines.push('');
  lines.push('• عملاء جداد: ' + r.leadsToday.length);
  lines.push('• في انتظار الرد: ' + r.waiting.length);
  lines.push('• متابعات النهاردة: ' + r.dueToday.length);
  lines.push('• متابعات متأخرة: ' + r.overdue.length);
  lines.push('• وصلوا لمعاينة أو اجتماع: ' + r.reached.length);
  if (r.dueToday.length) {
    lines.push('', 'متابعات النهاردة:');
    r.dueToday.forEach((l) => lines.push('• ' + l.name + ' — ' + (l.phone || 'بدون رقم') + (unitName(l) ? ' — ' + unitName(l) : '')));
  }
  if (r.overdue.length) {
    lines.push('', 'متأخرة:');
    r.overdue.forEach((l) => lines.push('• ' + l.name + ' — ' + (l.phone || 'بدون رقم') + ' — ' + relDays(l.followUp)));
  }
  if (r.waiting.length) {
    lines.push('', 'مستنيين رد:');
    r.waiting.forEach((l) => lines.push('• ' + l.name + (unitName(l) ? ' — ' + unitName(l) : '')));
  }
  return lines.join('\n');
}

function viewToday() {
  const r = reportData();
  const s = state.settings;
  const stat = (v, k, sub, cls) => '<div class="stat ' + (cls || '') + '"><div class="v num">' + v + '</div><div class="k">' + k + '</div>' + (sub ? '<div class="s">' + sub + '</div>' : '') + '</div>';
  const listBlock = (title, items, emptyMsg) =>
    '<div class="section"><div class="section-head"><h2>' + title + ' <span class="count-pill">' + items.length + '</span></h2></div>' +
    (items.length ? items.map(leadRow).join('') : '<div class="small muted">' + emptyMsg + '</div>') + '</div>';

  const recent = state.leads.slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))).slice(0, 3);
  $('#app').innerHTML = shell({
    title: s.appName || 'دفتر العقار',
    subtitle: fmtDateFull(r.today),
    active: 'today',
    right: '<a class="icon-btn" href="#/leads/new" aria-label="عميل جديد">' + ICON.plus + '</a>',
    body:
      '<div class="stats" style="margin-top:14px">' +
        stat(r.leadsToday.length, 'عملاء جداد النهاردة', 'دخلوا عليك النهاردة', 'accent') +
        stat(r.waiting.length, 'في انتظار الرد', 'لسه ما اتواصلتيش معاهم', 'warn') +
        stat(r.dueToday.length, 'متابعة النهاردة', r.dueToday.length ? 'مستنيين تكلّميهم' : 'مفيش حاجة النهاردة') +
        stat(r.overdue.length, 'متابعة متأخرة', r.overdue.length ? 'فات ميعادها' : 'كله ماشي في الميعاد', r.overdue.length ? 'bad' : 'good') +
        stat(r.viewed.length, 'تمت معاينة', 'شافوا الوحدة فعلًا', 'good') +
        stat(r.reached.length, 'وصلوا لمعاينة/اجتماع', 'من إجمالي العملاء') +
      '</div>' +
      '<div class="section">' +
        '<button class="btn btn-primary btn-block" data-act="copy-report">' + ICON.copy + ' انسخ تقرير اليوم للواتساب</button>' +
        '<div class="tiny muted" style="text-align:center;margin-top:6px">نص جاهز تلصقيه في جروب الفريق</div>' +
      '</div>' +
      listBlock('متابعات النهاردة', r.dueToday, 'مفيش متابعات مستحقة النهاردة.') +
      listBlock('متأخرة', r.overdue, 'مفيش متابعات فايتة.') +
      listBlock('مستنيين رد', r.waiting, 'مفيش عملاء مستنيين رد.') +
      '<div class="section"><div class="section-head"><h2>آخر العملاء</h2><button class="link-btn" data-act="go" data-to="leads">كل العملاء</button></div>' +
        recent.map(leadRow).join('') + '</div>' +
      '<div class="section hint info">' + ICON.info + '<div>البيانات محفوظة على السيرفر ومشتركة مع كل الفريق. اعمل نسخة احتياطية من صفحة «البيانات» كل فترة.</div></div>' +
      '<div style="height:10px"></div>'
  });
}

/* ---------------- data / backup ---------------- */
function viewData() {
  const s = state.settings;
  const kb = storageKB();
  $('#app').innerHTML = shell({
    title: 'النسخ والإعدادات',
    subtitle: 'بياناتك ونسخة احتياطية',
    active: 'data',
    body:
      '<div class="hint" style="margin-top:14px">' + ICON.info +
        '<div><b>البيانات مشتركة:</b> كل الوحدات والعملاء محفوظين على السيرفر، وأي حد داخل بحسابه بيشوف نفس البيانات. الصور بتترفع مع الوحدة، فمحتاجة نت وقت الإضافة.</div></div>' +
      '<div class="section card pad">' +
        '<div style="font-weight:800;margin-bottom:4px">الحساب</div>' +
        '<div class="small muted" style="margin-bottom:12px">' + esc((session && session.user && session.user.email) || '') + '</div>' +
        '<button class="btn btn-sm btn-ghost btn-block" data-act="sign-out">تسجيل الخروج</button>' +
      '</div>' +
      '<div class="stats section">' +
        '<div class="stat"><div class="v num">' + state.units.length + '</div><div class="k">وحدة</div></div>' +
        '<div class="stat"><div class="v num">' + state.leads.length + '</div><div class="k">عميل</div></div>' +
        '<div class="stat wide"><div class="v num">' + (kb >= 1024 ? (kb / 1024).toFixed(1) + ' م.ب' : kb + ' ك.ب') + '</div><div class="k">حجم الكاش على الجهاز</div></div>' +
      '</div>' +
      '<div class="section card pad">' +
        '<div style="font-weight:800;margin-bottom:4px">نسخة احتياطية كاملة</div>' +
        '<div class="small muted" style="margin-bottom:12px">ملف JSON فيه كل الوحدات والعملاء والصور.</div>' +
        '<div class="row">' +
          '<button class="btn btn-primary btn-sm" data-act="export">تصدير</button>' +
          '<button class="btn btn-sm" data-act="import" data-mode="merge">استيراد ودمج</button>' +
        '</div>' +
        '<div class="row" style="margin-top:8px"><button class="btn btn-sm btn-ghost" data-act="import" data-mode="replace">استيراد واستبدال الكل</button></div>' +
        '<input type="file" id="import-file" accept="application/json,.json" hidden>' +
      '</div>' +
      '<div class="section card pad">' +
        '<div style="font-weight:800;margin-bottom:10px">بيانات المكتب</div>' +
        '<form id="settings-form" class="form">' +
          '<div class="field"><label>اسم التطبيق / المكتب</label><input class="input" name="appName" value="' + esc(s.appName) + '"></div>' +
          '<div class="field"><label>الاسم الظاهر على الوحدات</label><input class="input" name="agent" value="' + esc(s.agent) + '"></div>' +
          '<div class="field"><label>رقم التواصل الافتراضي</label><input class="input num" name="phone" type="tel" value="' + esc(s.phone) + '"></div>' +
          '<button class="btn btn-primary btn-block btn-sm" type="submit">حفظ</button>' +
        '</form>' +
      '</div>' +
      '<div class="section card pad">' +
        '<div style="font-weight:800;margin-bottom:4px">البيانات التجريبية</div>' +
        '<div class="small muted" style="margin-bottom:12px">التطبيق بدأ بـ9 وحدات و7 عملاء كتجربة عشان تشوفي شكله. لو عايزة تبدأي نضيف، امسحي التجربة بعد ما تعملي نسخة احتياطية.</div>' +
        '<button class="btn btn-sm btn-danger btn-block" data-act="clear-seed">مسح البيانات التجريبية</button>' +
      '</div>' +
      '<div class="section hint">' + ICON.info +
        '<div><b>لاحقًا:</b> عشان الفريق كله (7 أفراد) يشتغل على نفس البيانات في نفس الوقت، محتاجين خدمة مشتركة صغيرة (مثل Firebase أو Supabase) — نفس الشاشات، بس البيانات تبقى في السحابة.</div></div>' +
      '<div class="small muted" style="text-align:center;margin:18px 0 10px">دفتر العقار — نسخة 1.0</div>'
  });
}

/* ---------------- actions ---------------- */
function touchLead(l, text) {
  l.updatedAt = nowStamp();
  l.history = l.history || [];
  l.history.push({ ts: l.updatedAt, text });
}

function download(name, text) {
  const blob = new Blob([text], { type: 'application/json;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

async function doExport() {
  const data = JSON.stringify(state, null, 1);
  download('aqar-backup-' + todayISO() + '.json', data);
  toast('تم تصدير نسخة احتياطية');
}

function doImport(file, mode) {
  const reader = new FileReader();
  reader.onload = () => {
    let d;
    try { d = JSON.parse(String(reader.result)); } catch (e) { toast('الملف مش مقروء — لازم يكون JSON صادر من التطبيق'); return; }
    if (!d || !Array.isArray(d.units)) { toast('الملف مش نسخة من التطبيق ده'); return; }
    const incomingUnits = d.units || [], incomingLeads = Array.isArray(d.leads) ? d.leads : [];
    if (mode === 'replace') {
      state.units = incomingUnits;
      state.leads = incomingLeads;
      state.settings = Object.assign(state.settings, d.settings || {}, { seeded: false });
    } else {
      const mergeById = (cur, inc) => {
        const map = new Map(cur.map((x) => [x.id, x]));
        inc.forEach((x) => {
          const old = map.get(x.id);
          if (!old || String(x.updatedAt || '') > String(old.updatedAt || '')) map.set(x.id, x);
        });
        return Array.from(map.values());
      };
      state.units = mergeById(state.units, incomingUnits);
      state.leads = mergeById(state.leads, incomingLeads);
    }
    save(); render();
    toast('تم الاستيراد: ' + state.units.length + ' وحدة، ' + state.leads.length + ' عميل');
  };
  reader.readAsText(file);
}

document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act, id = el.dataset.id;

  if (act === 'sign-out') {
    const ok = await askDialog('تسجيل الخروج', 'هتخرجي من الحساب على الجهاز ده. البيانات على السيرفر مش هتتأثر.', 'خروج', true);
    if (!ok) return;
    try { await sb.auth.signOut(); } catch (e) {}
    session = null;
    renderAuth();
    return;
  }

  if (act === 'toggle-filters') { ui.showFilters = !ui.showFilters; viewUnits(); return; }

  if (act === 'filter') {
    const k = el.dataset.k, v = el.dataset.v;
    ui.filters[k] = ui.filters[k] === v ? '' : v;
    viewUnits(); return;
  }

  if (act === 'clear-filters') {
    ui.filters = { type: '', purpose: '', area: '', pmin: '', pmax: '', smin: '', smax: '', rooms: '', avail: '' };
    ui.q = ''; viewUnits(); return;
  }

  if (act === 'lead-filter') { ui.leadFilter = el.dataset.v; viewLeads(); return; }

  if (act === 'go') { go(el.dataset.to); return; }

  if (act === 'pick-photo') { const i = $('#photo-input'); if (i) i.click(); return; }

  if (act === 'rm-photo') {
    const i = Number(el.dataset.i);
    ui.formPhotos.splice(i, 1); renderPhotos(); return;
  }

  if (act === 'copy-unit') {
    const u = state.units.find((x) => x.id === id);
    if (u) copyText(unitText(u), 'تم نسخ بيانات الوحدة'); return;
  }

  if (act === 'copy-reply') {
    const u = state.units.find((x) => x.id === id);
    if (u) copyText(replyText(u), 'تم نسخ الرد — الصقيه في واتساب'); return;
  }

  if (act === 'copy-report') { copyText(reportText(), 'تم نسخ التقرير — الصقيه في واتساب'); return; }

  if (act === 'lead-copy') {
    const l = state.leads.find((x) => x.id === id);
    if (l) {
      const u = l.unitId ? state.units.find((x) => x.id === l.unitId) : null;
      copyText([l.name, l.phone, u ? typeOf(u.type).l + ' ' + u.area : l.interest, statusOf(l.status).l, l.notes].filter(Boolean).join(' — '), 'تم نسخ بيانات العميل');
    }
    return;
  }

  if (act === 'lead-for-unit') { ui.prefillUnit = id; go('leads/new'); return; }

  if (act === 'set-status') {
    const l = state.leads.find((x) => x.id === id);
    if (!l) return;
    const v = el.dataset.v;
    if (l.status !== v) {
      l.status = v;
      touchLead(l, 'الحالة بقت: ' + statusOf(v).l);
      save(); render(); toast('تم تحديث الحالة');
    }
    return;
  }

  if (act === 'del-unit') {
    const u = state.units.find((x) => x.id === id);
    if (!u) return;
    const ok = await askDialog('حذف الوحدة؟', 'هتتشال من القائمة نهائي. العملاء المرتبطين بيها هيفضلوا موجودين.', 'احذف', true);
    if (!ok) return;
    state.units = state.units.filter((x) => x.id !== id);
    save(); go('units'); toast('تم حذف الوحدة'); return;
  }

  if (act === 'del-lead') {
    const l = state.leads.find((x) => x.id === id);
    if (!l) return;
    const ok = await askDialog('حذف العميل؟', 'بياناته وسجل المتابعة هيتمسحوا نهائي.', 'احذف', true);
    if (!ok) return;
    state.leads = state.leads.filter((x) => x.id !== id);
    save(); go('leads'); toast('تم حذف العميل'); return;
  }

  if (act === 'export') { doExport(); return; }

  if (act === 'import') {
    ui.importMode = el.dataset.mode || 'merge';
    const i = $('#import-file'); if (i) { i.value = ''; i.click(); }
    return;
  }

  if (act === 'clear-seed') {
    const ok = await askDialog('مسح البيانات التجريبية؟', 'هتتشال الوحدات والعملاء اللي جايين مع التطبيق. اعمل نسخة احتياطية الأول لو مش متأكدة.', 'امسح', true);
    if (!ok) return;
    const s = seedData();
    const uIds = s.units.map((x) => x.id), lIds = s.leads.map((x) => x.id);
    state.units = state.units.filter((x) => !uIds.includes(x.id));
    state.leads = state.leads.filter((x) => !lIds.includes(x.id));
    state.settings.seeded = false;
    save(); render(); toast('تم مسح البيانات التجريبية'); return;
  }
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset && t.dataset.filter) { ui.filters[t.dataset.filter] = t.value; renderUnitResults(); return; }
  if (t.dataset && t.dataset.act === 'sort') { ui.sort = t.value; renderUnitResults(); return; }
  if (t.id === 'photo-input') {
    const files = Array.from(t.files || []);
    if (!files.length) return;
    toast('بنجهز الصور…');
    Promise.all(files.map((f) => compressImage(f).catch(() => null))).then((res) => {
      res.filter(Boolean).forEach((src) => ui.formPhotos.push(src));
      renderPhotos(); toast('تمت إضافة ' + res.filter(Boolean).length + ' صورة');
    });
    return;
  }
  if (t.id === 'import-file') {
    const f = t.files && t.files[0];
    if (f) doImport(f, ui.importMode || 'merge');
    return;
  }
});

let searchTimer = null;
document.addEventListener('input', (e) => {
  if (e.target.id === 'unit-q') {
    ui.q = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderUnitResults, 90);
  }
});

document.addEventListener('submit', async (e) => {
  const f = e.target;
  if (f.id === 'unit-form') {
    e.preventDefault();
    const fd = new FormData(f);
    const id = f.dataset.id;
    const obj = {
      type: fd.get('type'), purpose: fd.get('purpose'), area: String(fd.get('area') || '').trim(),
      city: String(fd.get('city') || '').trim(), size: num(fd.get('size')), floor: String(fd.get('floor') || '').trim(),
      rooms: num(fd.get('rooms')), baths: num(fd.get('baths')), reception: String(fd.get('reception') || '').trim(),
      finishing: fd.get('finishing'), price: num(fd.get('price')), garage: !!fd.get('garage'),
      downPayment: num(fd.get('downPayment')), years: num(fd.get('years')), delivery: String(fd.get('delivery') || ''),
      available: fd.get('available'), contactName: String(fd.get('contactName') || '').trim(),
      contactPhone: String(fd.get('contactPhone') || '').trim(), notes: String(fd.get('notes') || '').trim(),
      photos: (ui.formPhotos || []).slice(), updatedAt: nowStamp()
    };
    if (!obj.area || !obj.size || !obj.price) { toast('المنطقة والمساحة والسعر مطلوبين'); return; }
    if (id) {
      const u = state.units.find((x) => x.id === id);
      Object.assign(u, obj);
    } else {
      obj.id = uid('u');
      obj.createdAt = nowStamp();
      state.units.unshift(obj);
    }
    const saved = persist(state);
    if (!saved) return;
    toast(id ? 'تم حفظ التعديلات' : 'تمت إضافة الوحدة');
    go('units/' + (id || obj.id));
    return;
  }

  if (f.id === 'lead-form') {
    e.preventDefault();
    const fd = new FormData(f);
    const id = f.dataset.id;
    const obj = {
      name: String(fd.get('name') || '').trim(), phone: String(fd.get('phone') || '').trim(),
      unitId: fd.get('unitId') || '', interest: String(fd.get('interest') || '').trim(),
      source: fd.get('source'), status: fd.get('status'), notes: String(fd.get('notes') || '').trim(),
      followUp: String(fd.get('followUp') || '')
    };
    if (!obj.name) { toast('اسم العميل مطلوب'); return; }
    if (id) {
      const l = state.leads.find((x) => x.id === id);
      const oldStatus = l.status;
      Object.assign(l, obj);
      if (oldStatus !== obj.status) touchLead(l, 'الحالة بقت: ' + statusOf(obj.status).l);
      else l.updatedAt = nowStamp();
    } else {
      obj.id = uid('l');
      obj.createdAt = nowStamp();
      obj.updatedAt = obj.createdAt;
      obj.history = [{ ts: obj.createdAt, text: 'تم إضافة العميل' }];
      state.leads.unshift(obj);
    }
    save();
    toast(id ? 'تم حفظ بيانات العميل' : 'تمت إضافة العميل');
    go('leads/' + (id || obj.id));
    return;
  }

  if (f.id === 'settings-form') {
    e.preventDefault();
    const fd = new FormData(f);
    state.settings.appName = String(fd.get('appName') || 'دفتر العقار').trim();
    state.settings.agent = String(fd.get('agent') || '').trim();
    state.settings.phone = String(fd.get('phone') || '').trim();
    save(); toast('تم الحفظ');
    return;
  }
});

/* ---------------- init ---------------- */
window.addEventListener('hashchange', () => { if (!state) return; window.scrollTo(0, 0); render(); });
boot();
