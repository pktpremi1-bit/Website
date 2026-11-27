// KedaiPay Reactive State Store & Single Source of Truth
class StateStore {
  constructor() {
    this.storageKey = 'kedaipay_store_v2';
    this.listeners = [];
    this.init();
  }

  init() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.state = {
          ...parsed,
          currentRoute: window.location.hash.replace('#/', '').replace('#', '') || 'landing',
          mobileSidebarOpen: false,
          cart: parsed.cart || [],
          posCustomer: parsed.posCustomer || 'Meja 01',
          posCustomerId: parsed.posCustomerId || '',
          posOrderType: parsed.posOrderType || 'Dine In',
          posPaymentMethod: parsed.posPaymentMethod || 'QRIS',
          posDiscount: parsed.posDiscount || 0,
          posNotes: parsed.posNotes || '',
          isProcessingPayment: false,
          activeModal: null
        };
      } catch (e) {
        this.resetDefaults();
      }
    } else {
      this.resetDefaults();
    }

    window.addEventListener('hashchange', () => {
      const route = window.location.hash.replace('#/', '').replace('#', '') || 'landing';
      this.setRoute(route);
    });
  }

  resetDefaults() {
    const D = window.InitialData;
    this.state = {
      currentRoute: window.location.hash.replace('#/', '').replace('#', '') || 'landing',
      user: {
        name: "Arief Wicaksono",
        role: "Pemilik Usaha",
        email: "arief@kedaikukopi.id",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
      },
      isLoggedIn: true,
      sidebarCollapsed: false,
      mobileSidebarOpen: false,
      cafeInfo: { ...D.cafeInfo },
      paymentConfig: { ...D.paymentConfig },
      notificationConfig: { ...D.notificationConfig },
      products: D.products.map(p => ({ ...p })),
      customers: D.customers.map(c => ({ ...c })),
      transactions: D.transactions.map(t => ({ ...t })),
      inventoryLogs: D.inventoryLogs.map(l => ({ ...l })),
      cart: [
        { product: { ...D.products[0] }, qty: 2 },
        { product: { ...D.products[9] }, qty: 1 }
      ],
      posCustomer: "Meja 04",
      posCustomerId: "",
      posOrderType: "Dine In",
      posPaymentMethod: "QRIS",
      posDiscount: 0,
      posNotes: "Less ice untuk kopi susu",
      isProcessingPayment: false,
      activeModal: null
    };
    this.syncProductStatuses();
    this.persist();
  }

  persist() {
    try {
      const toSave = {
        user: this.state.user,
        isLoggedIn: this.state.isLoggedIn,
        sidebarCollapsed: this.state.sidebarCollapsed,
        cafeInfo: this.state.cafeInfo,
        paymentConfig: this.state.paymentConfig,
        notificationConfig: this.state.notificationConfig,
        products: this.state.products,
        customers: this.state.customers,
        transactions: this.state.transactions,
        inventoryLogs: this.state.inventoryLogs,
        cart: this.state.cart,
        posCustomer: this.state.posCustomer,
        posCustomerId: this.state.posCustomerId,
        posOrderType: this.state.posOrderType,
        posPaymentMethod: this.state.posPaymentMethod,
        posDiscount: this.state.posDiscount,
        posNotes: this.state.posNotes
      };
      localStorage.setItem(this.storageKey, JSON.stringify(toSave));
    } catch (e) {
      console.warn("Storage persist failed", e);
    }
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.persist();
    this.listeners.forEach(fn => fn(this.state));
  }

  setRoute(route) {
    if (!route) route = 'landing';
    this.state.currentRoute = route;
    this.state.mobileSidebarOpen = false;
    if (typeof document !== 'undefined' && document.body) document.body.style.overflow = '';
    if (window.location.hash !== `#/${route}`) {
      window.location.hash = `#/${route}`;
    }
    this.notify();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleSidebar() {
    if (window.innerWidth <= 992) {
      this.state.mobileSidebarOpen = !this.state.mobileSidebarOpen;
    } else {
      this.state.sidebarCollapsed = !this.state.sidebarCollapsed;
    }
    if (typeof document !== 'undefined' && document.body) {
      document.body.style.overflow = this.state.mobileSidebarOpen ? 'hidden' : '';
    }
    this.notify();
  }

  closeMobileSidebar() {
    if (this.state.mobileSidebarOpen) {
      this.state.mobileSidebarOpen = false;
      if (typeof document !== 'undefined' && document.body) document.body.style.overflow = '';
      this.notify();
    }
  }

  login(email, _password, demoRole = null) {
    if (demoRole === 'kasir') {
      this.state.user = {
        name: "Jodi Pramana",
        role: "Kasir POS",
        email: "kasir@kedaikukopi.id",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
      };
      this.state.isLoggedIn = true;
      this.setRoute('pos');
      this.showToast("Masuk sebagai Kasir POS (Jodi Pramana). Siap melayani pelanggan!", "success");
      return;
    }

    this.state.user = {
      name: "Arief Wicaksono",
      role: "Pemilik Usaha",
      email: email || "arief@kedaikukopi.id",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
    };
    this.state.isLoggedIn = true;
    this.setRoute('dashboard');
    this.showToast("Selamat datang kembali, Arief! Dashboard siap digunakan.", "success");
  }

  logout() {
    this.state.isLoggedIn = false;
    this.setRoute('landing');
    this.showToast("Anda telah keluar dari sistem KedaiPay.", "info");
  }

  // Sync product statuses with threshold
  syncProductStatuses() {
    const threshold = Number(this.state.cafeInfo?.lowStockThreshold) || 15;
    this.state.products.forEach(p => {
      if (p.active === false) {
        p.status = "Nonaktif";
      } else if (p.stock <= 0) {
        p.status = "Habis";
      } else if (p.stock < threshold) {
        p.status = "Hampir Habis";
      } else {
        p.status = "Tersedia";
      }
    });
  }

  // Cart operations for POS
  addToCart(productId) {
    const product = this.state.products.find(p => p.id === productId);
    if (!product) return;

    if (product.active === false) {
      this.showToast(`${product.name} sedang dinonaktifkan.`, "warning");
      return;
    }

    if (product.stock <= 0) {
      this.showToast(`Stok ${product.name} habis!`, "danger");
      return;
    }

    const existingIndex = this.state.cart.findIndex(item => item.product.id === productId);
    if (existingIndex > -1) {
      if (this.state.cart[existingIndex].qty >= product.stock) {
        this.showToast(`Jumlah melebihi stok tersedia (${product.stock} ${product.unit || 'unit'})`, "warning");
        return;
      }
      this.state.cart[existingIndex].qty += 1;
      // Keep product reference fresh
      this.state.cart[existingIndex].product = { ...product };
    } else {
      this.state.cart.push({ product: { ...product }, qty: 1 });
    }
    this.notify();
    this.showToast(`${product.name} ditambahkan ke keranjang`, "success");
  }

  removeFromCart(productId) {
    this.state.cart = this.state.cart.filter(item => item.product.id !== productId);
    this.notify();
  }

  updateCartQty(productId, delta) {
    const index = this.state.cart.findIndex(item => item.product.id === productId);
    if (index > -1) {
      const liveProd = this.state.products.find(p => p.id === productId) || this.state.cart[index].product;
      const newQty = this.state.cart[index].qty + delta;
      if (newQty <= 0) {
        this.removeFromCart(productId);
      } else if (newQty > liveProd.stock) {
        this.showToast(`Maksimal stok tercapai (${liveProd.stock})`, "warning");
      } else {
        this.state.cart[index].qty = newQty;
        this.state.cart[index].product = { ...liveProd };
        this.notify();
      }
    }
  }

  setDiscount(amount) {
    const raw = Math.max(0, Number(amount) || 0);
    const subtotal = (this.state.cart || []).reduce(
      (sum, item) => sum + ((Number(item.product?.price) || 0) * (Number(item.qty) || 0)),
      0
    );
    // A cart with items must never become Rp0; leave at least Rp1 payable.
    const maxDiscount = subtotal > 0 ? Math.max(0, subtotal - 1) : 0;
    const clamped = Math.min(maxDiscount, raw);
    if (clamped !== raw) {
      this.showToast('Diskon dibatasi agar total bayar tetap lebih dari Rp0.', 'warning');
    }
    this.state.posDiscount = clamped;
    this.notify();
  }

  clearCart() {
    this.state.cart = [];
    this.state.posDiscount = 0;
    this.state.posNotes = '';
    this.notify();
  }

  getCartCalculations() {
    const cart = this.state.cart || [];
    const itemCount = cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    const distinctCount = cart.length;
    const subtotal = cart.reduce((sum, item) => sum + ((Number(item.product?.price) || 0) * (Number(item.qty) || 0)), 0);
    const rawDiscount = Number(this.state.posDiscount) || 0;
    // Guard against a stale discount after cart changes: payable stays > 0
    // whenever the cart contains items.
    const maxDiscount = itemCount > 0 ? Math.max(0, subtotal - 1) : 0;
    const discount = Math.min(maxDiscount, Math.max(0, rawDiscount));
    const taxableAmount = Math.max(0, subtotal - discount);
    const taxRate = this.state.cafeInfo?.taxRate !== undefined ? Number(this.state.cafeInfo.taxRate) : 0.10;
    const serviceRate = this.state.cafeInfo?.serviceRate !== undefined ? Number(this.state.cafeInfo.serviceRate) : 0;
    const tax = Math.round(taxableAmount * taxRate);
    const serviceCharge = Math.round(taxableAmount * serviceRate);
    const total = taxableAmount + tax + serviceCharge;

    return {
      itemCount,
      distinctCount,
      subtotal,
      discount,
      taxableAmount,
      tax,
      taxRate,
      serviceCharge,
      serviceRate,
      total
    };
  }

  // Create simulated checkout transaction
  processCheckout(tenderAmount = null) {
    if (this.state.isProcessingPayment) return null;

    const { subtotal, discount, tax, serviceCharge, total } = this.getCartCalculations();
    if (this.state.cart.length === 0) {
      this.showToast("Keranjang belanja masih kosong!", "warning");
      return null;
    }
    if (total <= 0) {
      this.showToast("Total bayar tidak valid. Kurangi diskon sebelum melanjutkan.", "danger");
      return null;
    }

    // Validate stock availability before finalizing
    for (const cartItem of this.state.cart) {
      const prod = this.state.products.find(p => p.id === cartItem.product.id);
      if (!prod || prod.stock < cartItem.qty) {
        this.showToast(`Stok ${cartItem.product.name} tidak mencukupi (tersisa ${prod ? prod.stock : 0}).`, "danger");
        return null;
      }
    }

    const now = new Date();
    const datePart = window.KedaiDateHelpers.formatLocalDate(now);
    const timePart = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const dateStr = `${datePart} ${timePart}`;
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const trxId = `KP-${datePart.replace(/-/g, '')}-${randomSuffix}`;

    const method = this.state.posPaymentMethod || 'QRIS';
    const refPrefix = method === 'QRIS' ? 'QRIS' : method === 'Cash' ? 'CASH' : method === 'E-Wallet' ? 'EWALLET' : 'TRF';
    const paymentRef = `${refPrefix}-${Date.now().toString().slice(-8)}`;

    // Resolve customer name if CRM customer selected
    let customerDisplay = this.state.posCustomer || 'Pelanggan Walk-in';
    let customerId = this.state.posCustomerId || '';
    if (customerId) {
      const cust = this.state.customers.find(c => c.id === customerId);
      if (cust) {
        customerDisplay = `${cust.name} (${this.state.posCustomer || this.state.posOrderType})`;
        // Increment loyalty stamp (reset after the reward target is reached).
        const target = Number(this.state.cafeInfo.loyaltyTarget) || 9;
        const currentStamps = Number(cust.stamps) || 0;
        cust.stamps = (currentStamps + 1) > target ? 1 : currentStamps + 1;
      }
    }

    const newTrx = {
      id: trxId,
      date: dateStr,
      customerId,
      customer: customerDisplay,
      orderType: this.state.posOrderType || 'Dine In',
      items: this.state.cart.map(item => ({
        productId: item.product.id,
        name: item.product.name,
        category: item.product.category,
        qty: item.qty,
        price: item.product.price,
        costPrice: item.product.costPrice || 0
      })),
      subtotal,
      discount,
      tax,
      serviceCharge,
      total,
      paymentMethod: method,
      paymentRef,
      tenderAmount: tenderAmount !== null ? Number(tenderAmount) : total,
      change: tenderAmount !== null ? Math.max(0, Number(tenderAmount) - total) : 0,
      notes: this.state.posNotes,
      status: "Berhasil"
    };

    // Deduct stock and sync statuses
    this.state.cart.forEach(cartItem => {
      const prod = this.state.products.find(p => p.id === cartItem.product.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - cartItem.qty);
      }
    });
    this.syncProductStatuses();

    // Record inventory log
    const totalQty = this.state.cart.reduce((s, i) => s + i.qty, 0);
    this.state.inventoryLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-4)}`,
      date: dateStr,
      item: `Penjualan Kasir POS (${this.state.cart.length} menu)`,
      change: `-${totalQty} unit`,
      type: "Penjualan",
      supplier: "-",
      user: this.state.user.name,
      note: `Transaksi ${trxId} (${newTrx.orderType})`
    });

    this.state.transactions.unshift(newTrx);
    this.clearCart();
    this.notify();
    return newTrx;
  }

  // Authorized Refund / Void Transaction
  refundTransaction(trxId) {
    const trx = this.state.transactions.find(t => t.id === trxId);
    if (!trx || trx.status !== 'Berhasil') return false;

    trx.status = 'Refunded';
    // Restore stock for refunded items
    trx.items.forEach(item => {
      const prod = this.state.products.find(p => p.id === item.productId || p.name === item.name);
      if (prod) {
        prod.stock += item.qty;
      }
    });
    this.syncProductStatuses();

    const now = new Date();
    const dateStr = `${window.KedaiDateHelpers.formatLocalDate(now)} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    this.state.inventoryLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-4)}`,
      date: dateStr,
      item: `Refund Transaksi (${trx.items.length} menu)`,
      change: `+${trx.items.reduce((s, i) => s + i.qty, 0)} unit`,
      type: "Refund",
      supplier: "-",
      user: this.state.user.name,
      note: `Pengembalian stok dari refund ${trx.id}`
    });

    this.notify();
    this.showToast(`Transaksi ${trx.id} telah di-refund & stok dikembalikan.`, "info");
    return true;
  }

  // Product management actions
  addProduct(prodData) {
    const stock = Math.max(0, Number(prodData.stock) || 0);
    const newProd = {
      id: `prod-${Date.now()}`,
      name: prodData.name.trim(),
      category: prodData.category,
      price: Math.max(0, Number(prodData.price) || 0),
      costPrice: Math.max(0, Number(prodData.costPrice) || 0),
      stock,
      unit: prodData.unit || "cup",
      sku: (prodData.sku || `KDA-${Math.floor(100 + Math.random() * 900)}`).trim(),
      active: prodData.active !== false,
      status: "Tersedia",
      image: prodData.image || "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80",
      description: prodData.description || "Menu spesial racikan KedaiPay."
    };
    this.state.products.unshift(newProd);
    this.syncProductStatuses();
    this.notify();
    this.showToast(`Produk "${newProd.name}" berhasil ditambahkan!`, "success");
  }

  updateProduct(id, updatedData) {
    const index = this.state.products.findIndex(p => p.id === id);
    if (index > -1) {
      const stock = Math.max(0, Number(updatedData.stock));
      this.state.products[index] = {
        ...this.state.products[index],
        ...updatedData,
        stock,
        price: Math.max(0, Number(updatedData.price) || 0),
        costPrice: Math.max(0, Number(updatedData.costPrice) || 0)
      };

      // Keep an open POS cart in sync with admin edits so the payable amount
      // always reflects the current menu price and never exceeds live stock.
      this.state.cart = this.state.cart
        .filter(item => item.product.id !== id || this.state.products[index].stock > 0)
        .map(item => item.product.id === id
          ? { ...item, qty: Math.min(item.qty, this.state.products[index].stock), product: { ...this.state.products[index] } }
          : item);

      this.syncProductStatuses();
      this.notify();
      this.showToast("Perubahan produk berhasil disimpan!", "success");
    }
  }

  toggleProductActive(id) {
    const prod = this.state.products.find(p => p.id === id);
    if (!prod) return;
    prod.active = prod.active === false ? true : false;
    this.syncProductStatuses();
    this.notify();
    this.showToast(`${prod.name} sekarang ${prod.active ? 'Aktif' : 'Nonaktif'}.`, "info");
  }

  deleteProduct(id) {
    const prod = this.state.products.find(p => p.id === id);
    this.state.products = this.state.products.filter(p => p.id !== id);
    // Also remove from cart if present
    this.state.cart = this.state.cart.filter(c => c.product.id !== id);
    this.notify();
    this.showToast(`Produk "${prod ? prod.name : id}" dihapus.`, "info");
  }

  // Inventory adjustment with validation against negative stock
  adjustStock(productId, delta, type, note, supplier = '-', unit = null, customDate = null) {
    const prod = this.state.products.find(p => p.id === productId);
    if (!prod) return false;

    const newStock = prod.stock + delta;
    if (newStock < 0) {
      this.showToast(`Stok tidak mencukupi! Stok ${prod.name} saat ini ${prod.stock}, tidak bisa dikurangi ${Math.abs(delta)}.`, "danger");
      return false;
    }

    prod.stock = newStock;

    // Reflect the new stock in any open POS cart and clamp stale quantities.
    this.state.cart = this.state.cart
      .filter(item => item.product.id !== productId || newStock > 0)
      .map(item => item.product.id === productId
        ? { ...item, qty: Math.min(item.qty, newStock), product: { ...prod } }
        : item);

    this.syncProductStatuses();

    const now = new Date();
    const dateStr = customDate || `${window.KedaiDateHelpers.formatLocalDate(now)} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const usedUnit = unit || prod.unit || 'unit';

    this.state.inventoryLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-4)}`,
      date: dateStr,
      item: prod.name,
      productId: prod.id,
      change: delta >= 0 ? `+${delta} ${usedUnit}` : `${delta} ${usedUnit}`,
      type: type || "Penyesuaian",
      supplier: supplier || "-",
      user: this.state.user.name,
      note: note || "Koreksi stok manual"
    });

    this.notify();
    this.showToast(`Stok ${prod.name} diperbarui menjadi ${prod.stock} ${usedUnit}`, "success");
    return true;
  }

  // Customer CRM actions
  addCustomer(custData) {
    const newCust = {
      id: `cust-${Date.now()}`,
      name: custData.name.trim(),
      phone: custData.phone.trim(),
      email: (custData.email || '').trim(),
      waConsent: !!custData.waConsent,
      segment: custData.segment || 'Baru',
      joinedDate: window.KedaiDateHelpers.formatLocalDate(new Date()),
      stamps: 0,
      notes: (custData.notes || '').trim()
    };
    this.state.customers.unshift(newCust);
    this.notify();
    this.showToast(`Pelanggan "${newCust.name}" berhasil didaftarkan!`, "success");
    return newCust;
  }

  addLoyaltyStamp(customerId) {
    const cust = this.state.customers.find(c => c.id === customerId);
    if (!cust) return null;
    const target = Number(this.state.cafeInfo.loyaltyTarget) || 10;
    const currentStamps = Number(cust.stamps) || 0;
    cust.stamps = (currentStamps + 1) > target ? 1 : currentStamps + 1;
    this.notify();
    return { stamps: cust.stamps, target, reachedReward: cust.stamps >= target };
  }

  getCustomerStats(customerId) {
    const trxs = this.state.transactions
      .filter(t => t.customerId === customerId && t.status === 'Berhasil')
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    const totalSpent = trxs.reduce((s, t) => s + t.total, 0);
    const visitCount = trxs.length;
    const lastVisit = trxs.length > 0 ? trxs[0].date : '-';
    return { totalSpent, visitCount, lastVisit, transactions: trxs };
  }

  // Unified Transaction Filtering & Aggregation (Single Source of Truth)
  getTransactionsByPeriod(period = 'today') {
    const todayStr = window.KedaiDateHelpers.formatLocalDate(new Date());
    const d7 = window.KedaiDateHelpers.daysAgo(6);
    const d30 = window.KedaiDateHelpers.daysAgo(29);
    // Previous full windows are used only for dashboard period comparisons.
    const prev7Start = window.KedaiDateHelpers.daysAgo(13);
    const prev7End = window.KedaiDateHelpers.daysAgo(7);
    const prev30Start = window.KedaiDateHelpers.daysAgo(59);
    const prev30End = window.KedaiDateHelpers.daysAgo(30);

    return this.state.transactions.filter(t => {
      const trxDate = (t.date || '').slice(0, 10);
      if (period === 'today') return trxDate === todayStr;
      if (period === 'yesterday') return trxDate === window.KedaiDateHelpers.daysAgo(1);
      if (period === '7d') return trxDate >= d7 && trxDate <= todayStr;
      if (period === '30d') return trxDate >= d30 && trxDate <= todayStr;
      if (period === 'prev7d') return trxDate >= prev7Start && trxDate <= prev7End;
      if (period === 'prev30d') return trxDate >= prev30Start && trxDate <= prev30End;
      return true; // 'all'
    });
  }

  getAggregatedMetrics(period = 'today') {
    const periodTrxs = this.getTransactionsByPeriod(period);
    const successful = periodTrxs.filter(t => t.status === 'Berhasil');
    const pending = periodTrxs.filter(t => t.status === 'Pending');
    const cancelled = periodTrxs.filter(t => t.status === 'Dibatalkan' || t.status === 'Refunded');

    const grossRevenue = successful.reduce((s, t) => s + (Number(t.total) || 0), 0);
    const taxTotal = successful.reduce((s, t) => s + (Number(t.tax) || 0), 0);
    const serviceTotal = successful.reduce((s, t) => s + (Number(t.serviceCharge) || 0), 0);
    const discountTotal = successful.reduce((s, t) => s + (Number(t.discount) || 0), 0);
    // DPP excludes tax and service charge; gross profit includes service
    // income but never treats collected PB1 as revenue.
    const dppTotal = successful.reduce((s, t) => {
      const subtotal = Number(t.subtotal) || 0;
      const discount = Number(t.discount) || 0;
      return s + Math.max(0, subtotal - discount);
    }, 0);
    const netRevenue = dppTotal + serviceTotal;

    let hppTotal = 0;
    let productsSold = 0;
    const productMap = {};
    const categoryMap = { coffee: 0, 'non-coffee': 0, food: 0, snacks: 0, desserts: 0 };

    successful.forEach(t => {
      (t.items || []).forEach(item => {
        const qty = Number(item.qty) || 0;
        const rev = (Number(item.price) || 0) * qty;
        const prod = this.state.products.find(p => p.id === item.productId || p.name === item.name);
        const unitCost = Number(item.costPrice) || (prod ? Number(prod.costPrice) : Math.round((Number(item.price) || 0) * 0.45));
        const cat = item.category || (prod ? prod.category : 'coffee');

        productsSold += qty;
        hppTotal += unitCost * qty;
        categoryMap[cat] = (categoryMap[cat] || 0) + rev;

        if (!productMap[item.name]) {
          productMap[item.name] = {
            name: item.name,
            category: cat,
            sold: 0,
            revenue: 0,
            img: prod ? prod.image : 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=100&auto=format&fit=crop&q=80'
          };
        }
        productMap[item.name].sold += qty;
        productMap[item.name].revenue += rev;
      });
    });

    const grossProfit = netRevenue - hppTotal;
    const avgBasket = successful.length > 0 ? Math.round(grossRevenue / successful.length) : 0;

    // Payment method distribution computed directly from successful transactions.
    // Largest-remainder rounding keeps the displayed shares summing to 100%.
    const methods = ['QRIS', 'E-Wallet', 'Cash', 'Transfer Bank'];
    const paymentEntries = methods.map(m => {
      const matching = successful.filter(t => t.paymentMethod === m);
      const amount = matching.reduce((s, t) => s + t.total, 0);
      const raw = grossRevenue > 0 ? (amount / grossRevenue) * 100 : 0;
      return { method: m, count: matching.length, amount, raw };
    }).filter(pm => pm.count > 0);
    const shares = paymentEntries.map(pm => Math.floor(pm.raw));
    if (paymentEntries.length && grossRevenue > 0) {
      const remainder = 100 - shares.reduce((sum, value) => sum + value, 0);
      const byFraction = paymentEntries
        .map((pm, index) => ({ index, fraction: pm.raw - shares[index] }))
        .sort((a, b) => b.fraction - a.fraction);
      for (let i = 0; i < remainder; i += 1) {
        shares[byFraction[i % byFraction.length].index] += 1;
      }
    }
    const paymentDistribution = paymentEntries.map((pm, index) => ({
      method: pm.method,
      count: pm.count,
      amount: pm.amount,
      percentage: shares[index]
    }));

    // Weekly 7-day chart series (always last 7 days from transactions)
    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const dailySeries = [];
    for (let i = 6; i >= 0; i--) {
      const dateStr = window.KedaiDateHelpers.daysAgo(i);
      const dObj = new Date();
      dObj.setDate(dObj.getDate() - i);
      const dayLabel = `${dayNames[dObj.getDay()]} ${dObj.getDate()}/${dObj.getMonth() + 1}`;
      const dayTrxs = this.state.transactions.filter(t => t.status === 'Berhasil' && (t.date || '').startsWith(dateStr));
      const rev = dayTrxs.reduce((s, t) => s + t.total, 0);
      dailySeries.push({ date: dateStr, day: dayLabel, revenue: rev, orders: dayTrxs.length });
    }

    const bestSellers = Object.values(productMap).sort((a, b) => b.sold - a.sold).slice(0, 5);

    return {
      periodTrxs,
      successfulCount: successful.length,
      pendingCount: pending.length,
      cancelledCount: cancelled.length,
      totalCount: periodTrxs.length,
      grossRevenue,
      taxTotal,
      serviceTotal,
      discountTotal,
      dppTotal,
      netRevenue,
      hppTotal,
      grossProfit,
      avgBasket,
      productsSold,
      paymentDistribution,
      dailySeries,
      categoryMap,
      bestSellers
    };
  }

  // Settings updates
  updateSettings(cafeData, taxRate, serviceRate) {
    this.state.cafeInfo = {
      ...this.state.cafeInfo,
      ...cafeData,
      taxRate: taxRate !== undefined ? Number(taxRate) : this.state.cafeInfo.taxRate,
      serviceRate: serviceRate !== undefined ? Number(serviceRate) : this.state.cafeInfo.serviceRate
    };
    this.syncProductStatuses();
    this.notify();
    this.showToast("Pengaturan cafe & sistem berhasil disimpan!", "success");
  }

  updatePaymentConfig(cfg) {
    this.state.paymentConfig = {
      ...this.state.paymentConfig,
      ...cfg
    };
    this.notify();
    this.showToast("Preferensi pembayaran digital berhasil disimpan!", "success");
  }

  updateNotificationConfig(cfg) {
    this.state.notificationConfig = {
      ...this.state.notificationConfig,
      ...cfg
    };
    if (cfg && cfg.phone !== undefined) {
      this.state.cafeInfo.phone = cfg.phone;
    }
    this.notify();
    this.showToast("Pengaturan notifikasi berhasil diperbarui!", "success");
  }

  // Toast system
  showToast(message, type = "info") {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.setAttribute('role', 'status');
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'true');
      document.body.appendChild(container);
    }

    // Accept the shorthand used by older page handlers without degrading to a
    // neutral toast that screen readers never announce as an error.
    if (type === 'error') type = 'danger';

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    if (type === 'danger') toast.setAttribute('role', 'alert');

    let iconSvg = window.Icons.sparkles('w-5 h-5');
    if (type === 'success') iconSvg = window.Icons.check('w-5 h-5');
    if (type === 'danger') iconSvg = window.Icons.x('w-5 h-5');

    toast.innerHTML = `
      <span style="display:flex;align-items:center;">${iconSvg}</span>
      <span style="flex:1;">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

window.formatIDR = function (num) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(num || 0);
};

window.store = new StateStore();
