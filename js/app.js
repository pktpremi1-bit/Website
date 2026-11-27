// KedaiPay Application Main Orchestrator & Router
(function() {
  function renderApp() {
    const root = document.getElementById('app-root');
    if (!root) return;

    const state = window.store.state;
    const route = state.currentRoute || 'landing';

    // Standalone Public Pages (No Dashboard Shell)
    if (route === 'landing') {
      root.innerHTML = window.LandingPage.render(state);
      return;
    }

    if (route === 'login') {
      root.innerHTML = window.LoginPage.render(state);
      return;
    }

    // Admin Dashboard Shell
    let pageContent = '';
    switch (route) {
      case 'dashboard':
        pageContent = window.DashboardPage.render(state);
        break;
      case 'pos':
        pageContent = window.POSPage.render(state);
        break;
      case 'transactions':
        pageContent = window.TransactionsPage.render(state);
        break;
      case 'products':
        pageContent = window.ProductsPage.render(state);
        break;
      case 'inventory':
        pageContent = window.InventoryPage.render(state);
        break;
      case 'reports':
        pageContent = window.ReportsPage.render(state);
        break;
      case 'settings':
        pageContent = window.SettingsPage.render(state);
        break;
      case 'payment-methods':
        window.SettingsPage.activeTab = 'payments';
        pageContent = window.SettingsPage.render(state);
        break;
      case 'customers':
        pageContent = `
          <div class="page-wrapper">
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem;">Data Pelanggan Cafe</h1>
            <p style="color: #6B7280; font-size: 0.875rem; margin-bottom: 1.5rem;">Daftar pelanggan terdaftar, loyalty stamp program, dan riwayat kunjungan.</p>
            <div class="card" style="padding: 2rem; text-align: center;">
              <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">👥</div>
              <h3 style="font-size: 1.25rem; font-weight: 700; color: #111827;">Loyalty Stamp & Membership UMKM</h3>
              <p style="color: #6B7280; font-size: 0.875rem; max-width: 500px; margin: 0.5rem auto 1.5rem;">
                Program reward pelanggan otomatis: Beli 9 Kopi Gratis 1 Kopi. Terhubung langsung dengan nomor WhatsApp pelanggan saat scan QRIS di kasir.
              </p>
              <button onclick="window.store.showToast('Program loyalty membership siap digunakan di kasir POS!', 'success')" class="btn btn-primary">
                Aktifkan Program Loyalty
              </button>
            </div>
          </div>
        `;
        break;
      default:
        pageContent = window.DashboardPage.render(state);
    }

    root.innerHTML = `
      <div class="app-container">
        <!-- Sidebar Navigation -->
        ${window.SidebarComponent.render(state)}

        <!-- Main Wrapper -->
        <div class="main-content">
          <!-- Top Header -->
          ${window.HeaderComponent.render(state)}

          <!-- Dynamic Page Route Content -->
          <main style="flex: 1;">
            ${pageContent}
          </main>
        </div>
      </div>
    `;

    // Bind sidebar collapse
    const toggleBtn = document.getElementById('btn-toggle-sidebar');
    if (toggleBtn) {
      toggleBtn.onclick = () => {
        window.store.toggleSidebar();
      };
    }

    // Bind notification bell
    const bellBtn = document.getElementById('btn-notification');
    if (bellBtn) {
      bellBtn.onclick = () => {
        window.store.showToast("Stok Biji Kopi Aceh Gayo habis (0 cup) • Segera restock!", "warning");
      };
    }
  }

  window.renderApp = renderApp;

  // Initialize and subscribe
  document.addEventListener('DOMContentLoaded', () => {
    window.store.subscribe(() => {
      renderApp();
    });
    renderApp();
  });
})();
