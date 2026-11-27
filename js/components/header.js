// KedaiPay Reusable Header Component
const HeaderComponent = {
  render(state) {
    const today = new Date().toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    return `
      <header class="top-header">
        <div style="display: flex; align-items: center; gap: 1rem;">
          <button id="btn-toggle-sidebar" class="btn btn-secondary btn-sm" title="Toggle Sidebar" style="padding: 0.5rem; border-radius: 8px;">
            ${window.Icons.menu('w-5 h-5')}
          </button>
          <div>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="font-weight: 700; font-size: 1.05rem; color: #111827;">${state.cafeInfo.name}</span>
              <span class="badge badge-success" style="font-size: 0.7rem;">
                <span style="width: 6px; height: 6px; border-radius: 50%; background: #16A34A; display: inline-block;"></span>
                Online
              </span>
            </div>
            <div style="font-size: 0.8125rem; color: #6B7280; display: flex; align-items: center; gap: 0.25rem;">
              <span>${state.cafeInfo.branch}</span>
              <span>•</span>
              <span style="color: #0F766E; font-weight: 500;">Kasir Aktif</span>
            </div>
          </div>
        </div>

        <div style="display: flex; align-items: center; gap: 1rem;">
          <!-- Quick Date Display -->
          <div style="display: flex; align-items: center; gap: 0.5rem; background: #F9FAFB; padding: 0.4rem 0.85rem; border-radius: 8px; border: 1px solid #E5E7EB; font-size: 0.8125rem; color: #4B5563;">
            <span style="color: #0F766E;">📅</span>
            <span>${today}</span>
          </div>

          <!-- Quick Action: Go To POS -->
          <button onclick="window.store.setRoute('pos')" class="btn btn-accent btn-sm" style="font-weight: 600; box-shadow: 0 2px 6px rgba(163, 217, 119, 0.4);">
            ${window.Icons.pos('w-4 h-4')}
            <span>Buka Kasir POS</span>
          </button>

          <!-- Notification Bell -->
          <div style="position: relative;">
            <button id="btn-notification" class="btn btn-secondary btn-sm" style="padding: 0.5rem; border-radius: 50%; position: relative;">
              ${window.Icons.bell('w-5 h-5 text-gray-600')}
              <span style="position: absolute; top: -2px; right: -2px; width: 8px; height: 8px; background: #DC2626; border-radius: 50%; border: 2px solid white;"></span>
            </button>
          </div>

          <!-- User Profile -->
          <div style="display: flex; align-items: center; gap: 0.75rem; padding-left: 0.5rem; border-left: 1px solid #E5E7EB;">
            <img src="${state.user.avatar}" alt="${state.user.name}" style="width: 38px; height: 38px; border-radius: 50%; object-fit: cover; border: 2px solid #0F766E;" />
            <div style="line-height: 1.2;">
              <div style="font-weight: 600; font-size: 0.875rem; color: #111827;">${state.user.name}</div>
              <div style="font-size: 0.75rem; color: #0F766E; font-weight: 500;">${state.user.role}</div>
            </div>
          </div>
        </div>
      </header>
    `;
  }
};

window.HeaderComponent = HeaderComponent;
