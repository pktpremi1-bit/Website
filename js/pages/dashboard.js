// KedaiPay Admin Dashboard Page Component
const DashboardPage = {
  render(state) {
    const revenueToday = 18450000;
    const transactionsCount = 342;
    const avgValue = Math.round(revenueToday / transactionsCount);
    const productsSold = 528;

    const weekly = window.InitialData.weeklyRevenue;
    const maxRev = Math.max(...weekly.map(w => w.revenue));

    // Best selling products derived from state
    const bestSellers = [
      { name: "Kopi Susu Gula Aren", category: "Coffee", sold: 184, revenue: 3312000, trend: "+18%", img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=100&auto=format&fit=crop&q=80" },
      { name: "Americano Iced", category: "Coffee", sold: 98, revenue: 1470000, trend: "+12%", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=100&auto=format&fit=crop&q=80" },
      { name: "Butter Croissant Artisan", category: "Desserts", sold: 65, revenue: 1430000, trend: "+9%", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=100&auto=format&fit=crop&q=80" },
      { name: "Matcha Latte Uji Kyoto", category: "Non-Coffee", sold: 54, revenue: 1188000, trend: "+7%", img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=100&auto=format&fit=crop&q=80" },
      { name: "Nasi Goreng Kampung", category: "Food", sold: 42, revenue: 1176000, trend: "+15%", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=100&auto=format&fit=crop&q=80" }
    ];

    const recentTrx = state.transactions.slice(0, 5);

    return `
      <div class="page-wrapper">
        <!-- Dashboard Top Header Greeting -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.875rem; font-weight: 800; color: #111827; letter-spacing: -0.02em;">
              Good Morning, Business Owner! 👋
            </h1>
            <p style="color: #6B7280; font-size: 0.9375rem; margin-top: 0.25rem;">
              Here's what's happening with your business today at <strong style="color: #0F766E;">${state.cafeInfo.name}</strong>.
            </p>
          </div>

          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <!-- Filter Date Range -->
            <select class="form-select" style="width: auto; padding: 0.5rem 1rem; font-weight: 500; font-size: 0.875rem;">
              <option selected>Hari Ini (24 Nov 2026)</option>
              <option>7 Hari Terakhir</option>
              <option>Bulan Ini (November 2026)</option>
              <option>Kustom Periode...</option>
            </select>

            <!-- Quick POS Button -->
            <button onclick="window.store.setRoute('pos')" class="btn btn-primary" style="box-shadow: 0 4px 12px rgba(15, 118, 110, 0.25);">
              ${window.Icons.pos('w-4 h-4')}
              <span>Kasir POS</span>
            </button>
          </div>
        </div>

        <!-- 4 Core KPI Cards -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; margin-bottom: 1.75rem;">
          <!-- KPI 1: Total Revenue -->
          <div class="card" style="padding: 1.5rem; position: relative; overflow: hidden;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <span style="font-size: 0.8125rem; font-weight: 600; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">Total Revenue</span>
                <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.35rem 0 0.25rem;">
                  ${window.formatIDR(revenueToday)}
                </div>
              </div>
              <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(15, 118, 110, 0.1); display: flex; align-items: center; justify-content: center; color: #0F766E;">
                ${window.Icons.trendingUp('w-6 h-6')}
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.8125rem; margin-top: 0.5rem;">
              <span class="badge badge-success" style="font-size: 0.75rem;">↑ +14.2%</span>
              <span style="color: #6B7280;">vs kemarin (Rp 16.150.000)</span>
            </div>
          </div>

          <!-- KPI 2: Total Transactions -->
          <div class="card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <span style="font-size: 0.8125rem; font-weight: 600; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">Total Transactions</span>
                <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.35rem 0 0.25rem;">
                  ${transactionsCount} <span style="font-size: 1rem; font-weight: 600; color: #6B7280;">Pesanan</span>
                </div>
              </div>
              <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(163, 217, 119, 0.25); display: flex; align-items: center; justify-content: center; color: #134E4A;">
                ${window.Icons.transactions('w-6 h-6')}
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.8125rem; margin-top: 0.5rem;">
              <span class="badge badge-success" style="font-size: 0.75rem;">↑ +8.5%</span>
              <span style="color: #6B7280;">target tercapai 92%</span>
            </div>
          </div>

          <!-- KPI 3: Average Transaction Value -->
          <div class="card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <span style="font-size: 0.8125rem; font-weight: 600; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">Average Basket Size</span>
                <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.35rem 0 0.25rem;">
                  ${window.formatIDR(avgValue)}
                </div>
              </div>
              <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(59, 130, 246, 0.1); display: flex; align-items: center; justify-content: center; color: #2563EB;">
                ${window.Icons.cart('w-6 h-6')}
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.8125rem; margin-top: 0.5rem;">
              <span class="badge badge-success" style="font-size: 0.75rem;">↑ +5.1%</span>
              <span style="color: #6B7280;">rata-rata per struk</span>
            </div>
          </div>

          <!-- KPI 4: Total Products Sold -->
          <div class="card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <span style="font-size: 0.8125rem; font-weight: 600; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">Total Products Sold</span>
                <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.35rem 0 0.25rem;">
                  ${productsSold} <span style="font-size: 1rem; font-weight: 600; color: #6B7280;">Cups & Items</span>
                </div>
              </div>
              <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(245, 158, 11, 0.1); display: flex; align-items: center; justify-content: center; color: #D97706;">
                ${window.Icons.coffee('w-6 h-6')}
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.8125rem; margin-top: 0.5rem;">
              <span class="badge badge-success" style="font-size: 0.75rem;">↑ +12.3%</span>
              <span style="color: #6B7280;">efisiensi stok tinggi</span>
            </div>
          </div>
        </div>

        <!-- Middle Grid: Revenue Analytics & Payment Breakdown -->
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; margin-bottom: 1.75rem;">
          <!-- Revenue Overview Analytics Chart -->
          <div class="card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
              <div>
                <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827;">Sales Performance & Revenue Overview</h3>
                <p style="font-size: 0.8125rem; color: #6B7280;">Tren omset mingguan (Senin - Minggu) dengan indikator volume penjualan</p>
              </div>
              <div style="display: flex; gap: 0.5rem;">
                <span class="badge badge-primary" style="cursor: pointer;">Mingguan</span>
                <span class="badge badge-info" style="cursor: pointer; background: #F3F4F6; color: #4B5563;">Bulanan</span>
              </div>
            </div>

            <!-- Interactive Bar/Column Chart Simulation with SVG & Tooltips -->
            <div style="display: flex; align-items: flex-end; justify-content: space-between; height: 220px; padding-top: 1rem; border-bottom: 1px solid #E5E7EB; gap: 1rem;">
              ${weekly.map((w, idx) => {
                const heightPct = Math.round((w.revenue / maxRev) * 100);
                const isHighest = w.revenue === maxRev;
                return `
                  <div style="flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; position: relative;" title="${w.day}: ${window.formatIDR(w.revenue)} (${w.orders} orders)">
                    <div style="font-size: 0.7rem; font-weight: 700; color: ${isHighest ? '#0F766E' : '#6B7280'}; margin-bottom: 6px;">
                      ${(w.revenue / 1000000).toFixed(1)}jt
                    </div>
                    <div style="width: 100%; max-width: 44px; height: ${heightPct}%; background: ${isHighest ? 'linear-gradient(180deg, #0F766E 0%, #134E4A 100%)' : '#E5E7EB'}; border-radius: 8px 8px 0 0; transition: all 0.3s ease; cursor: pointer;"
                         onmouseover="this.style.background='#0F766E'" 
                         onmouseout="this.style.background='${isHighest ? 'linear-gradient(180deg, #0F766E 0%, #134E4A 100%)' : '#E5E7EB'}'">
                    </div>
                    <div style="font-size: 0.75rem; color: #4B5563; font-weight: ${isHighest ? '700' : '500'}; margin-top: 8px;">
                      ${w.day}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; font-size: 0.8125rem; color: #6B7280;">
              <div>Puncak penjualan terjadi pada hari <strong>Sabtu (Rp 6.420.000)</strong> saat jam santai malam.</div>
              <div style="font-weight: 600; color: #0F766E;">Total Mingguan: Rp 28.660.000</div>
            </div>
          </div>

          <!-- Payment Method Distribution & Transaction Status -->
          <div class="card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 0.25rem;">Payment Distribution</h3>
              <p style="font-size: 0.8125rem; color: #6B7280; margin-bottom: 1.25rem;">Metode pembayaran terfavorit pelanggan</p>

              <!-- Distribution Bars -->
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                ${window.InitialData.paymentDistribution.map(pm => {
                  let color = '#0F766E';
                  if (pm.method === 'E-Wallet') color = '#2563EB';
                  if (pm.method === 'Cash') color = '#16A34A';
                  if (pm.method === 'Bank Transfer') color = '#F59E0B';

                  return `
                    <div>
                      <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; font-weight: 600; margin-bottom: 4px;">
                        <span style="display: flex; align-items: center; gap: 0.4rem;">
                          <span style="width: 8px; height: 8px; border-radius: 50%; background: ${color};"></span>
                          ${pm.method}
                        </span>
                        <span>${pm.percentage}% (${window.formatIDR(pm.amount)})</span>
                      </div>
                      <div style="width: 100%; height: 8px; background: #F3F4F6; border-radius: 9999px; overflow: hidden;">
                        <div style="width: ${pm.percentage}%; height: 100%; background: ${color}; border-radius: 9999px;"></div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Transaction Status Summary -->
            <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid #E5E7EB;">
              <div style="font-size: 0.8125rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Tingkat Sukses Transaksi</div>
              <div style="display: flex; gap: 0.5rem;">
                <div style="flex: 1; background: #DCFCE7; padding: 0.5rem; border-radius: 8px; text-align: center;">
                  <div style="font-size: 0.7rem; color: #15803D; font-weight: 600;">Berhasil</div>
                  <div style="font-weight: 800; font-size: 0.9375rem; color: #166534;">96.5%</div>
                </div>
                <div style="flex: 1; background: #FEF3C7; padding: 0.5rem; border-radius: 8px; text-align: center;">
                  <div style="font-size: 0.7rem; color: #B45309; font-weight: 600;">Pending</div>
                  <div style="font-weight: 800; font-size: 0.9375rem; color: #92400E;">2.5%</div>
                </div>
                <div style="flex: 1; background: #FEE2E2; padding: 0.5rem; border-radius: 8px; text-align: center;">
                  <div style="font-size: 0.7rem; color: #B91C1C; font-weight: 600;">Gagal</div>
                  <div style="font-weight: 800; font-size: 0.9375rem; color: #991B1B;">1.0%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Grid: Best Selling Products & Recent Transactions -->
        <div style="display: grid; grid-template-columns: 1fr 1.25fr; gap: 1.5rem;">
          <!-- Best Selling Products -->
          <div class="card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
              <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827;">Best Selling Products</h3>
              <a href="#/products" style="font-size: 0.8125rem; color: #0F766E; font-weight: 600; text-decoration: none;">Kelola Menu →</a>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.875rem;">
              ${bestSellers.map((item, idx) => `
                <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.6rem 0; border-bottom: 1px solid #F3F4F6;">
                  <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <div style="font-weight: 800; font-size: 0.875rem; color: #9CA3AF; width: 16px;">#${idx + 1}</div>
                    <img src="${item.img}" alt="${item.name}" style="width: 42px; height: 42px; border-radius: 8px; object-fit: cover;" />
                    <div>
                      <div style="font-weight: 700; font-size: 0.875rem; color: #111827;">${item.name}</div>
                      <div style="font-size: 0.75rem; color: #6B7280;">${item.category} • ${item.sold} Terjual</div>
                    </div>
                  </div>
                  <div style="text-align: right;">
                    <div style="font-weight: 700; font-size: 0.875rem; color: #0F766E;">${window.formatIDR(item.revenue)}</div>
                    <div style="font-size: 0.7rem; color: #16A34A; font-weight: 600;">${item.trend}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Recent Transactions Table -->
          <div class="card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
              <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827;">Recent Transactions</h3>
              <a href="#/transactions" style="font-size: 0.8125rem; color: #0F766E; font-weight: 600; text-decoration: none;">Lihat Semua (${state.transactions.length}) →</a>
            </div>

            <div class="table-responsive">
              <table class="table-custom">
                <thead>
                  <tr>
                    <th>ID / Waktu</th>
                    <th>Pelanggan</th>
                    <th>Metode</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${recentTrx.map(trx => `
                    <tr>
                      <td>
                        <div style="font-weight: 700; color: #111827; font-size: 0.8125rem;">${trx.id}</div>
                        <div style="font-size: 0.7rem; color: #6B7280;">${trx.date.slice(11)} WIB</div>
                      </td>
                      <td>
                        <div style="font-weight: 600; font-size: 0.8125rem;">${trx.customer}</div>
                        <div style="font-size: 0.7rem; color: #6B7280;">${trx.items.length} item pesanan</div>
                      </td>
                      <td>
                        <span class="badge ${trx.paymentMethod === 'QRIS' ? 'badge-primary' : 'badge-info'}" style="font-size: 0.7rem;">
                          ${trx.paymentMethod}
                        </span>
                      </td>
                      <td style="font-weight: 700; color: #0F766E; font-size: 0.875rem;">
                        ${window.formatIDR(trx.total)}
                      </td>
                      <td>
                        <span class="badge ${trx.status === 'Berhasil' ? 'badge-success' : 'badge-warning'}" style="font-size: 0.7rem;">
                          ${trx.status}
                        </span>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

window.DashboardPage = DashboardPage;
