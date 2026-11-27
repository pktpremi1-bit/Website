// KedaiPay Application Main Orchestrator & Router
(function() {

  // Runtime a11y pass for the inline-HTML page templates: associate visible
  // label text with controls, name icon-only buttons and expose filter state.
  function enhanceAccessibility(scope) {
    const root = scope || document;

    root.querySelectorAll('input, select, textarea').forEach(el => {
      if (el.hasAttribute('aria-label') || el.hasAttribute('aria-labelledby')) return;
      const labelText = el.labels
        ? Array.from(el.labels).map(label => (label.textContent || '').trim()).filter(Boolean).join(' ')
        : '';
      if (labelText) {
        el.setAttribute('aria-label', labelText.replace(/\s*\*\s*$/, ''));
        return;
      }
      if (el.closest('label.toggle-switch')) {
        const row = el.closest('label.toggle-switch').parentElement;
        const rowText = row
          ? Array.from(row.children).map(child => (child.textContent || '').trim()).filter(Boolean).join(' ')
          : '';
        el.setAttribute('aria-label', rowText || 'Aktifkan fitur');
        return;
      }
      const previousLabel = el.previousElementSibling;
      if (previousLabel && previousLabel.tagName === 'LABEL') {
        const text = (previousLabel.textContent || '').trim();
        if (text) {
          el.setAttribute('aria-label', text.replace(/\s*\*\s*$/, ''));
          return;
        }
      }
      const placeholder = el.getAttribute('placeholder');
      if (placeholder) el.setAttribute('aria-label', placeholder);
      else if (el.id) el.setAttribute('aria-label', el.id.replace(/[-_]/g, ' '));
    });

    root.querySelectorAll('button').forEach(btn => {
      const text = (btn.textContent || '').trim();
      if (btn.hasAttribute('aria-label') || btn.hasAttribute('title') || text) return;
      if (btn.querySelector('svg') || btn.querySelector('img')) {
        btn.setAttribute('aria-label', 'Tombol aksi');
      }
    });

    root.querySelectorAll('button[onclick]').forEach(btn => {
      const handler = btn.getAttribute('onclick') || '';
      if (!/set(?:Period|Category|Filter|Segment|PaymentMethod|Tab)\(/.test(handler)) return;
      if (btn.hasAttribute('aria-pressed')) return;
      const style = btn.getAttribute('style') || '';
      const active = btn.classList.contains('active') ||
        /background:\s*#0F766E|background:\s*#134E4A|color:\s*white/i.test(style);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Make clickable table rows reachable by keyboard without duplicating the
    // handlers already written into the templates.
    root.querySelectorAll('tr[onclick], td[onclick]').forEach(el => {
      const handler = el.getAttribute('onclick') || '';
      if (/event\.stopPropagation/.test(handler)) return;
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      if (!el.hasAttribute('aria-label')) {
        el.setAttribute('aria-label', (el.textContent || '').trim().slice(0, 90) || 'Buka detail');
      }
      if (el.tagName !== 'TR' && !el.hasAttribute('role')) el.setAttribute('role', 'button');
      if (!el.dataset.a11yClickBound) {
        el.dataset.a11yClickBound = '1';
        el.addEventListener('keydown', (event) => {
          if (event.target !== el) return;
          if (event.key !== 'Enter' && event.key !== ' ') return;
          event.preventDefault();
          el.click();
        });
      }
    });

    // Scrollable tables need a keyboard-focusable region and a visible
    // scrollbar so narrow screens expose the overflow affordance.
    root.querySelectorAll('.table-responsive').forEach(el => {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      if (!el.hasAttribute('role')) el.setAttribute('role', 'region');
      if (!el.hasAttribute('aria-label')) {
        el.setAttribute('aria-label', 'Tabel; gulir horizontal untuk melihat semua kolom');
      }
    });

    root.querySelectorAll('#cash-error-msg, #payment-fail-banner').forEach(el => {
      el.setAttribute('role', 'alert');
    });
  }

  window.enhanceAccessibility = enhanceAccessibility;

  function renderApp() {
    const root = document.getElementById('app-root');
    if (!root) return;

    // Re-rendering replaces the whole shell. Remember the focused control and
    // caret so typing in filters (and keyboard navigation) is not interrupted.
    const previousFocus = document.activeElement;
    const focusId = previousFocus && previousFocus.id ? previousFocus.id : null;
    const selection = previousFocus && typeof previousFocus.selectionStart === 'number'
      ? { start: previousFocus.selectionStart, end: previousFocus.selectionEnd }
      : null;
    const restoreFocus = () => {
      if (!focusId) return;
      const el = document.getElementById(focusId);
      if (!el || typeof el.focus !== 'function') return;
      el.focus({ preventScroll: true });
      if (selection && typeof el.setSelectionRange === 'function') {
        el.setSelectionRange(selection.start, selection.end);
      }
    };

    const state = window.store.state;
    const route = state.currentRoute || 'landing';

    // --- Standalone Public Pages (No Dashboard Shell) ---
    if (route === 'landing') {
      root.innerHTML = window.LandingPage.render(state);
      enhanceAccessibility(root);
      restoreFocus();
      return;
    }

    if (route === 'login') {
      root.innerHTML = window.LoginPage.render(state);
      enhanceAccessibility(root);
      restoreFocus();
      return;
    }

    // --- Protected Dashboard Shell ---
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
      case 'customers':
        pageContent = window.CustomersPage.render(state);
        break;
      case 'settings':
        pageContent = window.SettingsPage.render(state);
        break;
      case 'payment-methods':
        window.SettingsPage.activeTab = 'payments';
        pageContent = window.SettingsPage.render(state);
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

          <!-- Dynamic Page Content -->
          <main style="flex: 1; overflow: auto;">
            ${pageContent}
          </main>
        </div>
      </div>
    `;

    enhanceAccessibility(root);
    document.body.classList.toggle('has-pos', route === 'pos');

    // Bind sidebar toggle
    const toggleBtn = document.getElementById('btn-toggle-sidebar');
    if (toggleBtn) {
      toggleBtn.onclick = () => window.store.toggleSidebar();
    }

    // Mobile sidebar backdrop close
    const backdrop = document.getElementById('sidebar-backdrop');
    if (backdrop) {
      backdrop.onclick = () => window.store.toggleSidebar();
    }

    // Notification bell — show low stock alert
    const bellBtn = document.getElementById('btn-notification');
    if (bellBtn) {
      bellBtn.onclick = () => {
        const threshold = window.store.state.cafeInfo.lowStockThreshold || 15;
        const lowStock = window.store.state.products.filter(p => p.stock > 0 && p.stock < threshold);
        if (lowStock.length > 0) {
          const names = lowStock.slice(0, 2).map(p => p.name).join(', ');
          const extra = lowStock.length > 2 ? ` +${lowStock.length - 2} lainnya` : '';
          window.store.showToast(`⚠️ Stok menipis: ${names}${extra} — segera restock!`, 'warning');
        } else {
          window.store.showToast('✅ Semua stok dalam kondisi aman.', 'success');
        }
      };
    }

    restoreFocus();
  }

  window.renderApp = renderApp;

  // Initialize and subscribe to state changes
  document.addEventListener('DOMContentLoaded', () => {
    window.store.subscribe(() => {
      renderApp();
    });
    renderApp();

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (document.querySelector('.modal-overlay.active')) return;
      if (window.LandingPage && window.LandingPage.mobileMenuOpen) {
        window.LandingPage.closeMobileMenu();
        return;
      }
      window.store.closeMobileSidebar();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 992) {
        window.store.closeMobileSidebar();
        if (window.LandingPage && window.LandingPage.mobileMenuOpen) {
          window.LandingPage.closeMobileMenu();
        }
      }
    });
  });

})();
