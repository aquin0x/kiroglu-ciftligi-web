/* ═══════════════════════════════════════════════════════════════
   ÜRÜNLER PAGE — Data, render, filter, modal
═══════════════════════════════════════════════════════════════ */

const SVG = {
  eggBrown: `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="eg1" cx="40%" cy="35%"><stop offset="0%" stop-color="#F5DCB3"/><stop offset="60%" stop-color="#D4A574"/><stop offset="100%" stop-color="#A67828"/></radialGradient></defs><ellipse cx="50" cy="62" rx="34" ry="48" fill="url(#eg1)"/><ellipse cx="38" cy="42" rx="10" ry="14" fill="#FBF6ED" opacity="0.45"/></svg>`,
  eggBlue: `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="eg2" cx="40%" cy="35%"><stop offset="0%" stop-color="#D8F0F0"/><stop offset="55%" stop-color="#7FB8C4"/><stop offset="100%" stop-color="#3D7A87"/></radialGradient></defs><ellipse cx="50" cy="62" rx="34" ry="48" fill="url(#eg2)"/><ellipse cx="38" cy="42" rx="10" ry="14" fill="#FBF6ED" opacity="0.5"/></svg>`,
  milk: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><path d="M40 20 L80 20 L82 38 Q92 50 92 70 L92 120 Q92 128 84 128 L36 128 Q28 128 28 120 L28 70 Q28 50 38 38 Z" fill="#FEFCF8" stroke="#3D6129" stroke-width="2.5"/><rect x="40" y="22" width="40" height="14" fill="#2D4A1E"/><rect x="38" y="64" width="44" height="40" rx="4" fill="#F5ECD7"/><text x="60" y="89" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="13" fill="#2D4A1E">SÜT</text></svg>`,
  butter: `<svg viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg"><path d="M20 50 L120 50 L130 90 L10 90 Z" fill="#F4D580" stroke="#C9963A" stroke-width="2"/><path d="M20 50 L120 50 L115 30 L25 30 Z" fill="#FBF6ED" stroke="#C9963A" stroke-width="2"/><rect x="45" y="55" width="50" height="28" rx="3" fill="#E2B96A" opacity="0.5"/></svg>`,
  cheeseWhite: `<svg viewBox="0 0 130 110" xmlns="http://www.w3.org/2000/svg"><path d="M20 80 L20 50 Q20 35 35 32 L95 32 Q110 35 110 50 L110 80 Z" fill="#FEFCF8" stroke="#A67828" stroke-width="2.2"/><ellipse cx="50" cy="55" rx="3" ry="3" fill="#EAD9BB"/><ellipse cx="75" cy="62" rx="2.5" ry="2.5" fill="#EAD9BB"/><ellipse cx="62" cy="72" rx="3" ry="3" fill="#EAD9BB"/></svg>`,
  cheeseLightSalt: `<svg viewBox="0 0 130 110" xmlns="http://www.w3.org/2000/svg"><path d="M20 80 L20 50 Q20 35 35 32 L95 32 Q110 35 110 50 L110 80 Z" fill="#FFFDF4" stroke="#C9963A" stroke-width="2.2"/><circle cx="48" cy="55" r="1" fill="#fff"/><circle cx="72" cy="48" r="1" fill="#fff"/><circle cx="60" cy="70" r="1" fill="#fff"/></svg>`,
  cheeseSalted: `<svg viewBox="0 0 130 110" xmlns="http://www.w3.org/2000/svg"><path d="M20 80 L20 50 Q20 35 35 32 L95 32 Q110 35 110 50 L110 80 Z" fill="#F8F0DA" stroke="#A67828" stroke-width="2.2"/><circle cx="48" cy="55" r="1.5" fill="#fff"/><circle cx="72" cy="48" r="1.5" fill="#fff"/><circle cx="60" cy="70" r="1.5" fill="#fff"/><circle cx="85" cy="65" r="1.5" fill="#fff"/><circle cx="38" cy="68" r="1.5" fill="#fff"/></svg>`,
  cream: `<svg viewBox="0 0 130 120" xmlns="http://www.w3.org/2000/svg"><ellipse cx="65" cy="100" rx="50" ry="10" fill="#A67828" opacity="0.3"/><path d="M25 60 Q25 45 35 42 L95 42 Q105 45 105 60 L105 95 Q105 105 90 105 L40 105 Q25 105 25 95 Z" fill="#FEFCF8" stroke="#C9963A" stroke-width="2.2"/><path d="M30 50 Q35 38 45 40 Q55 28 70 36 Q82 28 95 40 Q102 44 100 55" fill="#F5ECD7" stroke="#A67828" stroke-width="1.5"/></svg>`,
  yogurt: `<svg viewBox="0 0 130 130" xmlns="http://www.w3.org/2000/svg"><path d="M28 40 L102 40 L96 110 Q96 118 88 118 L42 118 Q34 118 34 110 Z" fill="#FEFCF8" stroke="#3D6129" stroke-width="2.5"/><ellipse cx="65" cy="40" rx="37" ry="6" fill="#F5ECD7" stroke="#3D6129" stroke-width="2.5"/><rect x="46" y="62" width="38" height="32" rx="3" fill="#F5ECD7"/><text x="65" y="84" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="12" fill="#2D4A1E">YOĞURT</text></svg>`,
  honeyKomar: `<svg viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="hk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E89C3F"/><stop offset="100%" stop-color="#A55D1A"/></linearGradient></defs><rect x="32" y="14" width="46" height="14" rx="2" fill="#5A7F3F"/><path d="M22 32 L88 32 L88 110 Q88 118 80 118 L30 118 Q22 118 22 110 Z" fill="url(#hk)" stroke="#5A2A0A" stroke-width="2"/><rect x="30" y="58" width="50" height="36" rx="3" fill="#FBF6ED" opacity="0.95"/><text x="55" y="78" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="10" fill="#5A2A0A">KOMAR</text><text x="55" y="90" text-anchor="middle" font-family="Georgia,serif" font-weight="600" font-size="8" fill="#5A2A0A">BALI</text></svg>`,
  honeyFlower: `<svg viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="hf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F4C24E"/><stop offset="100%" stop-color="#C9963A"/></linearGradient></defs><rect x="32" y="14" width="46" height="14" rx="2" fill="#C9963A"/><path d="M22 32 L88 32 L88 110 Q88 118 80 118 L30 118 Q22 118 22 110 Z" fill="url(#hf)" stroke="#8B6420" stroke-width="2"/><rect x="30" y="58" width="50" height="36" rx="3" fill="#FBF6ED" opacity="0.95"/><text x="55" y="78" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="10" fill="#8B6420">ÇİÇEK</text><text x="55" y="90" text-anchor="middle" font-family="Georgia,serif" font-weight="600" font-size="8" fill="#8B6420">BALI</text></svg>`,
  honeyChestnut: `<svg viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="hc" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6B3210"/><stop offset="100%" stop-color="#3A1A08"/></linearGradient></defs><rect x="32" y="14" width="46" height="14" rx="2" fill="#2D4A1E"/><path d="M22 32 L88 32 L88 110 Q88 118 80 118 L30 118 Q22 118 22 110 Z" fill="url(#hc)" stroke="#1F0D04" stroke-width="2"/><rect x="30" y="58" width="50" height="36" rx="3" fill="#FBF6ED" opacity="0.95"/><text x="55" y="78" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="9" fill="#3A1A08">KESTANE</text><text x="55" y="90" text-anchor="middle" font-family="Georgia,serif" font-weight="600" font-size="8" fill="#3A1A08">BALI</text></svg>`,
  chicken: `<svg viewBox="0 0 140 130" xmlns="http://www.w3.org/2000/svg"><ellipse cx="78" cy="80" rx="42" ry="32" fill="#FBF6ED" stroke="#A67828" stroke-width="2"/><circle cx="42" cy="58" r="22" fill="#FBF6ED" stroke="#A67828" stroke-width="2"/><path d="M30 50 L18 42 L26 50 L18 58 Z" fill="#D44A2A"/><path d="M28 56 L20 56" stroke="#D44A2A" stroke-width="2"/><circle cx="36" cy="56" r="2" fill="#1C2A12"/><path d="M44 38 Q40 28 48 24 Q42 30 50 30 Q44 36 50 38" fill="#D44A2A"/><path d="M85 110 L82 122 M95 112 L96 124" stroke="#C9963A" stroke-width="3" stroke-linecap="round"/><path d="M115 70 Q128 72 122 88" fill="#FBF6ED" stroke="#A67828" stroke-width="2"/></svg>`,
};

