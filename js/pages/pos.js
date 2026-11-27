// KedaiPay Point of Sale (POS) & Payment Simulation Component
const POSPage = {
  activeCategory: 'all',
  searchQuery: '',

  render(state) {
    const { subtotal, discount, tax, total } = state.getCartCalculations ? state.getCartCalculations() : { subtotal: 0, discount: 0, tax: 0, total: 0 };
    const categories = window.InitialData.categories;

    // Filter products by category and search
    let filteredProducts = state.products;
    if (this.activeCategory !== 'all') {
      filteredProducts = filteredProducts.filter(p => p.category === this.activeCategory);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }

    return `
      <div class="page-wrapper" style="padding-top: 1rem; max-width: 100%;">
        <div class="pos-layout">
          <!-- 1. Left Column: Categories Navigation -->
          <div class="card" style="padding: 1.25rem 0.85rem; display: flex; flex-direction: column; gap: 0.5rem; height: 100%; overflow-y: auto;">
            <div style="padding: 0 0.5rem 0.5rem; border-bottom: 1px solid #E5E7EB; margin-bottom: 0.5rem;">
              <span style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">Kategori Menu</span>
            </div>

            ${categories.map(cat => {
              const isActive = this.activeCategory === cat.id;
              const iconSvg = window.Icons[cat.icon] ? window.Icons[cat.icon]('w-5 h-5') : window.Icons.coffee('w-5 h-5');
              const count = cat.id === 'all' ? state.products.length : state.products.filter(p => p.category === cat.id).length;

              return `
                <button onclick="window.POSPage.setCategory('${cat.id}')" 
                        class="btn" 
                        style="justify-content: space-between; padding: 0.75rem 0.85rem; border-radius: 10px; font-weight: 600; font-size: 0.875rem; ${isActive ? 'background: #0F766E; color: #FFFFFF;' : 'background: transparent; color: #374151;'}">
                  <div style="display: flex; align-items: center; gap: 0.65rem;">
                    <span>${iconSvg}</span>
                    <span>${cat.name}</span>
                  </div>
                  <span style="font-size: 0.75rem; padding: 2px 6px; border-radius: 9999px; ${isActive ? 'background: rgba(255,255,255,0.25); color: #FFFFFF;' : 'background: #F3F4F6; color: #6B7280;'}">
                    ${count}
                  </span>
                </button>
              `;
            }).join('')}

            <!-- Quick Table Indicator -->
            <div style="margin-top: auto; padding: 1rem; background: #F9FAFB; border-radius: 12px; border: 1px solid #E5E7EB;">
              <div style="font-size: 0.75rem; color: #6B7280; font-weight: 600; margin-bottom: 0.25rem;">Status Meja Cafe</div>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.8125rem; font-weight: 700; color: #111827;">18 / 24 Terisi</span>
                <span class="badge badge-success" style="font-size: 0.65rem;">75% Ramai</span>
              </div>
            </div>
          </div>

          <!-- 2. Center Column: Search & Product Cards Grid -->
          <div style="display: flex; flex-direction: column; gap: 1rem; height: 100%; overflow: hidden;">
            <!-- Search & Quick Filter Bar -->
            <div class="card" style="padding: 0.875rem 1.25rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem;">
              <div style="position: relative; flex: 1;">
                <input type="text" 
                       id="pos-search-input" 
                       value="${this.searchQuery}" 
                       oninput="window.POSPage.handleSearch(this.value)" 
                       placeholder="Cari kopi, pastry, makanan (tekan ketik)..." 
                       class="form-input" 
                       style="padding-left: 2.5rem; background: #F9FAFB;" />
                <span style="position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9CA3AF;">
                  ${window.Icons.search('w-4 h-4')}
                </span>
                ${this.searchQuery ? `
                  <button onclick="window.POSPage.handleSearch('')" style="position: absolute; right: 0.75rem; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #9CA3AF;">
                    ${window.Icons.x('w-4 h-4')}
                  </button>
                ` : ''}
              </div>

              <div style="font-size: 0.8125rem; color: #6B7280; font-weight: 500; white-space: nowrap;">
                Menampilkan <strong>${filteredProducts.length}</strong> menu
              </div>
            </div>

            <!-- Products Grid Container -->
            <div style="flex: 1; overflow-y: auto; padding-right: 0.25rem;">
              ${filteredProducts.length === 0 ? `
                <div class="card" style="padding: 3rem; text-align: center; color: #6B7280;">
                  <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">☕</div>
                  <h4 style="font-size: 1.125rem; font-weight: 700; color: #111827;">Menu tidak ditemukan</h4>
                  <p style="font-size: 0.875rem; margin-top: 0.25rem;">Coba cari dengan kata kunci lain atau pilih kategori Semua Menu.</p>
                  <button onclick="window.POSPage.setCategory('all'); window.POSPage.handleSearch('');" class="btn btn-secondary btn-sm" style="margin-top: 1rem;">
                    Reset Pencarian
                  </button>
                </div>
              ` : `
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1rem;">
                  ${filteredProducts.map(prod => {
                    const isOutOfStock = prod.stock <= 0;
                    const isLowStock = prod.stock > 0 && prod.stock < 15;

                    return `
                      <div class="card" style="overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; border-radius: 14px; position: relative; ${isOutOfStock ? 'opacity: 0.6;' : ''}">
                        <!-- Top Image & Stock Badge -->
                        <div style="position: relative; height: 120px; overflow: hidden; background: #F3F4F6;">
                          <img src="${prod.image}" alt="${prod.name}" style="width: 100%; height: 100%; object-fit: cover;" loading="lazy" />
                          <div style="position: absolute; top: 8px; right: 8px;">
                            ${isOutOfStock ? `
                              <span class="badge badge-danger" style="font-size: 0.65rem;">Habis</span>
                            ` : isLowStock ? `
                              <span class="badge badge-warning" style="font-size: 0.65rem;">Sisa ${prod.stock}</span>
                            ` : `
                              <span class="badge badge-success" style="font-size: 0.65rem;">${prod.stock} cup</span>
                            `}
                          </div>
                        </div>

                        <!-- Product Info -->
                        <div style="padding: 0.85rem; display: flex; flex-direction: column; flex: 1; justify-content: space-between;">
                          <div>
                            <div style="font-size: 0.7rem; font-weight: 600; color: #6B7280; text-transform: uppercase;">${prod.category}</div>
                            <h4 style="font-size: 0.875rem; font-weight: 700; color: #111827; line-height: 1.25; margin: 2px 0 6px;">
                              ${prod.name}
                            </h4>
                          </div>

                          <div style="margin-top: 0.5rem; display: flex; align-items: center; justify-content: space-between;">
                            <div style="font-size: 0.9375rem; font-weight: 800; color: #0F766E;">
                              ${window.formatIDR(prod.price)}
                            </div>

                            <button onclick="window.store.addToCart('${prod.id}')" 
                                    ${isOutOfStock ? 'disabled' : ''} 
                                    class="btn ${isOutOfStock ? 'btn-secondary' : 'btn-primary'} btn-sm" 
                                    style="padding: 0.4rem 0.6rem; border-radius: 8px;"
                                    title="Tambah ke struk pesanan">
                              ${window.Icons.plus('w-4 h-4')}
                            </button>
                          </div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              `}
            </div>
          </div>

          <!-- 3. Right Column: Shopping Cart & Checkout -->
          <div class="card" style="display: flex; flex-direction: column; height: 100%; overflow: hidden; border-radius: 16px; border: 1.5px solid #0F766E;">
            <!-- Cart Header -->
            <div style="padding: 1rem 1.25rem; background: #F8FAF9; border-bottom: 1px solid #E5E7EB; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <h3 style="font-size: 1.05rem; font-weight: 800; color: #111827; display: flex; align-items: center; gap: 0.4rem;">
                  ${window.Icons.cart('w-5 h-5 text-teal-700')}
                  <span>Pesanan Kasir</span>
                </h3>
                <span style="font-size: 0.75rem; color: #6B7280;">${state.cart.reduce((s, i) => s + i.qty, 0)} items di keranjang</span>
              </div>

              ${state.cart.length > 0 ? `
                <button onclick="window.store.clearCart()" class="btn btn-danger btn-sm" style="font-size: 0.75rem; padding: 0.25rem 0.5rem;">
                  Kosongkan
                </button>
              ` : ''}
            </div>

            <!-- Customer / Table Selector -->
            <div style="padding: 0.75rem 1.25rem; border-bottom: 1px solid #F3F4F6; background: #FFFFFF; display: flex; gap: 0.5rem;">
              <div style="flex: 1;">
                <label style="font-size: 0.7rem; font-weight: 600; color: #6B7280; display: block; margin-bottom: 2px;">Meja / Pelanggan:</label>
                <select class="form-select" style="padding: 0.35rem 0.5rem; font-size: 0.8125rem;" onchange="window.store.state.posCustomer = this.value;">
                  <option value="Meja 01" ${state.posCustomer === 'Meja 01' ? 'selected' : ''}>Meja 01 (Indoor AC)</option>
                  <option value="Meja 02" ${state.posCustomer === 'Meja 02' ? 'selected' : ''}>Meja 02 (Indoor AC)</option>
                  <option value="Meja 03" ${state.posCustomer === 'Meja 03' ? 'selected' : ''}>Meja 03 (Smoking Area)</option>
                  <option value="Meja 04" ${state.posCustomer === 'Meja 04' ? 'selected' : ''}>Meja 04 (Outdoor Garden)</option>
                  <option value="Take Away (Bungkus)" ${state.posCustomer === 'Take Away (Bungkus)' ? 'selected' : ''}>Take Away (Bungkus)</option>
                  <option value="Drive Thru / Ojol" ${state.posCustomer === 'Drive Thru / Ojol' ? 'selected' : ''}>Ojol (GrabFood / GoFood)</option>
                </select>
              </div>

              <div style="width: 100px;">
                <label style="font-size: 0.7rem; font-weight: 600; color: #6B7280; display: block; margin-bottom: 2px;">Tipe Order:</label>
                <span class="badge badge-primary" style="width: 100%; justify-content: center; padding: 0.45rem 0; font-size: 0.75rem;">Dine In</span>
              </div>
            </div>

            <!-- Cart Items List (Scrollable) -->
            <div style="flex: 1; overflow-y: auto; padding: 0.85rem 1.25rem; display: flex; flex-direction: column; gap: 0.75rem;">
              ${state.cart.length === 0 ? `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; color: #9CA3AF; padding: 2rem;">
                  <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🛒</div>
                  <div style="font-weight: 600; font-size: 0.9375rem; color: #4B5563;">Keranjang masih kosong</div>
                  <div style="font-size: 0.75rem; margin-top: 0.25rem;">Klik menu di sebelah kiri untuk menambahkan pesanan pelanggan.</div>
                </div>
              ` : `
                ${state.cart.map(item => `
                  <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 0.75rem; border-bottom: 1px solid #F3F4F6;">
                    <div style="flex: 1; padding-right: 0.5rem;">
                      <div style="font-weight: 700; font-size: 0.875rem; color: #111827; line-height: 1.2;">${item.product.name}</div>
                      <div style="font-size: 0.75rem; color: #0F766E; font-weight: 600; margin-top: 2px;">
                        ${window.formatIDR(item.product.price)}
                      </div>
                    </div>

                    <!-- Quantity Stepper -->
                    <div style="display: flex; align-items: center; gap: 0.35rem;">
                      <button onclick="window.store.updateCartQty('${item.product.id}', -1)" 
                              class="btn btn-secondary btn-sm" 
                              style="width: 26px; height: 26px; padding: 0; border-radius: 6px;">
                        -
                      </button>
                      <span style="font-weight: 700; font-size: 0.875rem; min-width: 24px; text-align: center;">${item.qty}</span>
                      <button onclick="window.store.updateCartQty('${item.product.id}', 1)" 
                              class="btn btn-secondary btn-sm" 
                              style="width: 26px; height: 26px; padding: 0; border-radius: 6px;">
                        +
                      </button>
                    </div>

                    <!-- Line Total -->
                    <div style="min-width: 75px; text-align: right; font-weight: 700; font-size: 0.875rem; color: #111827;">
                      ${window.formatIDR(item.product.price * item.qty)}
                    </div>
                  </div>
                `).join('')}
              `}
            </div>

            <!-- Notes & Promo Input -->
            <div style="padding: 0.5rem 1.25rem; background: #FAFAFA; border-top: 1px solid #F3F4F6;">
              <input type="text" 
                     placeholder="Catatan khusus pesanan (misal: gula pisah, panas)..." 
                     value="${state.posNotes || ''}" 
                     oninput="window.store.state.posNotes = this.value;"
                     class="form-input" 
                     style="font-size: 0.75rem; padding: 0.4rem 0.65rem;" />
            </div>

            <!-- Bill Breakdown Calculations -->
            <div style="padding: 1rem 1.25rem; background: #FFFFFF; border-top: 1px solid #E5E7EB;">
              <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; color: #4B5563; margin-bottom: 4px;">
                <span>Subtotal Menu</span>
                <span style="font-weight: 600;">${window.formatIDR(subtotal)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; color: #4B5563; margin-bottom: 4px;">
                <span>Pajak Restoran PB1 (10%)</span>
                <span style="font-weight: 600;">${window.formatIDR(tax)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 1.125rem; font-weight: 800; color: #111827; margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px dashed #D1D5DB;">
                <span>Total Tagihan</span>
                <span style="color: #0F766E;">${window.formatIDR(total)}</span>
              </div>
            </div>

            <!-- Payment Method Quick Selector Buttons -->
            <div style="padding: 0.75rem 1.25rem; background: #F8FAF9; border-top: 1px solid #E5E7EB;">
              <div style="font-size: 0.7rem; font-weight: 700; color: #6B7280; text-transform: uppercase; margin-bottom: 0.4rem;">Pilih Cara Bayar:</div>
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.35rem;">
                ${['QRIS', 'Cash', 'E-Wallet', 'Transfer'].map(method => `
                  <button onclick="window.POSPage.setPaymentMethod('${method}')" 
                          class="btn btn-sm" 
                          style="font-size: 0.75rem; padding: 0.4rem 0.2rem; font-weight: 700; ${state.posPaymentMethod === method ? 'background: #0F766E; color: white;' : 'background: white; border: 1px solid #D1D5DB; color: #374151;'}">
                    ${method}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Checkout Action Button -->
            <div style="padding: 1rem 1.25rem; background: #FFFFFF;">
              <button onclick="window.POSPage.openCheckoutModal()" 
                      ${state.cart.length === 0 ? 'disabled' : ''} 
                      class="btn btn-primary btn-lg" 
                      style="width: 100%; font-weight: 800; font-size: 1.05rem; box-shadow: 0 4px 14px rgba(15, 118, 110, 0.35);">
                <span>Bayar Sekarang (${window.formatIDR(total)})</span>
                ${window.Icons.arrowRight('w-5 h-5')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Checkout & Payment Simulation Modal Container -->
      <div id="pos-modal-root"></div>
    `;
  },

  setCategory(catId) {
    this.activeCategory = catId;
    window.renderApp();
  },

  handleSearch(query) {
    this.searchQuery = query;
    window.renderApp();
  },

  setPaymentMethod(method) {
    window.store.state.posPaymentMethod = method;
    window.renderApp();
  },

  openCheckoutModal() {
    const state = window.store.state;
    const { subtotal, tax, total } = state.getCartCalculations();
    if (state.cart.length === 0) return;

    const modalRoot = document.getElementById('pos-modal-root');
    if (!modalRoot) return;

    const method = state.posPaymentMethod;

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="checkout-modal-overlay">
        <div class="modal-dialog" style="max-width: 500px;">
          <div style="padding: 1.25rem 1.5rem; background: #134E4A; color: white; display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="font-weight: 800; font-size: 1.125rem;">Konfirmasi Pembayaran Kasir</span>
            </div>
            <button onclick="document.getElementById('checkout-modal-overlay').remove()" style="background: none; border: none; color: white; cursor: pointer;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <div style="padding: 1.5rem; max-height: 80vh; overflow-y: auto;">
            <!-- Order summary summary -->
            <div style="background: #F9FAFB; border-radius: 12px; padding: 1rem; margin-bottom: 1.25rem; border: 1px solid #E5E7EB;">
              <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; color: #6B7280; margin-bottom: 4px;">
                <span>Pesanan:</span>
                <span style="font-weight: 700; color: #111827;">${state.posCustomer}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; color: #6B7280; margin-bottom: 4px;">
                <span>Total Items:</span>
                <span>${state.cart.reduce((s, i) => s + i.qty, 0)} items (${state.cart.length} menu)</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 1.125rem; font-weight: 800; color: #111827; margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px dashed #D1D5DB;">
                <span>Total Harus Dibayar</span>
                <span style="color: #0F766E;">${window.formatIDR(total)}</span>
              </div>
            </div>

            <!-- Payment Mode Specific Interface -->
            ${method === 'QRIS' ? `
              <div style="text-align: center; margin-bottom: 1.5rem;">
                <div style="font-size: 0.8125rem; font-weight: 700; color: #134E4A; margin-bottom: 0.75rem;">
                  Pindai QRIS Standar Bank Indonesia
                </div>
                <div class="qris-box">
                  <div style="font-weight: 800; font-size: 0.9375rem; letter-spacing: 0.1em; margin-bottom: 0.5rem; color: #DC2626;">QRIS</div>
                  <!-- SVG Mock QR Code -->
                  <div style="width: 170px; height: 170px; margin: 0 auto; background: #000000; padding: 10px; border-radius: 8px;">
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
                  <div style="font-size: 0.65rem; color: #6B7280;">NMID: ID102938482910 • A.N KedaiPay Settlement</div>
                </div>
                <div style="font-size: 0.75rem; color: #16A34A; font-weight: 600; margin-top: 0.75rem; display: flex; align-items: center; justify-content: center; gap: 0.35rem;">
                  <span style="display: inline-block; width: 8px; height: 8px; background: #16A34A; border-radius: 50%; animation: pulse 1.5s infinite;"></span>
                  Menunggu pembayaran pelanggan dari GoPay, BCA, OVO, ShopeePay...
                </div>
              </div>
            ` : method === 'Cash' ? `
              <div style="margin-bottom: 1.5rem;">
                <label style="font-size: 0.8125rem; font-weight: 700; color: #374151; display: block; margin-bottom: 0.5rem;">Nominal Uang Diterima dari Pelanggan:</label>
                <input type="number" 
                       id="cash-tender-input" 
                       value="${total}" 
                       class="form-input" 
                       style="font-size: 1.25rem; font-weight: 800; color: #0F766E;" 
                       oninput="window.POSPage.calcChange(${total})" />
                
                <!-- Quick Cash Presets -->
                <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                  <button type="button" onclick="document.getElementById('cash-tender-input').value = ${total}; window.POSPage.calcChange(${total});" class="btn btn-secondary btn-sm" style="flex: 1; font-size: 0.75rem;">Uang Pas</button>
                  <button type="button" onclick="document.getElementById('cash-tender-input').value = 50000; window.POSPage.calcChange(${total});" class="btn btn-secondary btn-sm" style="flex: 1; font-size: 0.75rem;">Rp 50.000</button>
                  <button type="button" onclick="document.getElementById('cash-tender-input').value = 100000; window.POSPage.calcChange(${total});" class="btn btn-secondary btn-sm" style="flex: 1; font-size: 0.75rem;">Rp 100.000</button>
                </div>

                <div id="cash-change-display" style="margin-top: 1rem; padding: 0.75rem 1rem; background: #ECFCCB; border-radius: 8px; border: 1px solid #A3D977; display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-size: 0.8125rem; font-weight: 700; color: #134E4A;">Kembalian:</span>
                  <span style="font-size: 1.125rem; font-weight: 800; color: #134E4A;" id="cash-change-amount">Rp 0</span>
                </div>
              </div>
            ` : `
              <div style="background: #F9FAFB; padding: 1.25rem; border-radius: 12px; margin-bottom: 1.5rem; text-align: center; border: 1px solid #E5E7EB;">
                <div style="font-size: 2rem; margin-bottom: 0.5rem;">💳</div>
                <div style="font-weight: 700; color: #111827; font-size: 0.9375rem;">Pembayaran Digital: ${method}</div>
                <p style="font-size: 0.8125rem; color: #6B7280; margin-top: 0.25rem;">
                  Silakan verifikasi nomor referensi atau approval code dari EDC / aplikasi dompet digital pelanggan.
                </p>
              </div>
            `}

            <!-- Disclaimer notice -->
            <div style="font-size: 0.7rem; color: #6B7280; background: #F3F4F6; padding: 0.5rem 0.75rem; border-radius: 6px; margin-bottom: 1.25rem;">
              ℹ️ <em>Simulasi Transaksi Prototype: Sistem ini mensimulasikan alur pembayaran kasir UMKM tanpa memotong saldo perbankan riil.</em>
            </div>

            <!-- Action buttons -->
            <div style="display: flex; gap: 0.75rem;">
              <button onclick="document.getElementById('checkout-modal-overlay').remove()" class="btn btn-secondary" style="flex: 1;">
                Batal
              </button>
              <button id="btn-process-sim" onclick="window.POSPage.executePaymentSimulation(${total})" class="btn btn-primary" style="flex: 2; font-weight: 700;">
                <span>Proses Pembayaran Selesai</span>
                ${window.Icons.check('w-5 h-5')}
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
    if (!input || !display) return;
    const tender = Number(input.value) || 0;
    const change = Math.max(0, tender - total);
    display.innerText = window.formatIDR(change);
  },

  executePaymentSimulation(total) {
    const btn = document.getElementById('btn-process-sim');
    if (btn) {
      btn.innerHTML = `<span>Memproses Transaksi...</span> ⏳`;
      btn.disabled = true;
    }

    setTimeout(() => {
      let tender = total;
      const cashInput = document.getElementById('cash-tender-input');
      if (cashInput) tender = Number(cashInput.value) || total;

      const trx = window.store.processCheckout(tender);
      document.getElementById('checkout-modal-overlay')?.remove();

      if (trx) {
        window.POSPage.showSuccessReceipt(trx);
      }
    }, 700);
  },

  showSuccessReceipt(trx) {
    const modalRoot = document.getElementById('pos-modal-root');
    if (!modalRoot) return;

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="receipt-modal-overlay">
        <div class="modal-dialog" style="max-width: 440px;">
          <!-- Success Header Banner -->
          <div style="background: #16A34A; color: white; padding: 1.5rem; text-align: center;">
            <div style="width: 48px; height: 48px; border-radius: 50%; background: white; color: #16A34A; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.75rem; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
              ${window.Icons.check('w-7 h-7 text-green-600')}
            </div>
            <h3 style="font-size: 1.25rem; font-weight: 800; color: white;">Pembayaran Berhasil!</h3>
            <p style="font-size: 0.8125rem; opacity: 0.9; margin-top: 2px;">ID Transaksi: <strong>${trx.id}</strong></p>
          </div>

          <!-- Printable Digital Receipt Paper -->
          <div style="padding: 1.5rem; background: #FFFFFF; max-height: 60vh; overflow-y: auto;">
            <div class="receipt-paper" id="printable-receipt">
              <div style="text-align: center; border-bottom: 1px dashed #9CA3AF; padding-bottom: 0.75rem; margin-bottom: 0.75rem;">
                <div style="font-weight: 800; font-size: 1.1rem; color: #111827;">${window.store.state.cafeInfo.name}</div>
                <div style="font-size: 0.75rem; color: #4B5563;">${window.store.state.cafeInfo.address}</div>
                <div style="font-size: 0.75rem; color: #4B5563;">Telp: ${window.store.state.cafeInfo.phone}</div>
              </div>

              <div style="font-size: 0.75rem; color: #4B5563; margin-bottom: 0.75rem; line-height: 1.4;">
                <div>Waktu: ${trx.date} WIB</div>
                <div>Pelanggan: ${trx.customer}</div>
                <div>Metode: ${trx.paymentMethod} (LUNAS)</div>
                <div>Kasir: ${window.store.state.user.name}</div>
              </div>

              <div style="border-top: 1px dashed #9CA3AF; border-bottom: 1px dashed #9CA3AF; padding: 0.5rem 0; margin-bottom: 0.75rem;">
                ${trx.items.map(item => `
                  <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 3px;">
                    <span>${item.qty}x ${item.name}</span>
                    <span>${window.formatIDR(item.price * item.qty)}</span>
                  </div>
                `).join('')}
              </div>

              <div style="font-size: 0.75rem; line-height: 1.5;">
                <div style="display: flex; justify-content: space-between;">
                  <span>Subtotal:</span>
                  <span>${window.formatIDR(trx.subtotal)}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span>PB1 (10%):</span>
                  <span>${window.formatIDR(trx.tax)}</span>
                </div>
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

              <div style="text-align: center; margin-top: 1rem; padding-top: 0.5rem; border-top: 1px dashed #9CA3AF; font-size: 0.7rem; color: #6B7280;">
                Terima kasih atas kunjungan Anda!<br>
                Powered by KedaiPay UMKM Platform
              </div>
            </div>
          </div>

          <!-- Bottom Actions -->
          <div style="padding: 1rem 1.5rem; background: #F9FAFB; border-top: 1px solid #E5E7EB; display: flex; gap: 0.5rem;">
            <button onclick="window.print();" class="btn btn-secondary btn-sm" style="flex: 1;">
              ${window.Icons.printer('w-4 h-4')}
              <span>Cetak Struk</span>
            </button>
            <button onclick="document.getElementById('receipt-modal-overlay').remove(); window.renderApp();" class="btn btn-primary btn-sm" style="flex: 1; font-weight: 700;">
              <span>Transaksi Baru</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }
};

window.POSPage = POSPage;
