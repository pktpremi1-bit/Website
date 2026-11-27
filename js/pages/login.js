// KedaiPay Login Page Component
const LoginPage = {
  render(state) {
    return `
      <div style="min-height: 100vh; display: grid; grid-template-columns: 1.1fr 0.9fr; background: #FFFFFF;">
        <!-- Left Side: Visual Cafe Illustration & Brand Showcase -->
        <div style="background: linear-gradient(145deg, #134E4A 0%, #0F766E 60%, #115E59 100%); padding: 4rem; display: flex; flex-direction: column; justify-content: space-between; position: relative; overflow: hidden; color: white;">
          <!-- Ambient circles -->
          <div style="position: absolute; top: -100px; left: -100px; width: 400px; height: 400px; border-radius: 50%; background: radial-gradient(circle, rgba(163, 217, 119, 0.2) 0%, transparent 70%);"></div>
          <div style="position: absolute; bottom: -50px; right: -50px; width: 350px; height: 350px; border-radius: 50%; background: radial-gradient(circle, rgba(15, 118, 110, 0.3) 0%, transparent 70%);"></div>

          <!-- Top Brand Header -->
          <div style="position: relative; z-index: 2;">
            <a href="#/landing" style="display: inline-flex; align-items: center; gap: 0.75rem; text-decoration: none;">
              <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; color: #FFFFFF; border: 1px solid rgba(255, 255, 255, 0.2);">
                ${window.Icons.coffee('w-6 h-6 text-white')}
              </div>
              <div>
                <span style="font-size: 1.5rem; font-weight: 800; color: #FFFFFF; letter-spacing: -0.03em;">Kedai<span style="color: #A3D977;">Pay</span></span>
                <span style="display: block; font-size: 0.6875rem; font-weight: 600; color: #D1FAE5; text-transform: uppercase;">UMKM Digital Platform</span>
              </div>
            </a>
          </div>

          <!-- Middle Showcase Card -->
          <div style="position: relative; z-index: 2; margin: 3rem 0;">
            <div style="background: rgba(255, 255, 255, 0.08); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 20px; padding: 2rem; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem;">
                <div style="width: 32px; height: 32px; border-radius: 8px; background: #A3D977; display: flex; align-items: center; justify-content: center; color: #134E4A;">
                  ${window.Icons.shieldCheck('w-5 h-5')}
                </div>
                <div>
                  <div style="font-weight: 700; font-size: 1rem;">Ekosistem Bisnis F&B Terpadu</div>
                  <div style="font-size: 0.75rem; color: #A7F3D0;">Solusi pembayaran aman & terverifikasi Bank Indonesia</div>
                </div>
              </div>

              <div style="background: rgba(0, 0, 0, 0.2); border-radius: 12px; padding: 1.25rem; margin-bottom: 1.25rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                  <span style="font-size: 0.8125rem; color: #D1FAE5;">Total Omset Masuk Hari Ini</span>
                  <span style="font-size: 0.75rem; background: rgba(16, 185, 129, 0.3); color: #6EE7B7; padding: 2px 8px; border-radius: 9999px;">● Realtime</span>
                </div>
                <div style="font-size: 1.75rem; font-weight: 800; color: #FFFFFF;">Rp 18.450.000</div>
                <div style="font-size: 0.75rem; color: #A7F3D0; margin-top: 4px;">Terdiri dari 342 transaksi QRIS, E-Wallet & Cash</div>
              </div>

              <div style="display: flex; align-items: center; gap: 1rem; font-size: 0.8125rem; color: #E6FFFA;">
                <div style="display: flex; align-items: center; gap: 0.4rem;">
                  <span style="color: #A3D977;">✔</span> POS Kasir Cepat
                </div>
                <div style="display: flex; align-items: center; gap: 0.4rem;">
                  <span style="color: #A3D977;">✔</span> Cetak Struk Instan
                </div>
                <div style="display: flex; align-items: center; gap: 0.4rem;">
                  <span style="color: #A3D977;">✔</span> Laporan Laba Rugi
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Footer Quote -->
          <div style="position: relative; z-index: 2; font-size: 0.875rem; color: #D1FAE5; display: flex; align-items: center; justify-content: space-between;">
            <div>"Kemudahan kasir yang membuat barista kami fokus menyajikan kopi terbaik."</div>
            <div style="opacity: 0.8;">© 2026 KedaiPay</div>
          </div>
        </div>

        <!-- Right Side: Clean Login Form -->
        <div style="padding: 4rem 3.5rem; display: flex; flex-direction: column; justify-content: center; max-width: 520px; margin: 0 auto; width: 100%;">
          <div style="margin-bottom: 2rem;">
            <h2 style="font-size: 2rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem;">Masuk ke KedaiPay</h2>
            <p style="color: #6B7280; font-size: 0.9375rem;">
              Kelola pembayaran, transaksi kasir, dan pantau omset cafe Anda.
            </p>
          </div>

          <!-- Demo Quick Login Banner -->
          <div style="background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 12px; padding: 1rem; margin-bottom: 1.75rem;">
            <div style="font-size: 0.8125rem; font-weight: 700; color: #166534; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.4rem;">
              ${window.Icons.sparkles('w-4 h-4 text-green-700')}
              <span>Akses Demo Cepat (1-Klik):</span>
            </div>
            <div style="display: flex; gap: 0.5rem;">
              <button type="button" onclick="window.store.login('arief@kedaikukopi.id', 'demo123')" class="btn btn-primary btn-sm" style="flex: 1; font-size: 0.75rem;">
                Masuk Pemilik Usaha
              </button>
              <button type="button" onclick="window.store.login('kasir@kedaikukopi.id', 'demo123')" class="btn btn-secondary btn-sm" style="flex: 1; font-size: 0.75rem;">
                Masuk Kasir POS
              </button>
            </div>
          </div>

          <form id="login-form" onsubmit="event.preventDefault(); window.store.login(document.getElementById('login-email').value, document.getElementById('login-pass').value);" style="display: flex; flex-direction: column; gap: 1.25rem;">
            <div>
              <label for="login-email" style="display: block; font-size: 0.875rem; font-weight: 600; color: #374151; margin-bottom: 0.5rem;">Email Pemilik / Kasir</label>
              <div style="position: relative;">
                <input type="email" id="login-email" required class="form-input" value="arief@kedaikukopi.id" placeholder="nama@cafekamu.com" style="padding-left: 2.5rem;" />
                <span style="position: absolute; left: 0.75rem; top: 50%; transform: translateY(-50%); color: #9CA3AF;">
                  📧
                </span>
              </div>
            </div>

            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <label for="login-pass" style="font-size: 0.875rem; font-weight: 600; color: #374151;">Kata Sandi (Password)</label>
                <a href="#/login" onclick="window.store.showToast('Tautan reset password dikirim ke email Anda.', 'info')" style="font-size: 0.8125rem; color: #0F766E; font-weight: 600; text-decoration: none;">Lupa sandi?</a>
              </div>
              <div style="position: relative;">
                <input type="password" id="login-pass" required class="form-input" value="password123" placeholder="••••••••" style="padding-left: 2.5rem;" />
                <span style="position: absolute; left: 0.75rem; top: 50%; transform: translateY(-50%); color: #9CA3AF;">
                  🔒
                </span>
              </div>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between;">
              <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; color: #4B5563; cursor: pointer;">
                <input type="checkbox" checked style="accent-color: #0F766E; width: 16px; height: 16px;" />
                <span>Ingat perangkat ini</span>
              </label>
            </div>

            <button type="submit" class="btn btn-primary btn-lg" style="width: 100%; font-weight: 700; margin-top: 0.5rem; box-shadow: 0 4px 14px rgba(15, 118, 110, 0.3);">
              <span>Masuk Sekarang</span>
              ${window.Icons.arrowRight('w-5 h-5')}
            </button>
          </form>

          <div style="margin-top: 2rem; text-align: center; font-size: 0.875rem; color: #6B7280;">
            Belum punya akun KedaiPay? 
            <a href="#/landing" style="color: #0F766E; font-weight: 700; text-decoration: none; margin-left: 0.25rem;">Daftar Akun Baru</a>
          </div>

          <div style="margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid #E5E7EB; text-align: center;">
            <a href="#/landing" style="font-size: 0.8125rem; color: #6B7280; text-decoration: none; display: inline-flex; align-items: center; gap: 0.35rem;">
              ← Kembali ke Beranda Landing Page
            </a>
          </div>
        </div>
      </div>
    `;
  }
};

window.LoginPage = LoginPage;