const products = [
  { id:'koy-yumurta', cat:'yumurta', name:'Köy Yumurtası', unit:'15 adet', price:150, per:'10 ₺ / adet', svg:SVG.eggBrown,
    desc:'Serbest gezen, doğal yemle beslenen köy tavuklarından günlük toplanan taze yumurtalar. Koyu sarı yumurta sarısı ve güçlü kabuk.' },
  { id:'mavi-yumurta', cat:'yumurta', name:'Mavi Yumurta', unit:'10 adet', price:150, per:'15 ₺ / adet', svg:SVG.eggBlue,
    desc:'Araucana ırkı tavuklardan elde edilen, doğal mavi kabuklu özel yumurta. Geleneksel köy yumurtasına göre daha yüksek besin değeri.' },
  { id:'sut', cat:'sut', name:'Süt', unit:'5 litre', price:300, per:'60 ₺ / litre', svg:SVG.milk,
    desc:'Günlük sağılan, kaynamamış doğal inek sütü. Yaylada otlatılan ineklerden, hormonsuz ve katkısız.' },
  { id:'tereyagi', cat:'sut', name:'Tereyağı', unit:'1 kilo', price:850, per:'850 ₺ / kg', svg:SVG.butter,
    desc:'Köy kaymağından geleneksel yöntemle çırpılarak elde edilen, kıvamlı ve aromatik köy tereyağı.' },
  { id:'beyaz-peynir', cat:'sut', name:'Beyaz Peynir', unit:'1 kilo', price:400, per:'400 ₺ / kg', svg:SVG.cheeseWhite,
    desc:'Tam yağlı sütten geleneksel yöntemle üretilmiş, dengeli tuzlu klasik köy beyaz peyniri.' },
  { id:'tuzsuz-peynir', cat:'sut', name:'Tuzsuz Peynir', unit:'1 kilo', price:200, per:'200 ₺ / kg', svg:SVG.cheeseLightSalt,
    desc:'Az tuzlu, hafif lezzetli — kahvaltıda ve diyet beslenmede tercih edilen taze peynir.' },
  { id:'tuzlu-peynir', cat:'sut', name:'Tuzlu Peynir', unit:'1 kilo', price:250, per:'250 ₺ / kg', svg:SVG.cheeseSalted,
    desc:'Geleneksel salamura yöntemiyle olgunlaştırılmış, karakterli ve dayanıklı köy peyniri.' },
  { id:'kaymak', cat:'sut', name:'Kaymak', unit:'1 kilo', price:650, per:'650 ₺ / kg', svg:SVG.cream,
    desc:'Günlük çiğ sütten ağır ateşte alınan, kalın tabakalı geleneksel köy kaymağı. Bal ile yenir.' },
  { id:'yogurt', cat:'sut', name:'Yoğurt', unit:'5 kilo', price:500, per:'100 ₺ / kg', svg:SVG.yogurt,
    desc:'Köy sütünden ev usulü mayalanmış, kalın kaymaklı, ekşimsi köy yoğurdu. 5 kg tenekede.' },
  { id:'komar-bali', cat:'bal', name:'Komar Balı', unit:'1 kilo', price:1500, per:'1.500 ₺ / kg', svg:SVG.honeyKomar,
    desc:'Karadeniz yaylalarında yetişen komar (orman gülü) çiçeklerinden elde edilen, özel aromalı bal. Anzer bölgesi karakterinde.' },
  { id:'cicek-bali', cat:'bal', name:'Çiçek Balı', unit:'1 kilo', price:1000, per:'1.000 ₺ / kg', svg:SVG.honeyFlower,
    desc:'Yayla çiçeklerinin polenlerinden gezgin arı kovanlarında üretilen klasik süzme çiçek balı.' },
  { id:'kestane-bali', cat:'bal', name:'Kestane Balı', unit:'1 kilo', price:2000, per:'2.000 ₺ / kg', svg:SVG.honeyChestnut,
    desc:'Karadeniz kestane ormanlarının özel balı. Koyu renkli, tok lezzetli ve mineral açısından zengin.' },
  { id:'koy-tavugu', cat:'et', name:'Köy Tavuğu', unit:'1 adet', price:1500, per:'1.500 ₺ / adet', svg:SVG.chicken,
    desc:'Serbest gezen, doğal yemle beslenmiş köy tavuğu. Et dokusu sıkı ve aromatik.' },
];

