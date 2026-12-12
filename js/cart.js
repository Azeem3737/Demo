const Cart = {
  key: 'domino_cart_v1',
  items: [],

  load() {
    try { this.items = JSON.parse(localStorage.getItem(this.key)) || []; }
    catch { this.items = []; }
  },
  save() { localStorage.setItem(this.key, JSON.stringify(this.items)); this.render(); },

  add(item) {
    // item: {id, name, size, price, qty}
    const key = `${item.id}__${item.size || ''}`;
    const existing = this.items.find(i => i.key === key);
    if (existing) existing.qty += item.qty || 1;
    else this.items.push({ key, ...item, qty: item.qty || 1 });
    this.save();
    toast(`Added: ${item.name}${item.size ? ' ('+item.size+')' : ''}`);
  },

  remove(key) { this.items = this.items.filter(i => i.key !== key); this.save(); },

  updateQty(key, delta) {
    const it = this.items.find(i => i.key === key);
    if (!it) return;
    it.qty += delta;
    if (it.qty <= 0) this.items = this.items.filter(i => i.key !== key);
    this.save();
  },

  total() { return this.items.reduce((s,i) => s + i.price * i.qty, 0); },
  count() { return this.items.reduce((s,i) => s + i.qty, 0); },

  clear() { this.items = []; this.save(); },

  render() {
    const body = document.getElementById('cartBody');
    const totalEl = document.getElementById('cartTotal');
    const countEl = document.getElementById('cartCount');
    if (countEl) countEl.textContent = this.count();
    if (!body) return;

    if (this.items.length === 0) {
      body.innerHTML = `<div class="empty-cart"><p>🛒 Your cart is empty</p><button class="btn btn-primary" onclick="document.getElementById('cartDrawer').classList.remove('open');document.getElementById('cartOverlay').classList.remove('show')">Continue Shopping</button></div>`;
    } else {
      body.innerHTML = this.items.map(i => `
        <div class="cart-item">
          <div class="ci-info">
            <strong>${i.name}</strong>
            ${i.size ? `<span class="ci-size">${i.size}</span>` : ''}
            <span class="ci-price">Rs. ${i.price} × ${i.qty} = <b>Rs. ${i.price * i.qty}</b></span>
          </div>
          <div class="ci-controls">
            <button onclick="Cart.updateQty('${i.key}', -1)">−</button>
            <span>${i.qty}</span>
            <button onclick="Cart.updateQty('${i.key}', 1)">+</button>
            <button class="ci-remove" onclick="Cart.remove('${i.key}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `).join('');
    }
    if (totalEl) totalEl.textContent = `Rs. ${this.total()}`;
    const sum = document.getElementById('orderSummary');
    if (sum) {
      sum.innerHTML = `<h4>Order Summary</h4>` + this.items.map(i =>
        `<div class="os-row"><span>${i.name}${i.size ? ' ('+i.size+')':''} × ${i.qty}</span><span>Rs. ${i.price*i.qty}</span></div>`
      ).join('') + `<div class="os-row os-total"><span>Total</span><span>Rs. ${this.total()}</span></div>`;
    }
  }
};
Cart.load();
document.addEventListener('DOMContentLoaded', () => Cart.render());