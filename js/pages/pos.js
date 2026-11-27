// KedaiPay Point of Sale (POS) & Payment Simulation Component
const POSPage = {
  activeCategory: 'all',
  searchQuery: '',

  // Shared filtering + product grid rendering so search/category changes do not
  // re-render the whole page (which would steal focus from the search input).
  getFilteredProducts(state) {
    const activeProducts = state.products.filter(p => p.active !== false);
    let filteredProducts = activeProducts;
    if (this.activeCategory !== 'all') {
      filteredProducts = filteredProducts.filter(p => p.category === this.activeCategory);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }
    return filteredProducts;
  },

  renderProductGrid(filteredProducts, threshold) {
    if (filteredProducts.length === 0) {
      return `
        <div class="card" style="padding: 3rem 1.5rem; text-align: center; color: #6B7280;">
          <div style="font-size: 2.25rem; margin-bottom: 0.5rem;">☕</div>
          <h4 style="font-size: 1.05rem; font-weight: 700; color: #111827;">Menu tidak ditemukan</h4>
          <p style="font-size: 0.85rem; margin-top: 0.25rem;">Coba ubah kata kunci pencarian atau pilih kategori Semua Menu.</p>
          <button type="button" onclick="window.POSPage.resetFilters()" class="btn btn-secondary btn-sm" style="margin-top: 1rem;">
            Reset Pencarian
          </button>
        </div>
      `;
    }

    return `
      <div class="pos-products-grid">
        ${filteredProducts.map(prod => {
          const isOutOfStock = prod.stock <= 0;
          const isLowStock = prod.stock > 0 && prod.stock < threshold;

          return `
            <div class="card" style="overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; border-radius: 14px; ${isOutOfStock ? 'opacity: 0.65;' : ''}">
              <div style="position: relative; height: 118px; overflow: hidden; background: #F3F4F6;">
                <img src="${prod.image}" alt="${prod.name}" style="width: 100%; height: 100%; object-fit: cover;" loading="lazy" />
                <div style="position: absolute; top: 8px; right: 8px;">
                  ${isOutOfStock ? `
                    <span class="badge badge-danger" style="font-size: 0.65rem;">Habis</span>
                  ` : isLowStock ? `
                    <span class="badge badge-warning" style="font-size: 0.65rem;">Sisa ${prod.stock}</span>
                  ` : `
                    <span class="badge badge-success" style="font-size: 0.65rem;">${prod.stock} ${prod.unit || 'unit'}</span>
                  `}
                </div>
              </div>

              <div style="padding: 0.8rem; display: flex; flex-direction: column; flex: 1; justify-content: space-between;">
                <div>
                  <div style="font-size: 0.68rem; font-weight: 600; color: #6B7280; text-transform: uppercase;">${prod.category}</div>
                  <h4 style="font-size: 0.875rem; font-weight: 700; color: #111827; line-height: 1.3; margin: 2px 0 6px;">
                    ${prod.name}
                  </h4>
                </div>

                <div style="margin-top: 0.45rem; display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
                  <div style="font-size: 0.9rem; font-weight: 800; color: #0F766E;">
                    ${window.formatIDR(prod.price)}
                  </div>

                  <button type="button"
                          onclick="window.store.addToCart('${prod.id}')"
                          ${isOutOfStock ? 'disabled' : ''}
                          class="btn ${isOutOfStock ? 'btn-secondary' : 'btn-primary'} btn-sm"
                          style="min-height: 32px; width: 32px; padding: 0; border-radius: 8px;"
                          title="${isOutOfStock ? 'Stok habis' : 'Tambah ke keranjang'}"
                          aria-label="Tambah ${prod.name}">
                    ${window.Icons.plus('w-4 h-4')}
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  refreshProductList() {
    const state = window.store.state;
    const filtered = this.getFilteredProducts(state);
    const threshold = Number(state.cafeInfo?.lowStockThreshold) || 15;
    const grid = document.getElementById('pos-products-container');
    const count = document.getElementById('pos-products-count');
    const clearWrap = document.getElementById('pos-search-clear-wrap');

    if (grid) grid.innerHTML = this.renderProductGrid(filtered, threshold);
    if (count) count.textContent = filtered.length;
    if (clearWrap) {
      clearWrap.innerHTML = this.searchQuery ? `
        <button type="button" onclick="window.POSPage.resetFilters()" aria-label="Hapus pencarian" style="position: absolute; right: 0.65rem; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #6B7280; display: flex;">
          ${window.Icons.x('w-4 h-4')}
        </button>
      ` : '';
    }
  },

  render(state) {
    const calc = window.store.getCartCalculations();
    const { itemCount, distinctCount, subtotal, discount, tax, taxRate, serviceCharge, serviceRate, total } = calc;
    const categories = window.InitialData.categories;

    const activeProducts = state.products.filter(p => p.active !== false);
    const filteredProducts = this.getFilteredProducts(state);
    const threshold = Number(state.cafeInfo?.lowStockThreshold) || 15;

    return `
      <div class="page-wrapper" style="padding-top: 1rem; max-width: 100%;">
        <div class="pos-layout">
          <!-- 1. Left Column: Categories Navigation -->
          <div class="card" style="padding: 1rem 0.75rem; display: flex; flex-direction: column; gap: 0.4rem; height: 100%; overflow-y: auto;">
            <div style="padding: 0 0.5rem 0.5rem; border-bottom: 1px solid #E5E7EB; margin-bottom: 0.35rem;">
              <span style="font-size: 0.72rem; font-weight: 700; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">Kategori Menu</span>
            </div>

            ${categories.map(cat => {
              const isActive = this.activeCategory === cat.id;
              const iconSvg = window.Icons[cat.icon] ? window.Icons[cat.icon]('w-4 h-4') : window.Icons.coffee('w-4 h-4');
              const count = cat.id === 'all' ? activeProducts.length : activeProducts.filter(p => p.category === cat.id).length;

              return `
                <button type="button"
                        onclick="window.POSPage.setCategory('${cat.id}')" 
                        data-pos-category="${cat.id}"
                        class="btn btn-sm pos-category-btn" 
                        style="justify-content: space-between; min-height: 40px; padding: 0.5rem 0.75rem; border-radius: 10px; font-weight: 600; font-size: 0.85rem; ${isActive ? 'background: #0F766E; color: #FFFFFF;' : 'background: transparent; color: #374151;'}">
                  <div style="display: flex; align-items: center; gap: 0.55rem;">
                    <span>${iconSvg}</span>
                    <span>${cat.name}</span>
                  </div>
                  <span style="font-size: 0.72rem; padding: 2px 7px; border-radius: 9999px; ${isActive ? 'background: rgba(255,255,255,0.22); color: #FFFFFF;' : 'background: #F3F4F6; color: #6B7280;'}">
                    ${count}
                  </span>
                </button>
              `;
            }).join('')}

            <!-- Quick Table Status -->
            <div style="margin-top: auto; padding: 0.85rem; background: #F9FAFB; border-radius: 10px; border: 1px solid #E5E7EB;">
              <div style="font-size: 0.72rem; color: #6B7280; font-weight: 600; margin-bottom: 0.25rem;">Kapasitas Meja Cafe</div>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.8rem; font-weight: 700; color: #111827;">${state.cafeInfo.tableCount || 24} Meja</span>
                <span class="badge badge-success" style="font-size: 0.65rem;">Siap Pakai</span>
              </div>
            </div>
          </div>

          <!-- 2. Center Column: Search & Product Cards Grid -->
          <div style="display: flex; flex-direction: column; gap: 0.875rem; height: 100%; min-width: 0; overflow: hidden;">
            <!-- Search Bar -->
            <div class="card" style="padding: 0.75rem 1rem; display: flex; align-items: center; justify-content: space-between; gap: 0.875rem; flex-wrap: wrap;">
              <div style="position: relative; flex: 1 1 0; min-width: 0;">
                <input type="text" 
                       id="pos-search-input" 
                       value="${this.searchQuery}" 
                       oninput="window.POSPage.handleSearch(this.value)" 
                       placeholder="Cari nama kopi, makanan, atau SKU..." 
                       aria-label="Cari menu POS"
                       class="form-input" 
                       style="padding-left: 2.35rem; background: #F9FAFB;" />
                <span style="position: absolute; left: 0.75rem; top: 50%; transform: translateY(-50%); color: #9CA3AF; display: flex;">
                  ${window.Icons.search('w-4 h-4')}
                </span>
                <span id="pos-search-clear-wrap">${this.searchQuery ? `
                  <button type="button" onclick="window.POSPage.resetFilters()" aria-label="Hapus pencarian" style="position: absolute; right: 0.65rem; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #6B7280; display: flex;">
                    ${window.Icons.x('w-4 h-4')}
                  </button>
                ` : ''}</span>
              </div>

              <div style="font-size: 0.8rem; color: #6B7280; font-weight: 500; white-space: nowrap;">
                Menampilkan <strong id="pos-products-count">${filteredProducts.length}</strong> menu
              </div>
            </div>

            <!-- Products Grid -->
            <div id="pos-products-container" style="flex: 1; overflow-y: auto; padding-right: 0.25rem;">
              ${this.renderProductGrid(filteredProducts, threshold)}
            </div>
          </div>

          <!-- 3. Right Column: Shopping Cart & Checkout -->
          <div id="pos-cart-panel" class="card" style="display: flex; flex-direction: column; height: 100%; overflow: hidden; border-radius: 16px; border: 1.5px solid #0F766E;">
            <!-- Cart Header -->
            <div style="padding: 0.9rem 1.15rem; background: #F8FAF9; border-bottom: 1px solid #E5E7EB; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <h3 style="font-size: 1rem; font-weight: 800; color: #111827; display: flex; align-items: center; gap: 0.4rem;">
                  ${window.Icons.cart('w-4 h-4')}
                  <span>Pesanan Kasir</span>
                </h3>
                <span style="font-size: 0.75rem; color: #6B7280;">${itemCount} item • ${distinctCount} menu berbeda</span>
              </div>

              ${state.cart.length > 0 ? `
                <button type="button" onclick="window.POSPage.confirmClearCart()" class="btn btn-danger btn-sm" style="min-height: 30px; font-size: 0.72rem; padding: 0.2rem 0.6rem;">
                  Kosongkan
                </button>
              ` : ''}
            </div>

            <!-- Order Type, Table & CRM Customer Selector -->
            <div style="padding: 0.7rem 1.15rem; border-bottom: 1px solid #F3F4F6; background: #FFFFFF; display: flex; flex-direction: column; gap: 0.5rem;">
              <div style="display: grid; grid-template-columns: 1fr 115px; gap: 0.5rem;">
                <div>
                  <label for="pos-table-select" style="font-size: 0.68rem; font-weight: 600; color: #6B7280; display: block; margin-bottom: 2px;">Meja / Lokasi:</label>
                  <select id="pos-table-select" class="form-select" style="min-height: 34px; padding: 0.25rem 0.5rem; font-size: 0.8rem;" onchange="window.store.state.posCustomer = this.value; window.store.persist();">
                    <option value="Meja 01" ${state.posCustomer === 'Meja 01' ? 'selected' : ''}>Meja 01 (Indoor)</option>
                    <option value="Meja 02" ${state.posCustomer === 'Meja 02' ? 'selected' : ''}>Meja 02 (Indoor)</option>
                    <option value="Meja 03" ${state.posCustomer === 'Meja 03' ? 'selected' : ''}>Meja 03 (Smoking)</option>
                    <option value="Meja 04" ${state.posCustomer === 'Meja 04' ? 'selected' : ''}>Meja 04 (Garden)</option>
                    <option value="Meja 12" ${state.posCustomer === 'Meja 12' ? 'selected' : ''}>Meja 12 (WFC)</option>
                    <option value="Take Away" ${state.posCustomer === 'Take Away' ? 'selected' : ''}>Take Away</option>
                    <option value="Ojol" ${state.posCustomer === 'Ojol' ? 'selected' : ''}>GoFood / GrabFood</option>
                  </select>
                </div>

                <div>
                  <label for="pos-order-type" style="font-size: 0.68rem; font-weight: 600; color: #6B7280; display: block; margin-bottom: 2px;">Tipe Order:</label>
                  <select id="pos-order-type" class="form-select" style="min-height: 34px; padding: 0.25rem 0.5rem; font-size: 0.8rem;" onchange="window.store.state.posOrderType = this.value; window.store.persist();">
                    <option value="Dine In" ${state.posOrderType === 'Dine In' ? 'selected' : ''}>Dine In</option>
                    <option value="Take Away" ${state.posOrderType === 'Take Away' ? 'selected' : ''}>Take Away</option>
                    <option value="Delivery / Ojol" ${state.posOrderType === 'Delivery / Ojol' ? 'selected' : ''}>Delivery</option>
                  </select>
                </div>
              </div>

              <div>
                <label for="pos-crm-cust" style="font-size: 0.68rem; font-weight: 600; color: #6B7280; display: block; margin-bottom: 2px;">Member Pelanggan (Opsional - Loyalty Stamp):</label>
                <select id="pos-crm-cust" class="form-select" style="min-height: 34px; padding: 0.25rem 0.5rem; font-size: 0.8rem;" onchange="window.store.state.posCustomerId = this.value; window.store.persist();">
                  <option value="">Pelanggan Umum (Walk-in)</option>
                  ${state.customers.map(c => `
                    <option value="${c.id}" ${state.posCustomerId === c.id ? 'selected' : ''}>${c.name} (${c.segment} • ${c.stamps}/${state.cafeInfo.loyaltyTarget || 9} stamp)</option>
                  `).join('')}
                </select>
              </div>
            </div>

            <!-- Cart Items List -->
            <div style="flex: 1; overflow-y: auto; padding: 0.75rem 1.15rem; display: flex; flex-direction: column; gap: 0.65rem; min-height: 140px;">
              ${state.cart.length === 0 ? `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; color: #9CA3AF; padding: 1.5rem 1rem;">
                  <div style="font-size: 2rem; margin-bottom: 0.35rem;">🛒</div>
                  <div style="font-weight: 600; font-size: 0.9rem; color: #4B5563;">Keranjang masih kosong</div>
                  <div style="font-size: 0.75rem; margin-top: 0.2rem;">Pilih menu di sebelah kiri untuk memulai pesanan.</div>
                </div>
              ` : `
                ${state.cart.map(item => `
                  <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding-bottom: 0.6rem; border-bottom: 1px solid #F3F4F6;">
                    <div style="flex: 1; min-width: 0;">
                      <div style="font-weight: 700; font-size: 0.84rem; color: #111827; line-height: 1.25;">${item.product.name}</div>
                      <div style="font-size: 0.74rem; color: #0F766E; font-weight: 600; margin-top: 2px;">
                        ${item.qty} × ${window.formatIDR(item.product.price)}
                      </div>
                    </div>

                    <div style="display: flex; align-items: center; gap: 0.25rem; flex-shrink: 0;">
                      <button type="button" onclick="window.store.updateCartQty('${item.product.id}', -1)" 
                              class="btn btn-secondary btn-sm" 
                              aria-label="Kurangi ${item.product.name}"
                              style="width: 26px; min-height: 26px; padding: 0; border-radius: 6px;">-</button>
                      <span style="font-weight: 700; font-size: 0.85rem; min-width: 22px; text-align: center;">${item.qty}</span>
                      <button type="button" onclick="window.store.updateCartQty('${item.product.id}', 1)" 
                              class="btn btn-secondary btn-sm" 
                              aria-label="Tambah ${item.product.name}"
                              style="width: 26px; min-height: 26px; padding: 0; border-radius: 6px;">+</button>
                    </div>

                    <div style="min-width: 72px; text-align: right; font-weight: 700; font-size: 0.84rem; color: #111827;">
                      ${window.formatIDR(item.product.price * item.qty)}
                    </div>

                    <button type="button" onclick="window.store.removeFromCart('${item.product.id}')" title="Hapus item" aria-label="Hapus ${item.product.name}" style="background: none; border: none; color: #9CA3AF; cursor: pointer; padding: 2px; display: flex;">
                      ${window.Icons.trash('w-3.5 h-3.5')}
                    </button>
                  </div>
                `).join('')}
              `}
            </div>

            <!-- Order Notes & Discount -->
            <div style="padding: 0.55rem 1.15rem; background: #FAFAFA; border-top: 1px solid #F3F4F6; display: flex; flex-direction: column; gap: 0.4rem;">
              <input type="text" 
                     placeholder="Catatan pesanan (misal: less ice, gula pisah)..." 
                     value="${state.posNotes || ''}" 
                     oninput="window.store.state.posNotes = this.value; window.store.persist();"
                     class="form-input" 
                     style="min-height: 34px; font-size: 0.75rem; padding: 0.3rem 0.6rem;" />
              <div style="display: flex; align-items: center; gap: 0.5rem;">
                <label for="pos-discount-input" style="font-size: 0.72rem; color: #6B7280; font-weight: 600; white-space: nowrap;">Diskon (Rp):</label>
                <input type="number" 
                       id="pos-discount-input"
                       min="0"
                       step="1000"
                       value="${discount || ''}"
                       placeholder="0"
                       onchange="window.store.setDiscount(this.value)"
                       class="form-input"
                       style="min-height: 32px; font-size: 0.75rem; padding: 0.2rem 0.5rem;" />
              </div>
            </div>

            <!-- Bill Breakdown Calculations -->
            <div style="padding: 0.85rem 1.15rem; background: #FFFFFF; border-top: 1px solid #E5E7EB;">
              <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: #4B5563; margin-bottom: 3px;">
                <span>Subtotal (${itemCount} item)</span>
                <span style="font-weight: 600;">${window.formatIDR(subtotal)}</span>
              </div>
              ${discount > 0 ? `
                <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: #16A34A; margin-bottom: 3px;">
                  <span>Diskon / Promo</span>
                  <span style="font-weight: 600;">-${window.formatIDR(discount)}</span>
                </div>
              ` : ''}
              <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: #4B5563; margin-bottom: 3px;">
                <span>Pajak PB1 (${Math.round(taxRate * 100)}%)</span>
                <span style="font-weight: 600;">${window.formatIDR(tax)}</span>
              </div>
              ${serviceCharge > 0 ? `
                <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: #4B5563; margin-bottom: 3px;">
                  <span>Service Charge (${Math.round(serviceRate * 100)}%)</span>
                  <span style="font-weight: 600;">${window.formatIDR(serviceCharge)}</span>
                </div>
              ` : ''}
              <div style="display: flex; justify-content: space-between; font-size: 1.075rem; font-weight: 800; color: #111827; margin-top: 0.45rem; padding-top: 0.45rem; border-top: 1px dashed #D1D5DB;">
                <span>Total Bayar</span>
                <span style="color: #0F766E;">${window.formatIDR(total)}</span>
              </div>
            </div>

            <!-- Payment Method Selector -->
            <div style="padding: 0.65rem 1.15rem; background: #F8FAF9; border-top: 1px solid #E5E7EB;">
              <div style="font-size: 0.68rem; font-weight: 700; color: #6B7280; text-transform: uppercase; margin-bottom: 0.35rem;">Metode Pembayaran:</div>
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.35rem;">
                ${[
                  { id: 'QRIS', label: 'QRIS' },
                  { id: 'Cash', label: 'Cash' },
                  { id: 'E-Wallet', label: 'E-Wallet' },
                  { id: 'Transfer Bank', label: 'Transfer' }
                ].map(m => `
                  <button type="button"
                          onclick="window.POSPage.setPaymentMethod('${m.id}')" 
                          class="btn btn-sm" 
                          style="min-height: 34px; font-size: 0.74rem; padding: 0.25rem; font-weight: 700; ${state.posPaymentMethod === m.id ? 'background: #0F766E; color: white;' : 'background: white; border: 1px solid #D1D5DB; color: #374151;'}">
                    ${m.label}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Checkout Action Button -->
            <div style="padding: 0.85rem 1.15rem; background: #FFFFFF;">
              <button type="button"
                      onclick="window.POSPage.openCheckoutModal()" 
                      ${state.cart.length === 0 || total <= 0 ? 'disabled' : ''} 
                      class="btn btn-primary" 
                      style="width: 100%; min-height: 44px; font-weight: 700; font-size: 0.95rem;">
                <span>Bayar Sekarang (${window.formatIDR(total)})</span>
                ${window.Icons.arrowRight('w-4 h-4')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile Sticky Cart Summary Bar -->
      <div class="pos-mobile-cart-bar no-print" style="position: fixed; bottom: 0; left: 0; right: 0; background: #134E4A; color: white; padding: 0.75rem 1rem; z-index: 35; justify-content: space-between; align-items: center; box-shadow: 0 -4px 14px rgba(0,0,0,0.15);">
        <div>
          <div style="font-size: 0.72rem; color: #A7F3D0;">${itemCount} item • ${state.posPaymentMethod}</div>
          <div style="font-weight: 800; font-size: 1.05rem;">${window.formatIDR(total)}</div>
        </div>
        <div style="display: flex; gap: 0.5rem;">
          <button type="button" onclick="document.getElementById('pos-cart-panel').scrollIntoView({behavior:'smooth'});" class="btn btn-secondary btn-sm">Lihat Keranjang</button>
          <button type="button" onclick="window.POSPage.openCheckoutModal()" ${state.cart.length === 0 || total <= 0 ? 'disabled' : ''} class="btn btn-accent btn-sm">Bayar</button>
        </div>
      </div>

      <!-- Checkout Modal Container -->
      <div id="pos-modal-root"></div>
    `;
  },

  setCategory(catId) {
    this.activeCategory = catId;
    const buttons = document.querySelectorAll('.pos-category-btn');
    buttons.forEach(btn => {
      const isActive = btn.getAttribute('data-pos-category') === catId;
      btn.style.background = isActive ? '#0F766E' : 'transparent';
      btn.style.color = isActive ? '#FFFFFF' : '#374151';
      const badge = btn.querySelector('span:last-child');
      if (badge) {
        badge.style.background = isActive ? 'rgba(255,255,255,0.22)' : '#F3F4F6';
        badge.style.color = isActive ? '#FFFFFF' : '#6B7280';
      }
    });
    this.refreshProductList();
  },

  handleSearch(query) {
    this.searchQuery = query;
    this.refreshProductList();
    const input = document.getElementById('pos-search-input');
    if (input && document.activeElement !== input) input.focus();
  },

  resetFilters() {
    this.activeCategory = 'all';
    this.searchQuery = '';
    const input = document.getElementById('pos-search-input');
    if (input) input.value = '';
    this.setCategory('all');
  },

  confirmClearCart() {
    if (window.store.state.cart.length === 0) return;
    if (confirm('Kosongkan seluruh pesanan kasir? Tindakan ini tidak dapat dibatalkan.')) {
      window.store.clearCart();
    }
  },

  setPaymentMethod(method) {
    window.store.state.posPaymentMethod = method;
    window.store.persist();
    window.renderApp();
  },

  openCheckoutModal() {
    const state = window.store.state;
    const { itemCount, subtotal, discount, tax, total } = window.store.getCartCalculations();
    if (state.cart.length === 0) return;
    if (total <= 0) {
      window.store.showToast('Total bayar tidak valid. Kurangi diskon sebelum melanjutkan.', 'danger');
      return;
    }

    const modalRoot = document.getElementById('pos-modal-root');
    if (!modalRoot) return;

    const method = state.posPaymentMethod || 'QRIS';

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="checkout-modal-overlay">
        <div class="modal-dialog" style="max-width: 500px;">
          <div style="padding: 1.15rem 1.5rem; background: #134E4A; color: white; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 800; font-size: 1.05rem;">Konfirmasi Pembayaran Kasir</span>
            <button type="button" onclick="document.getElementById('checkout-modal-overlay').remove()" style="background: none; border: none; color: white; cursor: pointer;" aria-label="Tutup">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <div style="padding: 1.35rem 1.5rem; overflow-y: auto;">
            <!-- Order summary -->
            <div style="background: #F9FAFB; border-radius: 12px; padding: 1rem; margin-bottom: 1.15rem; border: 1px solid #E5E7EB;">
              <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; color: #6B7280; margin-bottom: 4px;">
                <span>Pelanggan / Meja:</span>
                <span style="font-weight: 700; color: #111827;">${state.posCustomer} (${state.posOrderType})</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; color: #6B7280; margin-bottom: 4px;">
                <span>Rincian:</span>
                <span>${itemCount} item • Subtotal ${window.formatIDR(subtotal)}${discount > 0 ? ` • Diskon -${window.formatIDR(discount)}` : ''} • PB1 ${window.formatIDR(tax)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 1.125rem; font-weight: 800; color: #111827; margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px dashed #D1D5DB;">
                <span>Total Harus Dibayar</span>
                <span style="color: #0F766E;">${window.formatIDR(total)}</span>
              </div>
            </div>

            <!-- Payment Mode Interface -->
            ${method === 'QRIS' ? `
              <div style="text-align: center; margin-bottom: 1.15rem;">
                <div style="font-size: 0.8125rem; font-weight: 700; color: #134E4A; margin-bottom: 0.65rem;">
                  Pindai QRIS Standar Bank Indonesia (${window.formatIDR(total)})
                </div>
                <div class="qris-box">
                  <div style="font-weight: 800; font-size: 0.9rem; letter-spacing: 0.1em; margin-bottom: 0.45rem; color: #DC2626;">QRIS</div>
                  <div style="width: 155px; height: 155px; margin: 0 auto; background: #000000; padding: 10px; border-radius: 8px;">
                    <svg viewBox="0 0 100 100" style="width: 100%; height: 100%; fill: white;">
                      <rect x="0" y="0" width="30" height="30" fill="white" />
                      <rect x="5" y="5" width="20" height="20" fill="black" />
                      <rect x="10" y="10" width="10" height="10" fill="white" />
                      <rect x="70" y="0" width="30" height="30" fill="white" />
                      <rect x="75" y="5" width="20" height="20" fill="black" />
                      <rect x="80" y="10" width="10" height="10" fill="white" />
                      <rect x="0" y="70" width="30" height="30" fill="white" />
                      <rect x="5" y="75" width="20" height="20" fill="black" />
                      <rect x="10" y="80" width="10" height="10" fill="white" />
                      <circle cx="50" cy="50" r="10" fill="white" />
                      <rect x="35" y="20" width="10" height="20" fill="white" />
                      <rect x="55" y="60" width="20" height="10" fill="white" />
                      <rect x="40" y="75" width="15" height="15" fill="white" />
                    </svg>
                  </div>
                  <div style="font-size: 0.75rem; font-weight: 700; color: #111827; margin-top: 0.5rem;">${state.cafeInfo.name}</div>
                  <div style="font-size: 0.65rem; color: #6B7280;">NMID: ${state.paymentConfig.qrisNmid}</div>
                </div>
                <div style="font-size: 0.75rem; color: #16A34A; font-weight: 600; margin-top: 0.65rem;">
                  Menunggu konfirmasi pembayaran dari GoPay, OVO, DANA, atau Mobile Banking...
                </div>
              </div>
            ` : method === 'Cash' ? `
              <div style="margin-bottom: 1.15rem;">
                <label for="cash-tender-input" style="font-size: 0.8125rem; font-weight: 700; color: #374151; display: block; margin-bottom: 0.45rem;">Nominal Uang Tunai Diterima (Rp):</label>
                <input type="number" 
                       id="cash-tender-input" 
                       value="${total}" 
                       min="0"
                       class="form-input" 
                       style="font-size: 1.15rem; font-weight: 800; color: #0F766E;" 
                       oninput="window.POSPage.calcChange(${total})" />
                
                <div style="display: flex; gap: 0.45rem; margin-top: 0.5rem;">
                  <button type="button" onclick="document.getElementById('cash-tender-input').value = ${total}; window.POSPage.calcChange(${total});" class="btn btn-secondary btn-sm" style="flex: 1;">Uang Pas</button>
                  <button type="button" onclick="document.getElementById('cash-tender-input').value = 50000; window.POSPage.calcChange(${total});" class="btn btn-secondary btn-sm" style="flex: 1;">Rp 50.000</button>
                  <button type="button" onclick="document.getElementById('cash-tender-input').value = 100000; window.POSPage.calcChange(${total});" class="btn btn-secondary btn-sm" style="flex: 1;">Rp 100.000</button>
                </div>

                <div id="cash-error-msg" style="display: none; margin-top: 0.6rem; padding: 0.5rem 0.75rem; background: #FEE2E2; color: #B91C1C; border-radius: 8px; font-size: 0.8rem; font-weight: 600;">
                  Nominal uang tunai kurang dari total tagihan!
                </div>

                <div style="margin-top: 0.75rem; padding: 0.7rem 1rem; background: #ECFCCB; border-radius: 8px; border: 1px solid #A3D977; display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-size: 0.8125rem; font-weight: 700; color: #134E4A;">Uang Kembalian:</span>
                  <span style="font-size: 1.1rem; font-weight: 800; color: #134E4A;" id="cash-change-amount">Rp 0</span>
                </div>
              </div>
            ` : `
              <div style="background: #F9FAFB; padding: 1.15rem; border-radius: 12px; margin-bottom: 1.15rem; text-align: center; border: 1px solid #E5E7EB;">
                <div style="font-size: 1.75rem; margin-bottom: 0.35rem;">💳</div>
                <div style="font-weight: 700; color: #111827; font-size: 0.9375rem;">Pembayaran Digital: ${method}</div>
                <p style="font-size: 0.8rem; color: #6B7280; margin-top: 0.25rem;">
                  Pastikan notifikasi masuk atau approval code di mesin EDC/aplikasi sudah sesuai nominal <strong>${window.formatIDR(total)}</strong>.
                </p>
              </div>
            `}

            <div id="payment-fail-banner" style="display: none; margin-bottom: 1rem; padding: 0.75rem; background: #FEE2E2; border: 1px solid #FCA5A5; border-radius: 8px; color: #991B1B; font-size: 0.8rem; font-weight: 600;">
              ⚠️ Simulasi Pembayaran Gagal: Koneksi ke penyedia pembayaran terputus atau saldo pelanggan tidak mencukupi. Silakan coba lagi atau ganti metode bayar.
            </div>

            <div style="font-size: 0.72rem; color: #6B7280; background: #F3F4F6; padding: 0.5rem 0.75rem; border-radius: 6px; margin-bottom: 1rem;">
              ℹ️ <em>Simulasi Pembayaran Prototype: Transaksi hanya tercatat secara lokal tanpa memotong saldo riil.</em>
            </div>

            <!-- Action buttons -->
            <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
              <button type="button" onclick="document.getElementById('checkout-modal-overlay').remove()" class="btn btn-secondary" style="flex: 1;">
                Batal
              </button>
              ${method !== 'Cash' ? `
                <button type="button" onclick="window.POSPage.simulateFailure()" class="btn btn-danger" style="font-size: 0.8rem;">
                  Simulasi Gagal
                </button>
              ` : ''}
              <button type="button" id="btn-process-sim" onclick="window.POSPage.executePaymentSimulation()" class="btn btn-primary" style="flex: 2;">
                <span>Konfirmasi Lunas</span>
                ${window.Icons.check('w-4 h-4')}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  calcChange(total) {
    const input = document.getElementById('cash-tender-input');
    const display = document.getElementById('cash-change-amount');
    const errBox = document.getElementById('cash-error-msg');
    if (!input || !display) return;
    const tender = Number(input.value) || 0;
    const change = Math.max(0, tender - total);
    display.innerText = window.formatIDR(change);
    if (errBox) {
      errBox.style.display = tender < total ? 'block' : 'none';
    }
  },

  simulateFailure() {
    const banner = document.getElementById('payment-fail-banner');
    if (banner) banner.style.display = 'block';
    window.store.showToast("Pembayaran gagal dikonfirmasi. Silakan ulangi.", "danger");
  },

  executePaymentSimulation() {
    if (window.store.state.isProcessingPayment) return;

    // Always validate against the live cart total, even if the modal stayed
    // open while a price, discount, or tax setting changed elsewhere.
    const { total } = window.store.getCartCalculations();
    if (total <= 0) {
      window.store.showToast('Total bayar tidak valid. Kurangi diskon sebelum melanjutkan.', 'danger');
      return;
    }
    const cashInput = document.getElementById('cash-tender-input');
    let tender = total;
    if (cashInput) {
      tender = Number(cashInput.value) || 0;
      if (tender < total) {
        const errBox = document.getElementById('cash-error-msg');
        if (errBox) errBox.style.display = 'block';
        window.store.showToast("Uang tunai yang diterima kurang dari total tagihan!", "danger");
        return;
      }
    }

    window.store.state.isProcessingPayment = true;
    const btn = document.getElementById('btn-process-sim');
    if (btn) {
      btn.innerHTML = `<span>Memverifikasi Pembayaran...</span>`;
      btn.disabled = true;
    }

    setTimeout(() => {
      window.store.state.isProcessingPayment = false;
      const trx = window.store.processCheckout(tender);
      document.getElementById('checkout-modal-overlay')?.remove();

      if (trx) {
        window.store.showToast(`Transaksi ${trx.id} berhasil dibayar!`, "success");
        window.POSPage.showSuccessReceipt(trx);
      }
    }, 650);
  },

  showSuccessReceipt(trx) {
    let modalRoot = document.getElementById('pos-modal-root');
    if (!modalRoot) {
      modalRoot = document.createElement('div');
      modalRoot.id = 'pos-modal-root';
      document.body.appendChild(modalRoot);
    }

    const taxableAmount = Math.max(0, (trx.subtotal || 0) - (trx.discount || 0));
    const taxPct = taxableAmount > 0
      ? Math.round(((trx.tax || 0) / taxableAmount) * 100)
      : Math.round((window.store.state.cafeInfo.taxRate || 0) * 100);

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="receipt-modal-overlay">
        <div class="modal-dialog" style="max-width: 440px;">
          <div style="background: #16A34A; color: white; padding: 1.35rem; text-align: center;">
            <div style="width: 44px; height: 44px; border-radius: 50%; background: white; color: #16A34A; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.65rem;">
              ${window.Icons.check('w-6 h-6')}
            </div>
            <h3 style="font-size: 1.15rem; font-weight: 800; color: white;">Pembayaran Berhasil!</h3>
            <p style="font-size: 0.8rem; opacity: 0.92; margin-top: 2px;">ID Transaksi: <strong>${trx.id}</strong></p>
          </div>

          <div style="padding: 1.25rem; background: #FFFFFF; overflow-y: auto;">
            <div class="receipt-paper" id="printable-receipt">
              <div style="text-align: center; border-bottom: 1px dashed #9CA3AF; padding-bottom: 0.65rem; margin-bottom: 0.65rem;">
                <div style="font-weight: 800; font-size: 1.05rem; color: #111827;">${window.store.state.cafeInfo.name}</div>
                <div style="font-size: 0.72rem; color: #4B5563;">${window.store.state.cafeInfo.address}</div>
                <div style="font-size: 0.72rem; color: #4B5563;">Telp: ${window.store.state.cafeInfo.phone}</div>
              </div>

              <div style="font-size: 0.74rem; color: #4B5563; margin-bottom: 0.65rem; line-height: 1.45;">
                <div>No. Struk: ${trx.id}</div>
                <div>Waktu: ${trx.date} WIB</div>
                <div>Pelanggan: ${trx.customer}</div>
                <div>Metode: ${trx.paymentMethod} (${trx.status.toUpperCase()})</div>
                ${trx.paymentRef ? `<div>Ref: ${trx.paymentRef}</div>` : ''}
                <div>Kasir: ${window.store.state.user.name}</div>
              </div>

              <div style="border-top: 1px dashed #9CA3AF; border-bottom: 1px dashed #9CA3AF; padding: 0.5rem 0; margin-bottom: 0.65rem;">
                ${trx.items.map(item => `
                  <div style="display: flex; justify-content: space-between; font-size: 0.74rem; margin-bottom: 3px;">
                    <span>${item.qty}x ${item.name}</span>
                    <span>${window.formatIDR(item.price * item.qty)}</span>
                  </div>
                `).join('')}
              </div>

              <div style="font-size: 0.74rem; line-height: 1.5;">
                <div style="display: flex; justify-content: space-between;">
                  <span>Subtotal:</span>
                  <span>${window.formatIDR(trx.subtotal)}</span>
                </div>
                ${trx.discount > 0 ? `
                  <div style="display: flex; justify-content: space-between;">
                    <span>Diskon:</span>
                    <span>-${window.formatIDR(trx.discount)}</span>
                  </div>
                ` : ''}
                <div style="display: flex; justify-content: space-between;">
                  <span>PB1 (${taxPct}%):</span>
                  <span>${window.formatIDR(trx.tax || 0)}</span>
                </div>
                ${trx.serviceCharge > 0 ? `
                  <div style="display: flex; justify-content: space-between;">
                    <span>Service Charge:</span>
                    <span>${window.formatIDR(trx.serviceCharge)}</span>
                  </div>
                ` : ''}
                <div style="display: flex; justify-content: space-between; font-weight: 800; font-size: 0.875rem; margin-top: 4px; padding-top: 4px; border-top: 1px solid #111827;">
                  <span>TOTAL:</span>
                  <span>${window.formatIDR(trx.total)}</span>
                </div>
                ${trx.tenderAmount ? `
                  <div style="display: flex; justify-content: space-between; margin-top: 2px;">
                    <span>Bayar (${trx.paymentMethod}):</span>
                    <span>${window.formatIDR(trx.tenderAmount)}</span>
                  </div>
                  <div style="display: flex; justify-content: space-between;">
                    <span>Kembalian:</span>
                    <span>${window.formatIDR(trx.change || 0)}</span>
                  </div>
                ` : ''}
              </div>

              <div style="text-align: center; margin-top: 0.85rem; padding-top: 0.5rem; border-top: 1px dashed #9CA3AF; font-size: 0.7rem; color: #6B7280;">
                Terima kasih atas kunjungan Anda!<br>
                Powered by KedaiPay UMKM Platform
              </div>
            </div>
          </div>

          <div class="no-print" style="padding: 1rem 1.25rem; background: #F9FAFB; border-top: 1px solid #E5E7EB; display: flex; gap: 0.5rem;">
            <button type="button" onclick="window.print();" class="btn btn-secondary btn-sm" style="flex: 1;">
              ${window.Icons.printer('w-4 h-4')}
              <span>Cetak Struk</span>
            </button>
            <button type="button" onclick="document.getElementById('receipt-modal-overlay').remove(); window.renderApp();" class="btn btn-primary btn-sm" style="flex: 1;">
              <span>Transaksi Baru</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }
};

window.POSPage = POSPage;