const CAT_LABELS = { yumurta:'Yumurta', sut:'Süt Ürünü', bal:'Bal', et:'Tavuk' };
const fmt = n => n.toLocaleString('tr-TR');

const grid = document.getElementById('productsGrid');

function renderProducts(filter = 'all') {
  const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state"><div class="icon">🌾</div>Bu kategoride şu an ürün bulunmuyor.</div>';
    return;
  }
  grid.innerHTML = filtered.map(p => `
    <article class="product-card reveal" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.name} detayları">
      <div class="product-illust">
        <span class="product-tag">${CAT_LABELS[p.cat]}</span>
        ${p.svg}
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-unit">${p.unit}</p>
        <div class="product-price-row">
          <span class="product-price">${fmt(p.price)} ₺</span>
          <span class="product-price-per">${p.per}</span>
        </div>
      </div>
    </article>
  `).join('');
  requestAnimationFrame(() => {
    grid.querySelectorAll('.product-card').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 40);
    });
  });
}

renderProducts();

document.querySelectorAll('.filter-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.filter-pill').forEach(p => {
      p.classList.remove('active');
      p.setAttribute('aria-selected', 'false');
    });
    pill.classList.add('active');
    pill.setAttribute('aria-selected', 'true');
    renderProducts(pill.dataset.cat);
  });
});

