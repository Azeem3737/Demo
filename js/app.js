// ---------- Helpers ----------
function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2200);
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

// ---------- Loader ----------
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 400);
});

// ---------- Navbar ----------
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('backTop').classList.toggle('show', window.scrollY > 400);
});
document.getElementById('backTop')?.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Categories ----------
function renderCategories() {
  const grid = document.getElementById('catGrid');
  const imgs = {
    'classic-pizza':'photo-1565299624946-b28f40a0ae38',
    'special-pizza':'photo-1574071318508-1cdbab80d002',
    'family-deals':'photo-1513104890138-7c749659a591',
    'burgers':'photo-1568901346375-23c9450c58cd',
    'rice':'photo-1512058564366-18510be2db19',
    'pasta':'photo-1621996346565-e3dbc646d9a9',
    'wraps':'photo-1626700051175-6818013e1d4f',
    'fries':'photo-1573080496219-bb080dd4f877',
    'shawarma':'photo-1529006557810-274b9b2fc783',
    'crispy-chicken':'photo-1562967914-608f82629710',
    'paratha-roll':'photo-1601050690597-df0568f70950',
    'dips':'photo-1472476443507-c7a5948772fc',
  };
  grid.innerHTML = CATEGORIES.map(c => `
    <a href="#menu" class="cat-card" data-cat="${c.id}">
      <img src="https://images.unsplash.com/${imgs[c.id]}?w=400&q=70" alt="${esc(c.name)}" loading="lazy">
      <div class="cat-label"><span>${c.emoji}</span>${esc(c.name)}</div>
    </a>`).join('');
  grid.querySelectorAll('.cat-card').forEach(el => el.addEventListener('click', () => {
    const map = {
      'classic-pizza':'classic','special-pizza':'special','family-deals':'family',
      'burgers':'burgers','rice':'rice','pasta':'pasta','wraps':'wraps','fries':'fries',
      'shawarma':'shawarma','crispy-chicken':'crispy','paratha-roll':'paratha','dips':'dips'
    };
    setTimeout(() => {
      const target = map[el.dataset.cat];
      if (target === 'family') document.getElementById('familyGrid')?.scrollIntoView({behavior:'smooth'});
      else if (target === 'burgers' || target === 'rice' || target === 'pasta' || target === 'wraps' || target === 'fries' || target === 'shawarma' || target === 'crispy' || target === 'paratha' || target === 'dips') {
        document.getElementById('filterSelect').value = target;
        applyFilter();
      } else {
        document.getElementById('pizzaGroups').scrollIntoView({behavior:'smooth'});
      }
    }, 100);
  }));
}

// ---------- Pizza Groups ----------
function renderPizzaGroups() {
  const wrap = document.getElementById('pizzaGroups');
  wrap.innerHTML = PIZZA_GROUPS.map(g => {
    const sizes = PIZZA_SIZES[g.key];
    return `
      <div class="pizza-block" data-group="${g.key}">
        <h3 class="block-title">${esc(g.title)}</h3>
        <div class="pizza-grid">
          ${g.flavours.map(f => `
            <div class="pizza-card">
              <div class="pc-head"><strong>${esc(f)}</strong></div>
              <div class="size-pills">
                ${sizes.map((s,i) => `<button class="size-pill" data-name="${esc(f)}" data-group="${g.key}" data-size="${esc(s.size)}" data-price="${s.price}">${esc(s.size)} · Rs. ${s.price}</button>`).join('')}
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }).join('');
  wrap.querySelectorAll('.size-pill').forEach(btn => btn.addEventListener('click', () => {
    Cart.add({ id: 'pizza-'+btn.dataset.name, name: btn.dataset.name, size: btn.dataset.size, price: +btn.dataset.price, qty: 1 });
  }));
}

// ---------- Simple items ----------
function simpleCard(item, category) {
  return `
    <div class="food-card" data-cat="${category}" data-name="${esc(item.name.toLowerCase())}">
      <div class="fc-body">
        <strong>${esc(item.name)}</strong>
        <div class="fc-bottom">
          <span class="price">Rs. ${item.price}</span>
          <button class="btn btn-primary btn-sm add-btn" data-id="${item.id}" data-name="${esc(item.name)}" data-price="${item.price}">Add</button>
        </div>
      </div>
    </div>`;
}

