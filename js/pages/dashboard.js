// KedaiPay Dashboard Page — uses store.getAggregatedMetrics() as single source of truth
const DashboardPage = {
  activePeriod: 'today',

  render(state) {
    const metrics = window.store.getAggregatedMetrics(this.activePeriod);
    const { grossRevenue, successfulCount, avgBasket, productsSold,
            taxTotal, dailySeries, paymentDistribution, bestSellers,
            periodTrxs, totalCount } = metrics;

    // Compare like-for-like: today vs yesterday, 7d vs previous 7d, etc.
    const comparisonPeriod = this.activePeriod === 'today' ? 'yesterday'
      : this.activePeriod === '7d' ? 'prev7d' : 'prev30d';
    const comparisonLabel = this.activePeriod === 'today' ? 'vs kemarin'
      : this.activePeriod === '7d' ? 'vs 7 hari sebelumnya' : 'vs 30 hari sebelumnya';
    const previousM = window.store.getAggregatedMetrics(comparisonPeriod);
    const revDelta = previousM.grossRevenue > 0
      ? ((grossRevenue - previousM.grossRevenue) / previousM.grossRevenue) * 100
      : 0;
    const revDeltaText = Math.abs(revDelta).toFixed(1);
    const revDeltaSign = revDelta > 0 ? '+' : revDelta < 0 ? '-' : '';
    const revColor = revDelta >= 0 ? '#16A34A' : '#DC2626';

    // Weekly bar chart
    const maxRev = Math.max(...dailySeries.map(d => d.revenue), 1);

    // Recent transactions follow the selected date filter.
    const recentTrx = metrics.periodTrxs.slice(0, 5);

    // Greeting based on hour
    const hour = new Date().getHours();
    const greeting = hour < 11 ? 'Selamat Pagi' : hour < 15 ? 'Selamat Siang' : hour < 18 ? 'Selamat Sore' : 'Selamat Malam';

    // Today's date in Indonesian
    const todayStr = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    const periodLabels = { today: 'Hari Ini', '7d': '7 Hari', '30d': '30 Hari' };
    const activeCafe = state.cafeInfo;

    // Payment method icons
    const methodIcon = { QRIS: '📱', 'E-Wallet': '💳', Cash: '💵', 'Transfer Bank': '🏦' };

    // Best sellers top 5
    const topSellers = bestSellers.slice(0, 5);

    return `
      <div class="page-wrapper">
        <!-- Dashboard Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.75rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.875rem; font-weight: 800; color: #111827; letter-spacing: -0.02em;">
              ${greeting}, Pemilik Bisnis! 👋
            </h1>
            <p style="color: #6B7280; font-size: 0.9375rem; margin-top: 0.25rem;">
              Pantau perkembangan <strong style="color: #0F766E;">${activeCafe.name}</strong> — ${todayStr}
            </p>
          </div>

          <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
            <!-- Period Selector -->
            <div style="display: flex; background: #F3F4F6; border-radius: 10px; padding: 3px; gap: 2px;">
              ${['today', '7d', '30d'].map(p => `
                <button onclick="window.DashboardPage.setPeriod('${p}')"
                        style="padding: 0.4rem 0.9rem; border-radius: 8px; border: none; cursor: pointer; font-weight: 600; font-size: 0.8125rem; transition: all 0.15s;
                               background: ${this.activePeriod === p ? '#0F766E' : 'transparent'};
                               color: ${this.activePeriod === p ? 'white' : '#6B7280'};">
                  ${periodLabels[p]}
                </button>
              `).join('')}
            </div>

            <!-- Quick POS Button -->
            <button onclick="window.store.setRoute('pos')" class="btn btn-primary" style="box-shadow: 0 4px 12px rgba(15, 118, 110, 0.3);">
              ${window.Icons.pos('w-4 h-4')}
              <span>Buka Kasir POS</span>
            </button>
          </div>
        </div>

        <!-- 4 KPI Cards -->
        <div class="grid-kpi" style="margin-bottom: 1.5rem;">
          <!-- Revenue -->
          <div class="card" style="padding: 1.5rem; position: relative; overflow: hidden;">
            <div style="position: absolute; top: -20px; right: -20px; width: 90px; height: 90px; border-radius: 50%; background: rgba(15,118,110,0.06);"></div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <span style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">Total Omset</span>
                <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.3rem 0 0.2rem; letter-spacing: -0.02em;">
                  ${window.formatIDR(grossRevenue)}
                </div>
              </div>
              <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(15,118,110,0.1); display: flex; align-items: center; justify-content: center; color: #0F766E; flex-shrink: 0;">
                ${window.Icons.trendingUp('w-6 h-6')}
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.8125rem; margin-top: 0.4rem;">
              <span class="badge" style="background: ${revDelta >= 0 ? '#D1FAE5' : '#FEE2E2'}; color: ${revColor}; padding: 2px 7px; border-radius: 999px; font-weight: 700; font-size: 0.75rem;">
                ${revDeltaSign}${revDeltaText}%
              </span>
              <span style="color: #6B7280;">${comparisonLabel} (${window.formatIDR(previousM.grossRevenue)})</span>
            </div>
          </div>

          <!-- Transactions Count -->
          <div class="card" style="padding: 1.5rem; position: relative; overflow: hidden;">
            <div style="position: absolute; top: -20px; right: -20px; width: 90px; height: 90px; border-radius: 50%; background: rgba(59,130,246,0.06);"></div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <span style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">Total Transaksi</span>
                <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.3rem 0 0.2rem;">
                  ${successfulCount.toLocaleString('id-ID')}
                </div>
              </div>
              <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(59,130,246,0.1); display: flex; align-items: center; justify-content: center; color: #3B82F6; flex-shrink: 0;">
                ${window.Icons.receipt('w-6 h-6')}
              </div>
            </div>
            <div style="font-size: 0.8125rem; color: #6B7280; margin-top: 0.4rem;">
              Transaksi berhasil pada periode ini
            </div>
          </div>

          <!-- Average Basket -->
          <div class="card" style="padding: 1.5rem; position: relative; overflow: hidden;">
            <div style="position: absolute; top: -20px; right: -20px; width: 90px; height: 90px; border-radius: 50%; background: rgba(245,158,11,0.06);"></div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <span style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">Rata-Rata Belanja</span>
                <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.3rem 0 0.2rem; letter-spacing: -0.02em;">
                  ${window.formatIDR(avgBasket)}
                </div>
              </div>
              <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(245,158,11,0.1); display: flex; align-items: center; justify-content: center; color: #F59E0B; flex-shrink: 0;">
                ${window.Icons.shoppingBag('w-6 h-6')}
              </div>
            </div>
            <div style="font-size: 0.8125rem; color: #6B7280; margin-top: 0.4rem;">
              Per transaksi (avg basket value)
            </div>
          </div>

          <!-- Products Sold -->
          <div class="card" style="padding: 1.5rem; position: relative; overflow: hidden;">
            <div style="position: absolute; top: -20px; right: -20px; width: 90px; height: 90px; border-radius: 50%; background: rgba(139,92,246,0.06);"></div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <span style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase; letter-spacing: 0.05em;">Item Terjual</span>
                <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.3rem 0 0.2rem;">
                  ${productsSold.toLocaleString('id-ID')}
                </div>
              </div>
              <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(139,92,246,0.1); display: flex; align-items: center; justify-content: center; color: #8B5CF6; flex-shrink: 0;">
                ${window.Icons.package('w-6 h-6')}
              </div>
            </div>
            <div style="font-size: 0.8125rem; color: #6B7280; margin-top: 0.4rem;">
              Unit menu terpesan dari kasir
            </div>
          </div>
        </div>

        <!-- Middle Row: Revenue Chart + Payment Distribution -->
        <div class="grid-dashboard-mid" style="gap: 1.5rem; margin-bottom: 1.5rem;">
          <!-- Bar Chart: Daily Revenue Series -->
          <div class="card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
              <div>
                <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827;">Grafik Pendapatan Harian</h3>
                <p style="font-size: 0.8125rem; color: #6B7280; margin-top: 2px;">Tren omset 7 hari terakhir dari transaksi aktual</p>
              </div>
              <span class="badge badge-success" style="font-size: 0.75rem;">
                Total: ${window.formatIDR(dailySeries.reduce((s, d) => s + d.revenue, 0))}
              </span>
            </div>

            <div style="display: flex; align-items: flex-end; gap: 8px; height: 160px; padding-bottom: 2rem; position: relative; min-width: 0; overflow-x: auto;">
              <!-- Y-axis guide lines -->
              <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 2rem; display: flex; flex-direction: column; justify-content: space-between; pointer-events: none;">
                ${[100, 75, 50, 25, 0].map(pct => `
                  <div style="border-top: 1px dashed #F3F4F6; height: 1px; width: 100%; display: flex; align-items: center;">
                    <span style="font-size: 0.65rem; color: #D1D5DB; margin-left: -2rem; white-space: nowrap;">${pct}%</span>
                  </div>
                `).join('')}
              </div>

              ${dailySeries.map((day, idx) => {
                const barPct = maxRev > 0 ? (day.revenue / maxRev) * 100 : 0;
                const isToday = idx === dailySeries.length - 1;
                const dayName = new Date(day.date).toLocaleDateString('id-ID', { weekday: 'short' });
                return `
                  <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; height: 100%; justify-content: flex-end;">
                    <div style="font-size: 0.65rem; color: #6B7280; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; text-align: center;">
                      ${window.formatIDR(day.revenue).replace('Rp', 'Rp')}
                    </div>
                    <div style="width: 100%; border-radius: 6px 6px 0 0; transition: height 0.3s;
                                background: ${isToday ? 'linear-gradient(to top, #0F766E, #14B8A6)' : '#D1FAE5'};
                                height: ${Math.max(barPct, 2)}%;
                                min-height: 4px;
                                position: relative;">
                      ${isToday ? `<div style="position: absolute; top: -6px; left: 50%; transform: translateX(-50%); width: 8px; height: 8px; border-radius: 50%; background: #0F766E;"></div>` : ''}
                    </div>
                    <div style="font-size: 0.7rem; color: ${isToday ? '#0F766E' : '#9CA3AF'}; font-weight: ${isToday ? '700' : '500'}; margin-top: 4px; white-space: nowrap;">
                      ${dayName}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Payment Distribution -->
          <div class="card" style="padding: 1.5rem;">
            <h3 style="font-size: 1rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">
              Distribusi Metode Pembayaran
            </h3>

            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
              ${paymentDistribution.length === 0 ? `
                <div style="text-align: center; color: #9CA3AF; font-size: 0.875rem; padding: 2rem 0;">
                  Belum ada transaksi pada periode ini
                </div>
              ` : paymentDistribution.map(pm => `
                <div>
                  <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.8125rem; margin-bottom: 5px;">
                    <span style="font-weight: 600; color: #374151;">
                      ${methodIcon[pm.method] || '💳'} ${pm.method}
                    </span>
                    <span style="font-weight: 700; color: #111827;">${pm.percentage}%</span>
                  </div>
                  <div style="width: 100%; height: 7px; background: #F3F4F6; border-radius: 999px; overflow: hidden;">
                    <div style="height: 100%; border-radius: 999px; transition: width 0.4s;
                                width: ${pm.percentage}%;
                                background: ${pm.method === 'QRIS' ? '#0F766E' : pm.method === 'Cash' ? '#F59E0B' : pm.method === 'E-Wallet' ? '#8B5CF6' : '#3B82F6'};"></div>
                  </div>
                  <div style="font-size: 0.75rem; color: #6B7280; margin-top: 2px;">${window.formatIDR(pm.amount)} · ${pm.count} transaksi</div>
                </div>
              `).join('')}
            </div>

            <!-- Tax Summary -->
            <div style="margin-top: 1.25rem; padding: 0.875rem; background: #F0FDF4; border-radius: 10px; border: 1px solid #BBF7D0;">
              <div style="font-size: 0.75rem; font-weight: 700; color: #15803D; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 4px;">Pajak PB1 Terkumpul</div>
              <div style="font-size: 1.25rem; font-weight: 800; color: #0F766E;">${window.formatIDR(taxTotal)}</div>
              <div style="font-size: 0.7rem; color: #6B7280; margin-top: 2px;">Tarif: ${(state.cafeInfo.taxRate * 100).toFixed(0)}% dari DPP</div>
            </div>
          </div>
        </div>

        <!-- Bottom Row: Best Sellers + Recent Transactions -->
        <div class="grid-dashboard-bot" style="gap: 1.5rem;">
          <!-- Best Sellers -->
          <div class="card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
              <h3 style="font-size: 1rem; font-weight: 700; color: #111827;">🏆 Menu Terlaris</h3>
              <button onclick="window.store.setRoute('products')" style="font-size: 0.8125rem; color: #0F766E; font-weight: 600; background: none; border: none; cursor: pointer;">
                Kelola Menu →
              </button>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
              ${topSellers.length === 0 ? `
                <div style="text-align: center; color: #9CA3AF; padding: 2rem 0; font-size: 0.875rem;">
                  Belum ada data penjualan pada periode ini
                </div>
              ` : topSellers.map((item, idx) => {
                const rankColors = ['#F59E0B', '#9CA3AF', '#B45309', '#6B7280', '#6B7280'];
                return `
                  <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #F9FAFB;">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                      <div style="font-weight: 800; font-size: 0.875rem; color: ${rankColors[idx] || '#9CA3AF'}; width: 18px; text-align: center;">#${idx + 1}</div>
                      <div>
                        <div style="font-weight: 700; font-size: 0.875rem; color: #111827;">${item.name}</div>
                        <div style="font-size: 0.75rem; color: #6B7280;">${item.sold} terjual</div>
                      </div>
                    </div>
                    <div style="text-align: right;">
                      <div style="font-weight: 700; font-size: 0.875rem; color: #0F766E;">${window.formatIDR(item.revenue)}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Low stock alert -->
            ${(() => {
              const lowStock = state.products.filter(p => p.stock > 0 && p.stock < (state.cafeInfo.lowStockThreshold || 15));
              return lowStock.length > 0 ? `
                <div style="margin-top: 1rem; padding: 0.75rem; background: #FEF3C7; border-radius: 10px; border: 1px solid #FCD34D;">
                  <div style="font-size: 0.75rem; font-weight: 700; color: #92400E;">⚠️ ${lowStock.length} menu stok menipis</div>
                  <div style="font-size: 0.7rem; color: #B45309; margin-top: 2px;">${lowStock.slice(0, 3).map(p => p.name).join(', ')}${lowStock.length > 3 ? '...' : ''}</div>
                </div>
              ` : '';
            })()}
          </div>

          <!-- Recent Transactions -->
          <div class="card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
              <h3 style="font-size: 1rem; font-weight: 700; color: #111827;">🧾 Transaksi Terakhir</h3>
              <button onclick="window.store.setRoute('transactions')" style="font-size: 0.8125rem; color: #0F766E; font-weight: 600; background: none; border: none; cursor: pointer;">
                Lihat Semua (${totalCount}) →
              </button>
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
                  ${recentTrx.length === 0 ? `
                    <tr>
                      <td colspan="5" style="text-align: center; padding: 2rem; color: #9CA3AF;">
                        Belum ada transaksi pada periode ini
                      </td>
                    </tr>
                  ` : recentTrx.map(trx => `
                    <tr style="cursor: pointer;" onclick="window.store.setRoute('transactions')">
                      <td>
                        <div style="font-weight: 700; color: #111827; font-size: 0.8125rem; font-family: monospace;">${trx.id}</div>
                        <div style="font-size: 0.7rem; color: #6B7280;">${trx.date ? trx.date.slice(11, 16) : '--:--'} WIB</div>
                      </td>
                      <td>
                        <div style="font-weight: 600; font-size: 0.8125rem; color: #374151;">${trx.customer}</div>
                        <div style="font-size: 0.7rem; color: #6B7280;">${trx.items ? trx.items.length : 0} item</div>
                      </td>
                      <td>
                        <span class="badge ${trx.paymentMethod === 'QRIS' ? 'badge-primary' : trx.paymentMethod === 'Cash' ? 'badge-warning' : 'badge-info'}" style="font-size: 0.7rem;">
                          ${trx.paymentMethod}
                        </span>
                      </td>
                      <td style="font-weight: 700; color: #0F766E; font-size: 0.875rem;">
                        ${window.formatIDR(trx.total)}
                      </td>
                      <td>
                        <span class="badge ${trx.status === 'Berhasil' ? 'badge-success' : trx.status === 'Pending' ? 'badge-warning' : 'badge-danger'}" style="font-size: 0.7rem;">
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
  },

  setPeriod(period) {
    this.activePeriod = period;
    window.renderApp();
  }
};

window.DashboardPage = DashboardPage;