const modal = document.getElementById('productModal');
const modalHero = document.getElementById('modalHero');
const modalTitle = document.getElementById('modalTitle');
const modalEyebrow = document.getElementById('modalEyebrow');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalPricePer = document.getElementById('modalPricePer');
const modalWA = document.getElementById('modalWA');
let lastFocused = null;

function openProduct(p) {
  lastFocused = document.activeElement;
  modalHero.innerHTML = p.svg;
  modalTitle.textContent = p.name;
  modalEyebrow.textContent = CAT_LABELS[p.cat] + ' • Doğal Köy Ürünü';
  modalDesc.textContent = p.desc;
  modalPrice.textContent = fmt(p.price) + ' ₺';
  modalPricePer.textContent = p.per + ' • ' + p.unit;
  modalWA.href = `https://wa.me/905370587890?text=Merhaba, ${encodeURIComponent(p.name)} (${encodeURIComponent(p.unit)}) için sipariş vermek istiyorum.`;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

grid.addEventListener('click', e => {
  const card = e.target.closest('.product-card');
  if (!card) return;
  const p = products.find(x => x.id === card.dataset.id);
  if (p) openProduct(p);
});

grid.addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.product-card');
  if (!card) return;
  e.preventDefault();
  const p = products.find(x => x.id === card.dataset.id);
  if (p) openProduct(p);
});

document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});
