// KedaiPay Reusable Header Component
const HeaderComponent = {
  render(state) {
    const now = new Date();
    const today = now.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    const lowStockCount = state.products.filter(p => p.active !== false && p.stock > 0 && p.stock < (state.cafeInfo.lowStockThreshold || 15)).length;
    const outStockCount = state.products.filter(p => p.active !== false && p.stock === 0).length;
    const alertTotal = lowStockCount + outStockCount;

    return `
      <header class="top-header no-print">
        <div style="display: flex; align-items: center; gap: 0.875rem; min-width: 0;">
          <button id="btn-toggle-sidebar" class="btn btn-secondary btn-sm" title="Buka/Tutup Menu Navigasi" aria-label="Toggle Sidebar" style="padding: 0 0.6rem; min-height: 36px; border-radius: 8px; flex-shrink: 0;">
            ${window.Icons.menu('w-5 h-5')}
          </button>
          <div style="min-width: 0;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="font-weight: 700; font-size: 0.975rem; color: #111827; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${state.cafeInfo.name}</span>
              <span class="badge badge-success" style="font-size: 0.7rem;">
                <span style="width: 6px; height: 6px; border-radius: 50%; background: #16A34A; display: inline-block;"></span>
                Online
              </span>
            </div>
            <div style="font-size: 0.78rem; color: #6B7280; display: flex; align-items: center; gap: 0.3rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
              <span>${state.cafeInfo.branch}</span>
              <span>•</span>
              <span style="color: #0F766E; font-weight: 600;">Kasir Aktif</span>
            </div>
          </div>
        </div>

        <div style="display: flex; align-items: center; gap: 0.75rem; flex-shrink: 1; min-width: 0;">
          <!-- Current Date & Time Pill -->
          <div class="header-date-pill" title="Tanggal & Waktu Sistem">
            <span style="color: #0F766E;">📅</span>
            <span>${today} • ${timeStr} WIB</span>
          </div>

          <!-- Quick Action: Go To POS -->
          <button onclick="window.store.setRoute('pos')" class="btn btn-accent btn-sm" title="Buka Terminal Kasir POS" style="font-weight: 600;">
            ${window.Icons.pos('w-4 h-4')}
            <span class="header-quick-pos-text">Buka Kasir POS</span>
          </button>

          <!-- Notification Bell -->
          <div style="position: relative;">
            <button id="btn-notification" class="btn btn-secondary btn-sm" title="Notifikasi Sistem (${alertTotal} peringatan stok)" aria-label="Notifikasi" style="padding: 0; width: 36px; min-height: 36px; border-radius: 50%; position: relative;">
              ${window.Icons.bell('w-4 h-4')}
              ${alertTotal > 0 ? `
                <span style="position: absolute; top: -2px; right: -2px; min-width: 16px; height: 16px; padding: 0 4px; background: #DC2626; color: #FFFFFF; font-size: 0.65rem; font-weight: 700; border-radius: 9999px; display: flex; align-items: center; justify-content: center; border: 2px solid white;">
                  ${alertTotal}
                </span>
              ` : ''}
            </button>
          </div>

          <!-- User Profile -->
          <div style="display: flex; align-items: center; gap: 0.65rem; padding-left: 0.65rem; border-left: 1px solid #E5E7EB;">
            <img src="${state.user.avatar}" alt="${state.user.name}" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 2px solid #0F766E; flex-shrink: 0;" />
            <div class="header-user-info">
              <div style="font-weight: 600; font-size: 0.85rem; color: #111827;">${state.user.name}</div>
              <div style="font-size: 0.72rem; color: #0F766E; font-weight: 600;">${state.user.role}</div>
            </div>
          </div>
        </div>
      </header>
    `;
  }
};

window.HeaderComponent = HeaderComponent;