function renderSimpleItems() {
  const container = document.getElementById('simpleItems');
  const sections = [
    { key:'burgers', title:'Burgers', items:BURGERS },
    { key:'rice', title:'Rice', items:RICE },
    { key:'paratha', title:'Paratha Roll', items:PARATHA_ROLL },
    { key:'crispy', title:'Crispy Chicken', items:CRISPY_CHICKEN },
    { key:'wraps', title:'Wraps', items:WRAPS },
    { key:'shawarma', title:'Shawarma', items:SHAWARMA },
  ];
  let html = '';
  sections.forEach(s => {
    html += `<div class="simple-section" data-section="${s.key}"><h3 class="block-title">${s.title}</h3><div class="food-grid">${s.items.map(i => simpleCard(i, s.key)).join('')}</div></div>`;
  });
  // Pasta
  html += `<div class="simple-section" data-section="pasta"><h3 class="block-title">Pasta</h3><div class="food-grid">${PASTA.map(i => `
    <div class="food-card" data-cat="pasta" data-name="${esc(i.name.toLowerCase())}">
      <div class="fc-body"><strong>${esc(i.name)}</strong>
        <div class="size-pills small">${i.prices.map(p => `<button class="size-pill" data-name="${esc(i.name)}" data-size="${p.size}" data-price="${p.price}">${p.size} · Rs. ${p.price}</button>`).join('')}</div>
      </div>
    </div>`).join('')}</div></div>`;
  // Fries
  html += `<div class="simple-section" data-section="fries"><h3 class="block-title">Fries</h3><div class="food-grid">${FRIES.map(i => `
    <div class="food-card" data-cat="fries" data-name="${esc(i.name.toLowerCase())}">
      <div class="fc-body"><strong>${esc(i.name)}</strong>
        <div class="size-pills small">${i.prices.map(p => `<button class="size-pill" data-name="${esc(i.name)}" data-size="${p.size}" data-price="${p.price}">${p.size} · Rs. ${p.price}</button>`).join('')}</div>
      </div>
    </div>`).join('')}</div></div>`;
  // Dips
  html += `<div class="simple-section" data-section="dips"><h3 class="block-title">Dips & Sauces</h3><div class="food-grid">${DIPS.map(i => simpleCard(i, 'dips')).join('')}</div></div>`;

  container.innerHTML = html;

  // Bind simple add buttons
  container.querySelectorAll('.add-btn').forEach(btn => btn.addEventListener('click', () => {
    Cart.add({ id: btn.dataset.id, name: btn.dataset.name, size:'', price: +btn.dataset.price, qty: 1 });
  }));
  // Bind size pills (pasta, fries)
  container.querySelectorAll('.size-pill').forEach(btn => btn.addEventListener('click', () => {
    Cart.add({ id: 'item-'+btn.dataset.name, name: btn.dataset.name, size: btn.dataset.size, price: +btn.dataset.price, qty: 1 });
  }));
}

// ---------- Deals rendering ----------
function renderDeals(elId, list, imgSeed) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.innerHTML = list.map(d => `
    <div class="deal-card">
      <div class="deal-img"><img src="https://images.unsplash.com/${imgSeed}?w=400&q=70" alt="${esc(d.name)}" loading="lazy"><span class="deal-badge">${esc(d.name)}</span></div>
      <div class="deal-body">
        <ul class="deal-items">${d.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
        <div class="deal-bottom">
          <span class="price">Rs. ${d.price}</span>
          <button class="btn btn-primary btn-sm add-deal" data-id="${d.id}" data-name="${esc(d.name)}" data-price="${d.price}">Add to Cart</button>
        </div>
      </div>
    </div>`).join('');
  el.querySelectorAll('.add-deal').forEach(b => b.addEventListener('click', () => {
    Cart.add({ id: b.dataset.id, name: b.dataset.name, size:'', price: +b.dataset.price, qty: 1 });
  }));
}

