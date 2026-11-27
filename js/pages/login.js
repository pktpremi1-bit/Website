// KedaiPay Login Page Component (Refined Split-Screen & Secure Inputs)
const LoginPage = {
  showPassword: false,

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
    const input = document.getElementById('login-pass');
    const btn = document.getElementById('btn-toggle-pass');
    if (input) {
      input.type = this.showPassword ? 'text' : 'password';
    }
    if (btn) {
      btn.setAttribute('aria-label', this.showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi');
      btn.innerHTML = this.showPassword ? '🙈' : window.Icons.eye('w-4 h-4');
    }
  },

  handleFormSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-pass').value;
    if (!email || pass.length < 6) {
      window.store.showToast('Masukkan email valid dan kata sandi minimal 6 karakter.', 'warning');
      return;
    }
    window.store.login(email, pass);
  },

  openForgotPasswordModal() {
    const root = document.getElementById('login-modal-root');
    if (!root) return;
    root.innerHTML = `
      <div class="modal-overlay active" id="forgot-modal">
        <div class="modal-dialog" style="max-width: 420px;">
          <div style="padding: 1.25rem 1.5rem; background: #134E4A; color: white; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 700; font-size: 1.05rem;">Reset Kata Sandi</span>
            <button onclick="document.getElementById('forgot-modal').remove()" style="background:none;border:none;color:white;cursor:pointer;" aria-label="Tutup">${window.Icons.x('w-5 h-5')}</button>
          </div>
          <form onsubmit="event.preventDefault(); document.getElementById('forgot-modal').remove(); window.store.showToast('Tautan pemulihan kata sandi telah dikirim ke email Anda.', 'success');" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
            <p style="font-size: 0.875rem; color: #4B5563;">Masukkan alamat email yang terdaftar di akun KedaiPay Anda.</p>
            <div>
              <label for="forgot-email" style="display:block;font-size:0.8125rem;font-weight:600;color:#374151;margin-bottom:4px;">Email Terdaftar</label>
              <input type="email" id="forgot-email" required placeholder="nama@cafekamu.id" class="form-input" />
            </div>
            <div style="display: flex; gap: 0.75rem;">
              <button type="button" onclick="document.getElementById('forgot-modal').remove()" class="btn btn-secondary" style="flex:1;">Batal</button>
              <button type="submit" class="btn btn-primary" style="flex:1;">Kirim Tautan</button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  openRegisterModal() {
    const root = document.getElementById('login-modal-root');
    if (!root) return;
    root.innerHTML = `
      <div class="modal-overlay active" id="register-modal">
        <div class="modal-dialog" style="max-width: 460px;">
          <div style="padding: 1.25rem 1.5rem; background: #0F766E; color: white; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 700; font-size: 1.05rem;">Daftar Akun UMKM Baru</span>
            <button onclick="document.getElementById('register-modal').remove()" style="background:none;border:none;color:white;cursor:pointer;" aria-label="Tutup">${window.Icons.x('w-5 h-5')}</button>
          </div>
          <form onsubmit="event.preventDefault(); window.LoginPage.completeRegistration();" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
            <div>
              <label for="reg-cafe" style="display:block;font-size:0.8125rem;font-weight:600;color:#374151;margin-bottom:4px;">Nama Cafe / Usaha *</label>
              <input type="text" id="reg-cafe" required placeholder="Contoh: Kopi Senja Jakarta" class="form-input" />
            </div>
            <div>
              <label for="reg-email" style="display:block;font-size:0.8125rem;font-weight:600;color:#374151;margin-bottom:4px;">Email Pemilik *</label>
              <input type="email" id="reg-email" required placeholder="owner@kopisenja.id" class="form-input" />
            </div>
            <div>
              <label for="reg-pass" style="display:block;font-size:0.8125rem;font-weight:600;color:#374151;margin-bottom:4px;">Buat Kata Sandi *</label>
              <input type="password" id="reg-pass" required minlength="6" placeholder="Minimal 6 karakter" class="form-input" />
            </div>
            <div style="display: flex; gap: 0.75rem; margin-top: 0.25rem;">
              <button type="button" onclick="document.getElementById('register-modal').remove()" class="btn btn-secondary" style="flex:1;">Batal</button>
              <button type="submit" class="btn btn-primary" style="flex:2;">Daftar & Mulai</button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  completeRegistration() {
    const cafeName = document.getElementById('reg-cafe').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    if (cafeName) {
      window.store.state.cafeInfo.name = cafeName;
    }
    document.getElementById('register-modal')?.remove();
    window.store.login(email, 'registered');
  },

  render(state) {
    return `
      <div class="login-split-grid">
        <!-- Left Side: Visual Cafe Illustration & Brand Showcase -->
        <div style="background: linear-gradient(145deg, #134E4A 0%, #0F766E 65%, #115E59 100%); padding: 3rem 2.5rem; display: flex; flex-direction: column; justify-content: space-between; position: relative; overflow: hidden; color: white;">
          <div style="position: relative; z-index: 2;">
            <a href="#/landing" style="display: inline-flex; align-items: center; gap: 0.75rem; text-decoration: none;">
              <div style="width: 42px; height: 42px; border-radius: 12px; background: rgba(255, 255, 255, 0.15); display: flex; align-items: center; justify-content: center; color: #FFFFFF; border: 1px solid rgba(255, 255, 255, 0.2);">
                ${window.Icons.coffee('w-6 h-6')}
              </div>
              <div>
                <span style="font-size: 1.4rem; font-weight: 800; color: #FFFFFF; letter-spacing: -0.03em;">Kedai<span style="color: #A3D977;">Pay</span></span>
                <span style="display: block; font-size: 0.68rem; font-weight: 600; color: #D1FAE5; text-transform: uppercase;">UMKM Digital Platform</span>
              </div>
            </a>
          </div>

          <!-- Middle Showcase Card -->
          <div style="position: relative; z-index: 2; margin: 2.5rem 0;">
            <div style="background: rgba(255, 255, 255, 0.08); backdrop-filter: blur(14px); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 18px; padding: 1.75rem; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.15rem;">
                <div style="width: 34px; height: 34px; border-radius: 8px; background: #A3D977; display: flex; align-items: center; justify-content: center; color: #134E4A; flex-shrink: 0;">
                  ${window.Icons.shieldCheck('w-5 h-5')}
                </div>
                <div>
                  <div style="font-weight: 700; font-size: 0.975rem;">Ekosistem Bisnis F&B Terpadu</div>
                  <div style="font-size: 0.75rem; color: #A7F3D0;">Pembayaran QRIS, POS kasir & laporan otomatis</div>
                </div>
              </div>

              <div style="background: rgba(0, 0, 0, 0.22); border-radius: 12px; padding: 1.15rem; margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                  <span style="font-size: 0.8rem; color: #D1FAE5;">Transaksi Terkelola</span>
                  <span style="font-size: 0.72rem; background: rgba(16, 185, 129, 0.3); color: #6EE7B7; padding: 2px 8px; border-radius: 9999px;">● Realtime</span>
                </div>
                <div style="font-size: 1.5rem; font-weight: 800; color: #FFFFFF;">12.500+ Outlet UMKM</div>
                <div style="font-size: 0.75rem; color: #A7F3D0; margin-top: 4px;">Terintegrasi QRIS, E-Wallet, Tunai & Manajemen Stok</div>
              </div>

              <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; font-size: 0.8rem; color: #E6FFFA;">
                <span><span style="color: #A3D977;">✔</span> POS Kasir Cepat</span>
                <span><span style="color: #A3D977;">✔</span> Cetak Struk Instan</span>
                <span><span style="color: #A3D977;">✔</span> Laporan PB1</span>
              </div>
            </div>
          </div>

          <div style="position: relative; z-index: 2; font-size: 0.8125rem; color: #D1FAE5; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
            <div>"Kemudahan kasir yang membuat barista kami fokus menyajikan kopi terbaik."</div>
            <div style="opacity: 0.8;">© 2026 KedaiPay</div>
          </div>
        </div>

        <!-- Right Side: Clean Login Form -->
        <div style="padding: 3rem 2rem; display: flex; flex-direction: column; justify-content: center; max-width: 460px; margin: 0 auto; width: 100%;">
          <div style="margin-bottom: 1.75rem;">
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827; margin-bottom: 0.4rem;">Masuk ke KedaiPay</h1>
            <p style="color: #6B7280; font-size: 0.9rem;">
              Kelola pembayaran, transaksi kasir, dan pantau omset cafe Anda.
            </p>
          </div>

          <form id="login-form" onsubmit="window.LoginPage.handleFormSubmit(event)" style="display: flex; flex-direction: column; gap: 1.15rem;">
            <div>
              <label for="login-email" style="display: block; font-size: 0.85rem; font-weight: 600; color: #374151; margin-bottom: 0.4rem;">Email Pemilik / Kasir</label>
              <input type="email" id="login-email" required autocomplete="email" class="form-input" placeholder="nama@cafekamu.id" />
            </div>

            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                <label for="login-pass" style="font-size: 0.85rem; font-weight: 600; color: #374151;">Kata Sandi</label>
                <button type="button" onclick="window.LoginPage.openForgotPasswordModal()" style="background:none;border:none;cursor:pointer;font-size:0.8125rem;color:#0F766E;font-weight:600;font-family:inherit;">Lupa sandi?</button>
              </div>
              <div style="position: relative;">
                <input type="${this.showPassword ? 'text' : 'password'}" id="login-pass" required autocomplete="current-password" class="form-input" placeholder="Masukkan kata sandi" style="padding-right: 2.75rem;" />
                <button type="button" id="btn-toggle-pass" onclick="window.LoginPage.togglePasswordVisibility()" aria-label="Lihat kata sandi" style="position: absolute; right: 0.65rem; top: 50%; transform: translateY(-50%); background: none; border: none; color: #6B7280; cursor: pointer; display: flex; align-items: center; padding: 0.25rem;">
                  ${window.Icons.eye('w-4 h-4')}
                </button>
              </div>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between;">
              <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: #4B5563; cursor: pointer;">
                <input type="checkbox" style="accent-color: #0F766E; width: 16px; height: 16px;" />
                <span>Ingat perangkat ini</span>
              </label>
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; min-height: 44px;">
              <span>Masuk Sekarang</span>
              ${window.Icons.arrowRight('w-4 h-4')}
            </button>
          </form>

          <!-- Separated Compact Demo Access Panel -->
          <div style="margin-top: 1.75rem; padding: 1rem; background: #F8FAF9; border: 1px solid #D1FAE5; border-radius: 12px;">
            <div style="font-size: 0.8rem; font-weight: 700; color: #134E4A; margin-bottom: 0.6rem; display: flex; align-items: center; gap: 0.4rem;">
              ${window.Icons.sparkles('w-4 h-4')}
              <span>Akses Demo Cepat (Tanpa Kata Sandi)</span>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
              <button type="button" onclick="window.store.login('arief@kedaikukopi.id', '', 'owner')" class="btn btn-secondary btn-sm" style="font-size: 0.78rem;">
                Masuk Pemilik Usaha
              </button>
              <button type="button" onclick="window.store.login('kasir@kedaikukopi.id', '', 'kasir')" class="btn btn-secondary btn-sm" style="font-size: 0.78rem;">
                Masuk Kasir POS
              </button>
            </div>
          </div>

          <div style="margin-top: 1.5rem; text-align: center; font-size: 0.85rem; color: #6B7280;">
            Belum punya akun KedaiPay? 
            <button type="button" onclick="window.LoginPage.openRegisterModal()" style="background:none;border:none;cursor:pointer;color:#0F766E;font-weight:700;font-family:inherit;font-size:0.85rem;margin-left:0.2rem;">Daftar Akun Baru</button>
          </div>

          <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid #E5E7EB; text-align: center;">
            <a href="#/landing" style="font-size: 0.8125rem; color: #6B7280; text-decoration: none;">
              ← Kembali ke Beranda Landing Page
            </a>
          </div>
        </div>
      </div>
      <div id="login-modal-root"></div>
    `;
  }
};

window.LoginPage = LoginPage;
