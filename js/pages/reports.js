// KedaiPay Reports & Analytics Component
const ReportsPage = {
  activePeriod: 'daily',

  render(state) {
    const dailyGross = 18450000;
    const dailyNet = 11200000;
    const weeklyGross = 28660000;
    const monthlyGross = 114800000;

    const hourlySales = [
      { hour: "08:00", sales: 850000, orders: 18, label: "Sarapan Pagi" },
      { hour: "10:00", sales: 1450000, orders: 28, label: "Coffee Break" },
      { hour: "12:00", sales: 2950000, orders: 54, label: "Makan Siang (Peak)" },
      { hour: "14:00", sales: 1820000, orders: 32, label: "Work From Cafe" },
      { hour: "16:00", sales: 2100000, orders: 38, label: "Sore Santai" },
      { hour: "19:00", sales: 4850000, orders: 88, label: "Jam Ramai Malam (Peak 2)" },
      { hour: "21:00", sales: 4430000, orders: 84, label: "Nongkrong Malam" }
    ];

    const maxHourly = Math.max(...hourlySales.map(h => h.sales));

    return `
      <div class="page-wrapper">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827;">Laporan Keuangan & Analitik Bisnis</h1>
            <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
              Rekapitulasi omset, laba bersih, estimasi pajak PB1, dan analisis jam ramai cafe.
            </p>
          </div>

          <div style="display: flex; gap: 0.75rem;">
            <button onclick="window.TransactionsPage.exportCSV()" class="btn btn-secondary">
              ${window.Icons.download('w-4 h-4')}
              <span>Ekspor Laporan (CSV/Excel)</span>
            </button>
            <button onclick="window.print()" class="btn btn-primary">
              ${window.Icons.printer('w-4 h-4')}
              <span>Cetak Ringkasan PDF</span>
            </button>
          </div>
        </div>

        <!-- 4 Core Financial Summary Cards -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; margin-bottom: 1.5rem;">
          <div class="card" style="padding: 1.25rem;">
            <span style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Omset Hari Ini (Gross)</span>
            <div style="font-size: 1.75rem; font-weight: 800; color: #0F766E; margin: 0.25rem 0;">
              ${window.formatIDR(dailyGross)}
            </div>
            <div style="font-size: 0.75rem; color: #16A34A; font-weight: 600;">+14.2% vs rata-rata harian</div>
          </div>

          <div class="card" style="padding: 1.25rem; border-left: 4px solid #10B981;">
            <span style="font-size: 0.75rem; font-weight: 700; color: #15803D; text-transform: uppercase;">Estimasi Laba Bersih</span>
            <div style="font-size: 1.75rem; font-weight: 800; color: #15803D; margin: 0.25rem 0;">
              ${window.formatIDR(dailyNet)}
            </div>
            <div style="font-size: 0.75rem; color: #4B5563;">Margin laba bersih: 60.7%</div>
          </div>

          <div class="card" style="padding: 1.25rem;">
            <span style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Omset 7 Hari Terakhir</span>
            <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.25rem 0;">
              ${window.formatIDR(weeklyGross)}
            </div>
            <div style="font-size: 0.75rem; color: #6B7280;">519 total pesanan</div>
          </div>

          <div class="card" style="padding: 1.25rem;">
            <span style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Proyeksi Omset Bulan Ini</span>
            <div style="font-size: 1.75rem; font-weight: 800; color: #134E4A; margin: 0.25rem 0;">
              ${window.formatIDR(monthlyGross)}
            </div>
            <div style="font-size: 0.75rem; color: #16A34A; font-weight: 600;">↑ 118% dari target bulanan</div>
          </div>
        </div>

        <!-- Hourly Peak Analysis Chart -->
        <div class="card" style="padding: 1.5rem; margin-bottom: 1.5rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <div>
              <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827;">Analisis Jam Ramai Cafe (Peak Hours)</h3>
              <p style="font-size: 0.8125rem; color: #6B7280;">Bantu atur shift barista dan persiapan stok bahan baku di jam-jam sibuk</p>
            </div>
            <span class="badge badge-success">Puncak: 19:00 - 22:00</span>
          </div>

          <div style="display: flex; align-items: flex-end; justify-content: space-between; height: 200px; padding-top: 1rem; border-bottom: 1px solid #E5E7EB; gap: 1rem;">
            ${hourlySales.map(h => {
              const heightPct = Math.round((h.sales / maxHourly) * 100);
              const isPeak = h.sales >= 4000000;

              return `
                <div style="flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end;">
                  <div style="font-size: 0.7rem; font-weight: 700; color: ${isPeak ? '#0F766E' : '#6B7280'}; margin-bottom: 4px;">
                    ${(h.sales / 1000000).toFixed(1)}jt
                  </div>
                  <div style="width: 100%; max-width: 48px; height: ${heightPct}%; background: ${isPeak ? 'linear-gradient(180deg, #0F766E 0%, #134E4A 100%)' : '#E5E7EB'}; border-radius: 6px 6px 0 0;" title="${h.hour} - ${h.label}: ${window.formatIDR(h.sales)}"></div>
                  <div style="font-size: 0.75rem; font-weight: 600; color: #374151; margin-top: 6px;">
                    ${h.hour}
                  </div>
                  <div style="font-size: 0.65rem; color: #9CA3AF; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 80px;">
                    ${h.label}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Two Columns: Top Contributing Products & Tax / PB1 Reconciliation -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
          <!-- Left: Menu Contribution -->
          <div class="card" style="padding: 1.5rem;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1rem;">Kontribusi Omset Per Kategori</h3>
            
            <div style="display: flex; flex-direction: column; gap: 1rem;">
              <div>
                <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; font-weight: 600; margin-bottom: 4px;">
                  <span>☕ Kopi & Espresso Base</span>
                  <span>52% (Rp 9.594.000)</span>
                </div>
                <div style="width: 100%; height: 8px; background: #F3F4F6; border-radius: 9999px; overflow: hidden;">
                  <div style="width: 52%; height: 100%; background: #0F766E;"></div>
                </div>
              </div>

              <div>
                <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; font-weight: 600; margin-bottom: 4px;">
                  <span>🍵 Minuman Non-Coffee & Teh</span>
                  <span>22% (Rp 4.059.000)</span>
                </div>
                <div style="width: 100%; height: 8px; background: #F3F4F6; border-radius: 9999px; overflow: hidden;">
                  <div style="width: 22%; height: 100%; background: #16A34A;"></div>
                </div>
              </div>

              <div>
                <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; font-weight: 600; margin-bottom: 4px;">
                  <span>🍛 Makanan Berat & Rice Bowl</span>
                  <span>14% (Rp 2.583.000)</span>
                </div>
                <div style="width: 100%; height: 8px; background: #F3F4F6; border-radius: 9999px; overflow: hidden;">
                  <div style="width: 14%; height: 100%; background: #F59E0B;"></div>
                </div>
              </div>

              <div>
                <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; font-weight: 600; margin-bottom: 4px;">
                  <span>🥐 Pastry, Snacks & Desserts</span>
                  <span>12% (Rp 2.214.000)</span>
                </div>
                <div style="width: 100%; height: 8px; background: #F3F4F6; border-radius: 9999px; overflow: hidden;">
                  <div style="width: 12%; height: 100%; background: #8B5CF6;"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Tax & PB1 Reconciliation -->
          <div class="card" style="padding: 1.5rem;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Rekonsiliasi Pajak Restoran (PB1 10%)</h3>
            <p style="font-size: 0.8125rem; color: #6B7280; margin-bottom: 1.25rem;">Kewajiban setoran pajak daerah terhitung otomatis</p>

            <div style="background: #F9FAFB; border-radius: 12px; padding: 1.25rem; border: 1px solid #E5E7EB;">
              <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 0.5rem;">
                <span style="color: #6B7280;">Dasar Pengenaan Pajak (DPP):</span>
                <span style="font-weight: 700;">${window.formatIDR(dailyGross / 1.1)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 0.5rem;">
                <span style="color: #6B7280;">Tarif Pajak PB1:</span>
                <span style="font-weight: 700;">10%</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 1.125rem; font-weight: 800; color: #111827; margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px dashed #D1D5DB;">
                <span>Total Pajak Terkumpul:</span>
                <span style="color: #0F766E;">${window.formatIDR(dailyGross - (dailyGross / 1.1))}</span>
              </div>
            </div>

            <div style="margin-top: 1.25rem; font-size: 0.75rem; color: #6B7280; display: flex; align-items: center; gap: 0.4rem;">
              <span>🛡️</span> Data siap diekspor ke format pelaporan Bapenda / DJP daerah.
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

window.ReportsPage = ReportsPage;
