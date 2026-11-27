// KedaiPay Reusable Sidebar Component
const SidebarComponent = {
  render(state) {
    const isCollapsed = state.sidebarCollapsed;
    const isMobileOpen = state.mobileSidebarOpen;
    const current = state.currentRoute;

    const navItems = [
      { id: 'dashboard', label: 'Overview', icon: 'dashboard' },
      { id: 'pos', label: 'Point of Sale', icon: 'pos', badge: 'Live' },
      { id: 'transactions', label: 'Transactions', icon: 'transactions' },
      { id: 'products', label: 'Products & Menu', icon: 'products' },
      { id: 'inventory', label: 'Inventory', icon: 'inventory' },
      { id: 'customers', label: 'Customers', icon: 'customers' },
      { id: 'reports', label: 'Reports & Analytics', icon: 'reports' },
      { id: 'payment-methods', label: 'Payment Methods', icon: 'payment' },
      { id: 'settings', label: 'Settings', icon: 'settings' }
    ];

    return `
      <!-- Mobile Drawer Backdrop -->
      <div class="sidebar-backdrop ${isMobileOpen ? 'active' : ''}" onclick="window.store.closeMobileSidebar()"></div>

      <aside class="sidebar no-print ${isCollapsed ? 'collapsed' : ''} ${isMobileOpen ? 'mobile-open' : ''}" id="app-sidebar" aria-label="Navigasi Utama">
        <!-- Logo Area -->
        <div style="height: var(--header-height); padding: 0 1.15rem; border-bottom: 1px solid #E5E7EB; display: flex; align-items: center; justify-content: ${isCollapsed && !isMobileOpen ? 'center' : 'space-between'}; flex-shrink: 0;">
          <a href="#/landing" style="display: flex; align-items: center; gap: 0.7rem; text-decoration: none;">
            <div style="width: 38px; height: 38px; border-radius: 10px; background: linear-gradient(135deg, #0F766E 0%, #134E4A 100%); display: flex; align-items: center; justify-content: center; color: #FFFFFF; box-shadow: 0 4px 10px rgba(15, 118, 110, 0.25); flex-shrink: 0;">
              ${window.Icons.coffee('w-5 h-5')}
            </div>
            ${(!isCollapsed || isMobileOpen) ? `
              <div>
                <span style="font-size: 1.2rem; font-weight: 800; color: #134E4A; letter-spacing: -0.03em;">Kedai<span style="color: #0F766E;">Pay</span></span>
                <span style="display: block; font-size: 0.65rem; font-weight: 700; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">UMKM Platform</span>
              </div>
            ` : ''}
          </a>
          ${isMobileOpen ? `
            <button onclick="window.store.closeMobileSidebar()" class="btn btn-secondary btn-sm" aria-label="Tutup Menu" style="padding: 0; width: 32px; min-height: 32px;">
              ${window.Icons.x('w-4 h-4')}
            </button>
          ` : ''}
        </div>

        <!-- Navigation Links -->
        <nav style="flex: 1; padding: 0.85rem 0; overflow-y: auto;">
          ${navItems.map(item => {
            const isActive = current === item.id;
            const iconSvg = window.Icons[item.icon] ? window.Icons[item.icon]('w-5 h-5') : window.Icons.sparkles('w-5 h-5');

            return `
              <a href="#/${item.id}" 
                 class="sidebar-nav-item ${isActive ? 'active' : ''}" 
                 title="${item.label}"
                 style="${isCollapsed && !isMobileOpen ? 'justify-content: center; padding: 0.65rem 0;' : ''}">
                <span style="display: flex; align-items: center; flex-shrink: 0;">${iconSvg}</span>
                ${(!isCollapsed || isMobileOpen) ? `
                  <span style="flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.label}</span>
                  ${item.badge ? `<span class="badge badge-primary" style="font-size: 0.65rem;">${item.badge}</span>` : ''}
                ` : ''}
              </a>
            `;
          }).join('')}
        </nav>

        <!-- Subscription Box -->
        ${(!isCollapsed || isMobileOpen) ? `
          <div style="padding: 0.9rem; margin: 0 0.75rem 0.75rem; background: linear-gradient(135deg, rgba(15, 118, 110, 0.08) 0%, rgba(163, 217, 119, 0.16) 100%); border-radius: 12px; border: 1px solid rgba(15, 118, 110, 0.15);">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.35rem;">
              <span style="font-weight: 700; font-size: 0.8rem; color: #134E4A;">Paket Bisnis UMKM</span>
              <span class="badge badge-success" style="font-size: 0.65rem;">Aktif</span>
            </div>
            <p style="font-size: 0.72rem; color: #4B5563; margin-bottom: 0.5rem;">Semua fitur QRIS, POS kasir, dan laporan tanpa limit.</p>
            <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.7rem; color: #6B7280;">
              <span>Masa aktif: 320 Hari</span>
              <a href="#/settings" style="color: #0F766E; font-weight: 700; text-decoration: none;">Kelola</a>
            </div>
          </div>
        ` : ''}

        <!-- Visually Separated Logout Section -->
        <div style="padding: 0.75rem; border-top: 1px solid #E5E7EB; background: #FAFAFA;">
          <button onclick="window.store.logout()" 
                  class="sidebar-nav-item" 
                  title="Keluar (Logout)"
                  style="width: calc(100% - 1.5rem); border: none; background: transparent; color: #DC2626; margin: 0 auto; ${isCollapsed && !isMobileOpen ? 'justify-content: center; padding: 0.65rem 0;' : ''}">
            <span style="display: flex; align-items: center; flex-shrink: 0;">${window.Icons.logout('w-5 h-5')}</span>
            ${(!isCollapsed || isMobileOpen) ? `<span>Keluar (Logout)</span>` : ''}
          </button>
        </div>
      </aside>
    `;
  }
};

window.SidebarComponent = SidebarComponent;