// ---------- Search & Filter ----------
function applyFilter() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const cat = document.getElementById('filterSelect').value;
  document.querySelectorAll('.food-card, .pizza-card, .deal-card, .simple-section, .pizza-block').forEach(el => el.style.display = '');
  // Filter simple cards
  document.querySelectorAll('.food-card').forEach(card => {
    const name = card.dataset.name || '';
    const cardCat = card.dataset.cat || '';
    const okQ = !q || name.includes(q);
    const okC = cat === 'all' || cardCat === cat;
    card.style.display = okQ && okC ? '' : 'none';
  });
  // Filter simple sections (hide if empty)
  document.querySelectorAll('.simple-section').forEach(sec => {
    const visible = [...sec.querySelectorAll('.food-card')].some(c => c.style.display !== 'none');
    sec.style.display = visible ? '' : 'none';
  });
  // Filter pizza blocks
  document.querySelectorAll('.pizza-block').forEach(block => {
    const visible = [...block.querySelectorAll('.pizza-card')].some(c => {
      const t = c.querySelector('strong').textContent.toLowerCase();
      return !q || t.includes(q);
    });
    block.style.display = visible && (cat === 'all' || cat === 'pizza') ? '' : 'none';
    block.querySelectorAll('.pizza-card').forEach(c => {
      const t = c.querySelector('strong').textContent.toLowerCase();
      c.style.display = (!q || t.includes(q)) ? '' : 'none';
    });
  });
  // Deals (search only)
  document.querySelectorAll('.deal-card').forEach(card => {
    const t = card.textContent.toLowerCase();
    card.style.display = !q || t.includes(q) ? '' : 'none';
  });
}
document.getElementById('searchInput')?.addEventListener('input', applyFilter);
document.getElementById('filterSelect')?.addEventListener('change', applyFilter);

// ---------- Cart drawer ----------
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
function openCart(){ cartDrawer.classList.add('open'); cartOverlay.classList.add('show'); }
function closeCart(){ cartDrawer.classList.remove('open'); cartOverlay.classList.remove('show'); }
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ---------- Checkout ----------
document.getElementById('checkoutBtn').addEventListener('click', (e) => {
  e.preventDefault();
  if (Cart.items.length === 0) { toast('Cart is empty'); return; }
  closeCart();
  document.getElementById('checkoutModal').classList.add('open');
  Cart.render();
});
document.getElementById('closeCheckout').addEventListener('click', () => {
  document.getElementById('checkoutModal').classList.remove('open');
});

document.getElementById('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (Cart.items.length === 0) { toast('Cart is empty'); return; }
  const f = e.target;
  const data = {
    name: f.name.value.trim(),
    phone: f.phone.value.trim(),
    alt: f.alt.value.trim(),
    address: f.address.value.trim(),
    orderType: f.orderType.value,
    payment: f.payment.value,
    notes: f.notes.value.trim(),
  };
  if (!data.name || !data.phone || !data.address) { toast('Please fill required fields'); return; }

  let msg = `🍕 *NEW ORDER — Domino Pizza & Fast Food*\n\n`;
  msg += `*Customer:* ${data.name}\n*Phone:* ${data.phone}\n`;
  if (data.alt) msg += `*Alt Phone:* ${data.alt}\n`;
  msg += `*Order Type:* ${data.orderType}\n*Payment:* ${data.payment}\n`;
  msg += `*Address:* ${data.address}\n`;
  if (data.notes) msg += `*Notes:* ${data.notes}\n`;
  msg += `\n*— ITEMS —*\n`;
  Cart.items.forEach(i => {
    msg += `• ${i.name}${i.size ? ' ('+i.size+')':''} × ${i.qty} = Rs. ${i.price*i.qty}\n`;
  });
  msg += `\n*TOTAL: Rs. ${Cart.total()}*\n\n`;
  msg += `Please confirm my order. Thank you!`;

  const url = `https://wa.me/923467122697?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  toast('Opening WhatsApp... Please send the message to confirm.');
});

// ---------- Contact form ----------
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  toast('Thanks! We will contact you soon.');
  f.reset();
});

// ---------- Init ----------
renderCategories();
renderPizzaGroups();
renderSimpleItems();
renderDeals('dealGrid', DEALS, 'photo-1513104890138-7c749659a591');
renderDeals('happyGrid', HAPPY_DEALS, 'photo-1574071318508-1cdbab80d002');
renderDeals('studentGrid', STUDENT_DEALS, 'photo-1565299624946-b28f40a0ae38');
renderDeals('familyGrid', FAMILY_DEALS, 'photo-1513104890138-7c749659a591');
Cart.render();