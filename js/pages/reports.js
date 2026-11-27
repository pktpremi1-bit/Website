// KedaiPay Reports & Analytics Page — driven by store.getAggregatedMetrics()
const ReportsPage = {
  activePeriod: '7d',

  render(state) {
    const metrics = window.store.getAggregatedMetrics(this.activePeriod);
    const { grossRevenue, successfulCount, avgBasket, productsSold,
            taxTotal, serviceTotal, dppTotal, hppTotal, grossProfit,
            dailySeries, paymentDistribution, bestSellers, categoryMap } = metrics;

    // Tax figures come from recorded transactions, not a separate formula.
    const taxRate = state.cafeInfo.taxRate || 0.1;
    const taxCollected = taxTotal;
    const dpp = dppTotal;

    // HPP and gross profit use actual item cost prices captured at checkout.
    // Operating expenses are not tracked in this prototype, so this is
    // explicitly labelled as gross profit before opex — never "net profit".
    const estimatedHPP = hppTotal;
    const estimatedGrossProfit = grossProfit;
    const grossMarginPct = grossRevenue > 0 ? Math.round((estimatedGrossProfit / grossRevenue) * 100) : 0;

    // Period labels
    const periodLabels = { today: 'Hari Ini', '7d': '7 Hari Terakhir', '30d': '30 Hari Terakhir' };
    const periodLabel = periodLabels[this.activePeriod] || '7 Hari Terakhir';

    // Bar chart
    const maxRev = Math.max(...dailySeries.map(d => d.revenue), 1);

    // Simulated hourly peaks for cafe (clearly labeled as simulation)
    const hourlySales = [
      { hour: '07:00', pct: 30, label: 'Buka' },
      { hour: '09:00', pct: 55, label: 'Coffee Break' },
      { hour: '11:00', pct: 70, label: 'Pre-Lunch' },
      { hour: '13:00', pct: 90, label: 'Jam Makan (Peak)' },
      { hour: '15:00', pct: 60, label: 'Santai' },
      { hour: '17:00', pct: 75, label: 'After Work' },
      { hour: '19:00', pct: 100, label: 'Nongkrong (Peak)' },
      { hour: '21:00', pct: 80, label: 'Malam' },
      { hour: '22:00', pct: 40, label: 'Tutup' }
    ];

    // Category contributions from real data
    const categoryColors = {
      coffee: '#0F766E',
      'non-coffee': '#10B981',
      food: '#F59E0B',
      snacks: '#8B5CF6',
      desserts: '#EC4899'
    };
    const catTotal = Object.values(categoryMap).reduce((s, v) => s + v, 0) || 1;
    const catEntries = Object.entries(categoryMap).sort((a, b) => b[1] - a[1]);

    return `
      <div class="page-wrapper">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827; letter-spacing: -0.02em;">Laporan Keuangan & Analitik Bisnis</h1>
            <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
              Rekapitulasi omset, estimasi laba kotor, pajak PB1, dan distribusi penjualan per kategori.
            </p>
          </div>

          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center;">
            <!-- Period Selector -->
            <div style="display: flex; background: #F3F4F6; border-radius: 10px; padding: 3px; gap: 2px;">
              ${['today', '7d', '30d'].map(p => `
                <button onclick="window.ReportsPage.setPeriod('${p}')"
                        style="padding: 0.4rem 0.9rem; border-radius: 8px; border: none; cursor: pointer; font-weight: 600; font-size: 0.8125rem; transition: all 0.15s;
                               background: ${this.activePeriod === p ? '#0F766E' : 'transparent'};
                               color: ${this.activePeriod === p ? 'white' : '#6B7280'};">
                  ${periodLabels[p]}
                </button>
              `).join('')}
            </div>

            <button onclick="window.ReportsPage.exportCSV()" class="btn btn-secondary">
              ${window.Icons.download('w-4 h-4')}
              <span>Ekspor CSV</span>
            </button>
            <button onclick="window.print()" class="btn btn-primary">
              ${window.Icons.printer('w-4 h-4')}
              <span>Cetak PDF</span>
            </button>
          </div>
        </div>

        <!-- 4 Financial KPI Cards -->
        <div class="grid-kpi" style="margin-bottom: 1.5rem;">
          <div class="card" style="padding: 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Omset Kotor (Gross)</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #0F766E; margin: 0.25rem 0; letter-spacing: -0.02em;">${window.formatIDR(grossRevenue)}</div>
            <div style="font-size: 0.75rem; color: #6B7280;">${periodLabel} · ${successfulCount} transaksi</div>
          </div>

          <div class="card" style="padding: 1.25rem; border-left: 4px solid #10B981;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #15803D; text-transform: uppercase;">Est. Laba Kotor ⚠️</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #15803D; margin: 0.25rem 0; letter-spacing: -0.02em;">${window.formatIDR(estimatedGrossProfit)}</div>
            <div style="font-size: 0.75rem; color: #4B5563; display: flex; align-items: center; gap: 4px;">
              <span>Margin ~${grossMarginPct}%</span>
              <span title="HPP dihitung dari cost price tiap item yang terekam saat transaksi. Belum memperhitungkan biaya operasional." style="cursor: help; color: #9CA3AF; font-weight: 700;">ⓘ</span>
            </div>
          </div>

          <div class="card" style="padding: 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Total Item Terjual</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.25rem 0;">${productsSold.toLocaleString('id-ID')}</div>
            <div style="font-size: 0.75rem; color: #6B7280;">rata-rata ${successfulCount > 0 ? Math.round(productsSold / successfulCount) : 0} item/transaksi</div>
          </div>

          <div class="card" style="padding: 1.25rem; border-left: 4px solid #F59E0B;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #B45309; text-transform: uppercase;">Pajak PB1 Terkumpul</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #B45309; margin: 0.25rem 0; letter-spacing: -0.02em;">${window.formatIDR(taxCollected)}</div>
            <div style="font-size: 0.75rem; color: #6B7280;">tarif ${(taxRate * 100).toFixed(0)}% · DPP: ${window.formatIDR(dpp)}</div>
          </div>
        </div>

        <!-- Revenue Trend Chart -->
        <div class="card" style="padding: 1.5rem; margin-bottom: 1.5rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 0.5rem;">
            <div>
              <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827;">Tren Pendapatan Harian</h3>
              <p style="font-size: 0.8125rem; color: #6B7280; margin-top: 2px;">Data dari transaksi aktual — ${periodLabel}</p>
            </div>
            <div style="display: flex; gap: 1rem; font-size: 0.8125rem; color: #6B7280;">
              <div style="display: flex; align-items: center; gap: 5px;">
                <div style="width: 12px; height: 12px; border-radius: 3px; background: #0F766E;"></div>
                <span>Hari Ini / Terbaru</span>
              </div>
              <div style="display: flex; align-items: center; gap: 5px;">
                <div style="width: 12px; height: 12px; border-radius: 3px; background: #D1FAE5;"></div>
                <span>Hari Lalu</span>
              </div>
            </div>
          </div>

          <div style="display: flex; align-items: flex-end; gap: 8px; height: 180px; padding-bottom: 2rem; overflow-x: auto;">
            ${dailySeries.map((day, idx) => {
              const barPct = maxRev > 0 ? (day.revenue / maxRev) * 100 : 0;
              const isLatest = idx === dailySeries.length - 1;
              const dayName = new Date(day.date).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });
              return `
                <div style="flex: 1; min-width: 50px; display: flex; flex-direction: column; align-items: center; gap: 4px; height: 100%; justify-content: flex-end;">
                  <div style="font-size: 0.65rem; color: #6B7280; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; text-align: center;">
                    ${window.formatIDR(day.revenue)}
                  </div>
                  <div style="width: 100%; border-radius: 6px 6px 0 0;
                              background: ${isLatest ? 'linear-gradient(to top, #0F766E, #14B8A6)' : '#D1FAE5'};
                              height: ${Math.max(barPct, 2)}%;
                              min-height: 4px;">
                  </div>
                  <div style="font-size: 0.7rem; color: ${isLatest ? '#0F766E' : '#9CA3AF'}; font-weight: ${isLatest ? '700' : '400'}; white-space: nowrap; text-align: center; margin-top: 4px;">
                    ${dayName}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Middle Row: Peak Hours Sim + Category Breakdown -->
        <div class="grid-dashboard-mid" style="gap: 1.5rem; margin-bottom: 1.5rem;">
          <!-- Peak Hours (Simulation) -->
          <div class="card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
              <div>
                <h3 style="font-size: 1.0625rem; font-weight: 700; color: #111827;">⏰ Simulasi Jam Ramai Cafe</h3>
                <p style="font-size: 0.75rem; color: #9CA3AF; margin-top: 2px;">Pola estimasi — bantu atur jadwal shift barista</p>
              </div>
              <span class="badge badge-warning" style="font-size: 0.75rem;">Estimasi / Simulasi</span>
            </div>

            <div style="display: flex; align-items: flex-end; gap: 6px; height: 130px; padding-bottom: 1.75rem; min-width: 0; overflow-x: auto;">
              ${hourlySales.map(h => `
                <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; height: 100%; justify-content: flex-end;">
                  <div style="width: 100%; border-radius: 4px 4px 0 0;
                              background: ${h.pct >= 90 ? 'linear-gradient(to top, #DC2626, #EF4444)' : h.pct >= 70 ? 'linear-gradient(to top, #D97706, #F59E0B)' : '#D1FAE5'};
                              height: ${Math.max(h.pct, 4)}%;
                              min-height: 4px;
                              cursor: default;"
                       title="${h.label} — ${h.pct}% kapasitas">
                  </div>
                  <div style="font-size: 0.6rem; color: #9CA3AF; white-space: nowrap; margin-top: 3px;">${h.hour}</div>
                </div>
              `).join('')}
            </div>

            <div style="font-size: 0.75rem; color: #6B7280; display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 0.5rem;">
              <span style="display:flex;align-items:center;gap:4px;"><span style="width:10px;height:10px;border-radius:2px;background:#DC2626;display:inline-block;"></span>Peak Tinggi</span>
              <span style="display:flex;align-items:center;gap:4px;"><span style="width:10px;height:10px;border-radius:2px;background:#F59E0B;display:inline-block;"></span>Ramai Sedang</span>
              <span style="display:flex;align-items:center;gap:4px;"><span style="width:10px;height:10px;border-radius:2px;background:#D1FAE5;display:inline-block;"></span>Santai</span>
            </div>
          </div>

          <!-- Category Contribution -->
          <div class="card" style="padding: 1.5rem;">
            <h3 style="font-size: 1.0625rem; font-weight: 700; color: #111827; margin-bottom: 0.25rem;">📊 Kontribusi Per Kategori</h3>
            <p style="font-size: 0.75rem; color: #6B7280; margin-bottom: 1.25rem;">Berdasarkan transaksi ${periodLabel}</p>

            ${catEntries.length === 0 ? `
              <div style="text-align: center; color: #9CA3AF; padding: 2rem; font-size: 0.875rem;">Belum ada data penjualan pada periode ini.</div>
            ` : `
              <div style="display: flex; flex-direction: column; gap: 0.875rem;">
                ${catEntries.map(([cat, revenue]) => {
                  const pct = Math.round((revenue / catTotal) * 100);
                  const catNames = {
                    coffee: '☕ Coffee & Espresso',
                    'non-coffee': '🍵 Non-Coffee & Teh',
                    food: '🍛 Makanan Berat',
                    snacks: '🥪 Snacks & Pastry',
                    desserts: '🍮 Desserts'
                  };
                  const color = categoryColors[cat] || '#6B7280';
                  return `
                    <div>
                      <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; font-weight: 600; margin-bottom: 5px;">
                        <span style="color: #374151;">${catNames[cat] || cat}</span>
                        <span style="color: #111827;">${pct}% · ${window.formatIDR(revenue)}</span>
                      </div>
                      <div style="width: 100%; height: 7px; background: #F3F4F6; border-radius: 999px; overflow: hidden;">
                        <div style="width: ${pct}%; height: 100%; border-radius: 999px; background: ${color}; transition: width 0.4s;"></div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        </div>

        <!-- Bottom Row: Payment Distribution + PB1 Reconciliation -->
        <div class="grid-dashboard-bot" style="gap: 1.5rem;">
          <!-- Payment Method Breakdown -->
          <div class="card" style="padding: 1.5rem;">
            <h3 style="font-size: 1.0625rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">💳 Distribusi Metode Pembayaran</h3>
            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
              ${paymentDistribution.length === 0 ? `
                <div style="text-align: center; color: #9CA3AF; padding: 2rem; font-size: 0.875rem;">Belum ada data transaksi pada periode ini.</div>
              ` : paymentDistribution.map(pm => `
                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; margin-bottom: 5px; font-weight: 600;">
                    <span style="color: #374151;">${pm.method}</span>
                    <span style="color: #111827;">${pm.percentage}% · ${pm.count} trx</span>
                  </div>
                  <div style="width: 100%; height: 7px; background: #F3F4F6; border-radius: 999px; overflow: hidden;">
                    <div style="height: 100%; border-radius: 999px; width: ${pm.percentage}%;
                                background: ${pm.method === 'QRIS' ? '#0F766E' : pm.method === 'Cash' ? '#F59E0B' : pm.method === 'E-Wallet' ? '#8B5CF6' : '#3B82F6'};"></div>
                  </div>
                  <div style="font-size: 0.75rem; color: #6B7280; margin-top: 2px;">${window.formatIDR(pm.amount)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- PB1 Tax Reconciliation -->
          <div class="card" style="padding: 1.5rem;">
            <h3 style="font-size: 1.0625rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">🏛️ Rekonsiliasi Pajak Restoran (PB1)</h3>
            <p style="font-size: 0.8125rem; color: #6B7280; margin-bottom: 1.25rem;">Kewajiban setoran pajak daerah otomatis — ${periodLabel}</p>

            <div style="background: #F9FAFB; border-radius: 12px; padding: 1.25rem; border: 1px solid #E5E7EB; margin-bottom: 1rem;">
              <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 0.5rem; padding-bottom: 0.5rem; border-bottom: 1px dashed #E5E7EB;">
                <span style="color: #6B7280;">Omset Bruto:</span>
                <span style="font-weight: 700; color: #111827;">${window.formatIDR(grossRevenue)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 0.5rem;">
                <span style="color: #6B7280;">Dasar Pengenaan Pajak (DPP):</span>
                <span style="font-weight: 700; color: #111827;">${window.formatIDR(dpp)}</span>
              </div>
              ${serviceTotal > 0 ? `
                <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 0.5rem;">
                  <span style="color: #6B7280;">Service Charge (di luar DPP):</span>
                  <span style="font-weight: 700; color: #111827;">${window.formatIDR(serviceTotal)}</span>
                </div>
              ` : ''}
              <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 0.5rem;">
                <span style="color: #6B7280;">Tarif PB1:</span>
                <span style="font-weight: 700;">${(taxRate * 100).toFixed(0)}%</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 1.125rem; font-weight: 800; color: #0F766E; margin-top: 0.75rem; padding-top: 0.75rem; border-top: 2px solid #D1D5DB;">
                <span>Total Pajak Terkumpul:</span>
                <span>${window.formatIDR(taxCollected)}</span>
              </div>
            </div>

            <!-- Laba Kotor Estimate -->
            <div style="background: #F0FDF4; border-radius: 12px; padding: 1.25rem; border: 1px solid #BBF7D0;">
              <div style="font-size: 0.75rem; font-weight: 700; color: #15803D; text-transform: uppercase; margin-bottom: 0.5rem;">⚠️ Estimasi Laba Kotor (Sebelum Opex)</div>
              <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 4px;">
                <span style="color: #6B7280;">Omset Bruto:</span>
                <span>${window.formatIDR(grossRevenue)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 4px;">
                <span style="color: #6B7280;">HPP (dari cost price item):</span>
                <span style="color: #DC2626;">- ${window.formatIDR(estimatedHPP)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 4px;">
                <span style="color: #6B7280;">Pajak PB1:</span>
                <span style="color: #DC2626;">- ${window.formatIDR(taxCollected)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-weight: 800; font-size: 1rem; color: #15803D; border-top: 1px solid #D1FAE5; margin-top: 6px; padding-top: 6px;">
                <span>Est. Laba Kotor:</span>
                <span>${window.formatIDR(estimatedGrossProfit)} (~${grossMarginPct}%)</span>
              </div>
              <div style="font-size: 0.7rem; color: #9CA3AF; margin-top: 6px;">
                * Belum memperhitungkan biaya sewa, gaji, utilitas, dan operasional lainnya.
                HPP dihitung dari cost price aktual pada item transaksi.
              </div>
            </div>

            <div style="margin-top: 1rem; font-size: 0.75rem; color: #6B7280; display: flex; align-items: center; gap: 0.4rem;">
              🛡️ Data siap diekspor ke format pelaporan Bapenda / DJP daerah.
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // Export follows the selected date range so the file matches on-screen data.
  exportCSV() {
    const metrics = window.store.getAggregatedMetrics(this.activePeriod);
    const list = metrics.periodTrxs.filter(t => t.status === 'Berhasil');
    const labels = { today: 'Hari Ini', '7d': '7 Hari Terakhir', '30d': '30 Hari Terakhir' };
    const headers = [
      'Periode', 'ID Transaksi', 'Tanggal', 'Waktu', 'Pelanggan', 'Metode Pembayaran',
      'Status', 'Subtotal', 'Diskon', 'DPP', 'PB1', 'Service', 'Total', 'HPP', 'Est. Laba Kotor'
    ];
    let csv = headers.join(',') + '\n';

    list.forEach(t => {
      const subtotal = Number(t.subtotal) || 0;
      const discount = Number(t.discount) || 0;
      const tax = Number(t.tax) || 0;
      const service = Number(t.serviceCharge) || 0;
      const total = Number(t.total) || 0;
      const dpp = Math.max(0, subtotal - discount);
      const items = t.items || [];
      const hpp = items.reduce((sum, item) => {
        const prod = window.store.state.products.find(p => p.id === item.productId || p.name === item.name);
        const unitCost = Number(item.costPrice) || (prod ? Number(prod.costPrice) : 0);
        return sum + unitCost * (Number(item.qty) || 0);
      }, 0);
      csv += [
        labels[this.activePeriod] || this.activePeriod,
        `"${t.id}"`,
        `"${t.date ? t.date.slice(0, 10) : ''}"`,
        `"${t.date ? t.date.slice(11, 16) : ''}"`,
        `"${t.customer || ''}"`,
        `"${t.paymentMethod || ''}"`,
        `"${t.status || ''}"`,
        subtotal, discount, dpp, tax, service, total, hpp, dpp + service - hpp
      ].join(',') + '\n';
    });

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `KedaiPay_Laporan_${this.activePeriod}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.store.showToast(`Laporan ${labels[this.activePeriod]} (${list.length} transaksi berhasil) berhasil diunduh.`, 'success');
  },

  setPeriod(period) {
    this.activePeriod = period;
    window.renderApp();
  }
};

window.ReportsPage = ReportsPage;
