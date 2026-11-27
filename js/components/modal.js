// KedaiPay shared modal behaviour: dialog semantics, Escape/backdrop close,
// focus trap and focus restoration. Works with the existing inline templates.
(function () {
  const bound = new WeakSet();
  const meta = new WeakMap();

  function dialogLabel(overlay) {
    const dialog = overlay.querySelector('.modal-dialog');
    if (!dialog) return null;
    const heading = dialog.querySelector('h1, h2, h3, h4, [style*="font-weight: 700"], [style*="font-weight: 800"]');
    if (!heading) return null;
    const text = (heading.textContent || '').trim();
    if (!text) return null;
    if (!heading.id) heading.id = `modal-title-${Math.random().toString(36).slice(2, 9)}`;
    return heading.id;
  }

  function restoreFocus(overlay) {
    const info = meta.get(overlay);
    if (info && info.trigger && info.trigger.isConnected && typeof info.trigger.focus === 'function') {
      info.trigger.focus({ preventScroll: true });
    }
  }

  function close(overlayOrId) {
    const overlay = typeof overlayOrId === 'string'
      ? document.getElementById(overlayOrId)
      : overlayOrId;
    if (!overlay) return;
    overlay.remove();
    restoreFocus(overlay);
  }

  function bind(overlay) {
    if (!overlay || bound.has(overlay)) return;
    bound.add(overlay);

    const dialog = overlay.querySelector('.modal-dialog');
    const trigger = document.activeElement && document.activeElement !== document.body
      ? document.activeElement
      : null;
    meta.set(overlay, { trigger });

    overlay.setAttribute('role', 'presentation');
    if (window.enhanceAccessibility) window.enhanceAccessibility(overlay);
    if (dialog) {
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      const labelledBy = dialogLabel(overlay);
      if (labelledBy) dialog.setAttribute('aria-labelledby', labelledBy);
      else dialog.setAttribute('aria-label', 'Dialog KedaiPay');
      if (!dialog.hasAttribute('tabindex')) dialog.setAttribute('tabindex', '-1');
    }

    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) close(overlay);
    });

    overlay.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close(overlay);
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;

      const focusables = Array.from(dialog.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter(el => el.offsetParent !== null || el === document.activeElement);

      if (focusables.length === 0) {
        event.preventDefault();
        dialog.focus({ preventScroll: true });
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const focusTarget = dialog
      ? (dialog.querySelector('input:not([type="hidden"]), select, textarea') || dialog.querySelector('button') || dialog)
      : null;
    if (focusTarget && typeof focusTarget.focus === 'function') {
      focusTarget.focus({ preventScroll: true });
    }
  }

  function scan(root) {
    const scope = root || document;
    if (!scope.querySelectorAll) return;
    scope.querySelectorAll('.modal-overlay.active').forEach(bind);
  }

  document.addEventListener('DOMContentLoaded', () => {
    scan(document);

    const observer = new MutationObserver(mutations => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType !== 1) return;
          if (node.matches && node.matches('.modal-overlay.active')) bind(node);
          if (node.querySelectorAll) node.querySelectorAll('.modal-overlay.active').forEach(bind);
        });
        mutation.removedNodes.forEach(node => {
          if (node.nodeType !== 1) return;
          if (node.matches && node.matches('.modal-overlay')) restoreFocus(node);
          if (node.querySelectorAll) node.querySelectorAll('.modal-overlay').forEach(restoreFocus);
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      const overlays = document.querySelectorAll('.modal-overlay.active');
      if (overlays.length === 0) return;
      event.preventDefault();
      close(overlays[overlays.length - 1]);
    });
  });

  window.ModalHelper = { bind, close, scan };
})();
