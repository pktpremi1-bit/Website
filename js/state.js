// KedaiPay Reactive State Store & Business Logic
class StateStore {
  constructor() {
    this.storageKey = 'kedaipay_store_v1';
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
          cart: parsed.cart || [],
          posCustomer: parsed.posCustomer || 'Meja 01',
          posPaymentMethod: parsed.posPaymentMethod || 'QRIS',
          posDiscount: parsed.posDiscount || 0,
          posNotes: parsed.posNotes || '',
          activeModal: null
        };
      } catch (e) {
        this.resetDefaults();
      }
    } else {
      this.resetDefaults();
    }

    // Bind hash change for SPA navigation
    window.addEventListener('hashchange', () => {
      const route = window.location.hash.replace('#/', '').replace('#', '') || 'landing';
      this.setRoute(route);
    });
  }

  resetDefaults() {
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
      cafeInfo: { ...window.InitialData.cafeInfo },
      products: [...window.InitialData.products],
      transactions: [...window.InitialData.transactions],
      inventoryLogs: [...window.InitialData.inventoryLogs],
      cart: [
        { product: window.InitialData.products[0], qty: 2 },
        { product: window.InitialData.products[9], qty: 1 }
      ],
      posCustomer: "Meja 04",
      posPaymentMethod: "QRIS",
      posDiscount: 0,
      posNotes: "Less ice untuk kopi susu",
      activeModal: null
    };
    this.persist();
  }

  persist() {
    try {
      const toSave = {
        user: this.state.user,
        isLoggedIn: this.state.isLoggedIn,
        cafeInfo: this.state.cafeInfo,
        products: this.state.products,
        transactions: this.state.transactions,
        inventoryLogs: this.state.inventoryLogs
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
    this.listeners.forEach(fn => fn(this.state));
    this.persist();
  }

  setRoute(route) {
    if (!route) route = 'landing';
    this.state.currentRoute = route;
    if (window.location.hash !== `#/${route}`) {
      window.location.hash = `#/${route}`;
    }
    this.notify();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleSidebar() {
    this.state.sidebarCollapsed = !this.state.sidebarCollapsed;
    this.notify();
  }

  login(email, password) {
    this.state.isLoggedIn = true;
    this.setRoute('dashboard');
    this.showToast("Selamat datang kembali, Arief! Dashboard siap digunakan.", "success");
  }

  logout() {
    this.state.isLoggedIn = false;
    this.setRoute('landing');
    this.showToast("Anda telah keluar dari sistem KedaiPay.", "info");
  }

  // Cart operations for POS
  addToCart(productId) {
    const product = this.state.products.find(p => p.id === productId);
    if (!product) return;

    if (product.stock <= 0) {
      this.showToast(`Stok ${product.name} habis!`, "danger");
      return;
    }

    const existingIndex = this.state.cart.findIndex(item => item.product.id === productId);
    if (existingIndex > -1) {
      if (this.state.cart[existingIndex].qty >= product.stock) {
        this.showToast(`Jumlah melebihi stok tersedia (${product.stock})`, "warning");
        return;
      }
      this.state.cart[existingIndex].qty += 1;
    } else {
      this.state.cart.push({ product, qty: 1 });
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
      const newQty = this.state.cart[index].qty + delta;
      const product = this.state.cart[index].product;
      if (newQty <= 0) {
        this.removeFromCart(productId);
      } else if (newQty > product.stock) {
        this.showToast(`Maksimal stok tercapai (${product.stock})`, "warning");
      } else {
        this.state.cart[index].qty = newQty;
        this.notify();
      }
    }
  }

  clearCart() {
    this.state.cart = [];
    this.state.posDiscount = 0;
    this.state.posNotes = '';
    this.notify();
  }

  getCartCalculations() {
    const subtotal = this.state.cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
    const discount = this.state.posDiscount || 0;
    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = Math.round(taxableAmount * (this.state.cafeInfo.taxRate || 0.1));
    const total = taxableAmount + tax;
    return { subtotal, discount, tax, total };
  }

  // Create simulated checkout transaction
  processCheckout(tenderAmount = null) {
    const { subtotal, tax, total } = this.getCartCalculations();
    if (this.state.cart.length === 0) {
      this.showToast("Keranjang belanja masih kosong!", "warning");
      return null;
    }

    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 5);
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const trxId = `KP-${now.getFullYear()}${(now.getMonth()+1).toString().padStart(2,'0')}${now.getDate().toString().padStart(2,'0')}-${randomSuffix}`;

    const newTrx = {
      id: trxId,
      date: dateStr,
      customer: `${this.state.posCustomer || 'Pelanggan Walk-in'}`,
      items: this.state.cart.map(item => ({
        name: item.product.name,
        qty: item.qty,
        price: item.product.price
      })),
      subtotal,
      tax,
      total,
      paymentMethod: this.state.posPaymentMethod,
      tenderAmount: tenderAmount || total,
      change: tenderAmount ? Math.max(0, tenderAmount - total) : 0,
      notes: this.state.posNotes,
      status: "Berhasil"
    };

    // Deduct stock
    this.state.cart.forEach(cartItem => {
      const prod = this.state.products.find(p => p.id === cartItem.product.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - cartItem.qty);
        if (prod.stock === 0) prod.status = "Habis";
        else if (prod.stock < 15) prod.status = "Hampir Habis";
      }
    });

    // Record inventory log
    this.state.inventoryLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-4)}`,
      date: dateStr,
      item: `Penjualan Kasir POS (${this.state.cart.length} menu)`,
      change: `-${this.state.cart.reduce((s, i) => s + i.qty, 0)} items`,
      type: "Penjualan",
      user: this.state.user.name,
      note: `Transaksi ${trxId}`
    });

    this.state.transactions.unshift(newTrx);
    this.clearCart();
    this.notify();
    return newTrx;
  }

  // Product management actions
  addProduct(prodData) {
    const newProd = {
      id: `prod-${Date.now()}`,
      name: prodData.name,
      category: prodData.category,
      price: Number(prodData.price) || 0,
      costPrice: Number(prodData.costPrice) || 0,
      stock: Number(prodData.stock) || 0,
      sku: prodData.sku || `KDA-${Math.floor(100+Math.random()*900)}`,
      status: Number(prodData.stock) === 0 ? "Habis" : (Number(prodData.stock) < 15 ? "Hampir Habis" : "Tersedia"),
      image: prodData.image || "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80",
      description: prodData.description || "Menu spesial racikan KedaiPay."
    };
    this.state.products.unshift(newProd);
    this.notify();
    this.showToast(`Produk "${newProd.name}" berhasil ditambahkan!`, "success");
  }

  updateProduct(id, updatedData) {
    const index = this.state.products.findIndex(p => p.id === id);
    if (index > -1) {
      const stock = Number(updatedData.stock);
      const status = stock === 0 ? "Habis" : (stock < 15 ? "Hampir Habis" : "Tersedia");
      this.state.products[index] = {
        ...this.state.products[index],
        ...updatedData,
        stock,
        status,
        price: Number(updatedData.price) || this.state.products[index].price,
        costPrice: Number(updatedData.costPrice) || this.state.products[index].costPrice
      };
      this.notify();
      this.showToast("Perubahan produk berhasil disimpan!", "success");
    }
  }

  deleteProduct(id) {
    const prod = this.state.products.find(p => p.id === id);
    this.state.products = this.state.products.filter(p => p.id !== id);
    this.notify();
    this.showToast(`Produk "${prod ? prod.name : id}" dihapus.`, "info");
  }

  // Inventory adjustment
  adjustStock(productId, delta, type, note) {
    const prod = this.state.products.find(p => p.id === productId);
    if (!prod) return;

    prod.stock = Math.max(0, prod.stock + delta);
    prod.status = prod.stock === 0 ? "Habis" : (prod.stock < 15 ? "Hampir Habis" : "Tersedia");

    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 5);
    this.state.inventoryLogs.unshift({
      id: `LOG-${Date.now().toString().slice(-4)}`,
      date: dateStr,
      item: prod.name,
      change: delta > 0 ? `+${delta}` : `${delta}`,
      type: type || "Penyesuaian",
      user: this.state.user.name,
      note: note || "Koreksi stok manual"
    });

    this.notify();
    this.showToast(`Stok ${prod.name} diperbarui menjadi ${prod.stock}`, "success");
  }

  // Settings update
  updateSettings(cafeData, taxRate, serviceRate) {
    this.state.cafeInfo = {
      ...this.state.cafeInfo,
      ...cafeData,
      taxRate: parseFloat(taxRate) || 0.1,
      serviceRate: parseFloat(serviceRate) || 0.05
    };
    this.notify();
    this.showToast("Pengaturan cafe & sistem berhasil disimpan!", "success");
  }

  // Toast system
  showToast(message, type = "info") {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconSvg = window.Icons.sparkles('w-5 h-5 text-teal-600');
    if (type === 'success') iconSvg = window.Icons.check('w-5 h-5 text-green-600');
    if (type === 'danger') iconSvg = window.Icons.x('w-5 h-5 text-red-600');
    if (type === 'warning') iconSvg = window.Icons.alert ? window.Icons.alert('w-5 h-5 text-amber-500') : window.Icons.sparkles('w-5 h-5 text-amber-500');

    toast.innerHTML = `
      <span>${iconSvg}</span>
      <span class="flex-1">${message}</span>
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

// Helpers
window.formatIDR = function(num) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(num || 0);
};

window.store = new StateStore();
