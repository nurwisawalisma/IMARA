/* imara-patch2.js — pasang SETELAH imara-patch.js:
   <script src="imara-patch.js"></script>
   <script src="imara-patch2.js"></script>   */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const txt = el => el.textContent.replace(/\s+/g, ' ').trim();
  const toast = m => { const t = document.createElement('div'); t.textContent = m; t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#006a3b;color:#fff;padding:12px 22px;border-radius:999px;z-index:10001;font-weight:600'; document.body.appendChild(t); setTimeout(() => t.remove(), 2400); };

  /* ---------- Definisi menu tiap peran: [label, ikon, halaman] ---------- */
  const ROLES = {
    umkm: { home: 'dashboard_umkm', alias: { Proyek: 'Proyek Saya' }, nav: [['Dashboard', 'dashboard', 'dashboard_umkm'], ['Proyek Saya', 'account_tree', 'halaman_proyek_saya'], ['Assessment', 'assignment_turned_in', 'halaman_green_project_score'], ['Marketplace', 'storefront', 'marketplace_proyek'], ['Monitoring', 'monitoring', 'umkm_monitoring'], ['Laporan', 'description', 'halaman_impact_reporting'], ['Dokumen', 'description', 'umkm_dokumen'], ['Pesan', 'mail', 'umkm_pesan'], ['Profil', 'person', 'umkm_profil'], ['Settings', 'settings', 'umkm_settings']] },
    laz: { home: 'dashboard_laz', alias: { Proyek: 'Pendanaan', Laporan: 'Laporan Dampak', Assessment: 'Pendanaan' }, nav: [['Dashboard', 'dashboard', 'dashboard_laz'], ['Marketplace', 'storefront', 'marketplace_proyek'], ['Pendanaan', 'payments', 'laz_pendanaan'], ['Monitoring', 'monitoring', 'laz_monitoring'], ['Laporan Dampak', 'description', 'laz_laporan'], ['Analitik', 'analytics', 'laz_analitik'], ['Profil', 'person', 'laz_profil'], ['Settings', 'settings', 'laz_settings']] },
    perusahaan: { home: 'dashboard_perusahaan', alias: { Proyek: 'Program CSR', Laporan: 'Laporan Dampak', Assessment: 'Dashboard ESG', Monitoring: 'Dashboard ESG' }, nav: [['Dashboard', 'dashboard', 'dashboard_perusahaan'], ['Marketplace', 'storefront', 'marketplace_proyek'], ['Program CSR', 'account_tree', 'prs_csr'], ['Dashboard ESG', 'bar_chart', 'prs_esg'], ['Laporan Dampak', 'description', 'prs_laporan'], ['Analitik', 'analytics', 'prs_analitik'], ['Profil', 'person', 'prs_profil'], ['Settings', 'settings', 'prs_settings']] },
    assessor: { home: 'asr_dashboard', nav: [['Dashboard', 'dashboard', 'asr_dashboard'], ['Assessment Masuk', 'assignment_turned_in', 'dashboard_assessor'], ['Verifikasi Lapangan', 'account_tree', 'asr_verifikasi'], ['Laporan', 'description', 'asr_laporan'], ['Pesan', 'mail', 'asr_pesan'], ['Profil', 'person', 'asr_profil']] },
    admin: { home: 'dashboard_administrator', nav: [['Dashboard', 'dashboard', 'dashboard_administrator'], ['Pengguna', 'group', 'adm_pengguna'], ['Proyek', 'account_tree', 'adm_proyek'], ['Assessment', 'assignment_turned_in', 'adm_assessment'], ['Organisasi', 'corporate_fare', 'adm_organisasi'], ['Laporan', 'description', 'adm_laporan'], ['Pengaturan', 'settings', 'adm_settings'], ['Profil', 'person', 'adm_profil']] }
  };
  let role = 'umkm';
  $$('.role-button').forEach(b => b.addEventListener('click', () => { const m = (b.getAttribute('onclick') || '').match(/selectRole\('(\w+)'/); if (m) role = m[1]; }));

  /* ---------- 1-9, 11: sambungkan sidebar halaman yang sudah ada ---------- */
  function wire(sel, r) {
    const R = ROLES[r], m = {};
    R.nav.forEach(n => m[n[0]] = n[2]);
    Object.entries(R.alias || {}).forEach(([k, v]) => { if (!m[k]) m[k] = m[v]; });
    const keys = Object.keys(m).sort((a, b) => b.length - a.length);
    $$(`${sel} aside a, ${sel} > nav a, ${sel} aside button, ${sel} > nav button`).forEach(el => {
      const t = txt(el), k = keys.find(x => t.endsWith(x));
      if (/(Logout|Keluar)$/.test(t)) el.dataset.goto = 'login_page';
      else if (k) el.dataset.goto = m[k];
    });
  }
  const FIXED = { halaman_green_project_score: 'umkm', halaman_impact_reporting: 'umkm', dashboard_laz: 'laz', dashboard_perusahaan: 'perusahaan', dashboard_assessor: 'assessor', dashboard_administrator: 'admin' };
  Object.entries(FIXED).forEach(([s, r]) => wire('#page-' + s, r));
  // klik blok nama pengguna -> halaman profil
  [['dashboard_assessor', 'Dr. Ahmad Salim', 'asr_profil'], ['dashboard_administrator', 'Admin Utama', 'adm_profil']].forEach(([s, name, to]) => {
    const p = $$(`#page-${s} p, #page-${s} div`).find(e => txt(e) === name); if (p) { const b = p.closest('div.flex') || p; b.dataset.goto = to; b.style.cursor = 'pointer'; }
  });
  // Marketplace & Profil dipakai banyak peran: sidebar menyesuaikan peran yang login
  const SHARED = ['marketplace_proyek', 'halaman_profil_pengguna'];
  const _show = window.showPage;
  window.showPage = function (slug) { if (SHARED.includes(slug)) wire('#page-' + slug, role); _show(slug); };

  /* ---------- Pembangun halaman ---------- */
  const card = 'bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 shadow-sm';
  const inp = 'w-full px-4 py-3 border border-outline-variant rounded-lg bg-white outline-none focus:ring-2 focus:ring-primary';
  const btnP = 'px-5 py-2.5 rounded-xl bg-primary text-white font-bold hover:opacity-90';
  const badge = c => /^(Aktif|Selesai|Terverifikasi|Disetujui|Dicairkan|Berjalan|Lulus)$/.test(c) ? `<span class="px-3 py-1 rounded-full text-xs font-bold bg-secondary-container text-on-secondary-container">${c}</span>`
    : /^(Menunggu|Pending|Proses|Review|Dijadwalkan)$/.test(c) ? `<span class="px-3 py-1 rounded-full text-xs font-bold bg-tertiary-fixed text-on-tertiary-fixed">${c}</span>`
    : /^(Ditolak|Nonaktif)$/.test(c) ? `<span class="px-3 py-1 rounded-full text-xs font-bold bg-error-container text-on-error-container">${c}</span>` : c;
  const kpi = r => `<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">${r.map(x => `<div class="${card}"><p class="text-on-surface-variant">${x[0]}</p><p class="text-3xl font-bold my-1">${x[1]}</p><p class="text-primary text-sm font-bold">${x[2] || ''}</p></div>`).join('')}</div>`;
  const tbl = (title, h, rows, extra = '') => `<div class="${card} overflow-x-auto mb-6"><div class="flex justify-between items-center mb-4"><h3 class="font-bold text-lg">${title}</h3>${extra}</div><table class="w-full text-left"><thead><tr>${h.map(x => `<th class="py-3 pr-4 text-on-surface-variant border-b border-outline-variant">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr class="border-b border-outline-variant/30">${r.map(c => `<td class="py-3 pr-4">${badge(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const bars = (title, r) => `<div class="${card} mb-6"><h3 class="font-bold text-lg mb-4">${title}</h3>${r.map(p => `<div class="mb-4"><div class="flex justify-between mb-1"><span>${p[0]}</span><b class="text-primary">${p[1]}%</b></div><div class="h-2 bg-primary/10 rounded-full"><div class="h-2 bg-primary rounded-full" style="width:${p[1]}%"></div></div></div>`).join('')}</div>`;
  const chart = (title, labs, vals) => `<div class="${card} mb-6"><h3 class="font-bold text-lg mb-4">${title}</h3><div class="flex items-end gap-3 h-48">${vals.map((v, i) => `<div class="flex-1 flex flex-col items-center justify-end h-full"><div class="w-full bg-primary/70 rounded-t-lg" style="height:${v}%"></div><span class="text-xs mt-2">${labs[i]}</span></div>`).join('')}</div></div>`;
  const btn = (label, attr) => `<button ${attr} class="${btnP}">${label}</button>`;
  const profile = (name, sub, rows) => `<div class="${card} max-w-2xl"><div class="flex items-center gap-4 mb-6"><div class="w-16 h-16 rounded-full bg-primary-container text-white flex items-center justify-center text-2xl font-bold">${name.split(' ').map(w => w[0]).slice(0, 2).join('')}</div><div><p class="font-bold text-xl">${name}</p><p class="text-on-surface-variant">${sub}</p></div></div><dl class="grid grid-cols-2 gap-4">${rows.map(r => `<div><dt class="text-on-surface-variant text-sm">${r[0]}</dt><dd class="font-bold">${r[1]}</dd></div>`).join('')}</dl></div>`;
  const settings = name => `<div class="${card} max-w-2xl space-y-5"><div><label class="block font-bold mb-1">Nama</label><input class="${inp}" value="${name}"></div><div><label class="block font-bold mb-1">Email</label><input class="${inp}" value="kontak@imara.id"></div><label class="flex gap-3"><input type="checkbox" checked> Notifikasi email</label><label class="flex gap-3"><input type="checkbox"> Verifikasi 2 langkah (2FA)</label>${btn('Simpan Perubahan', 'data-toast="Pengaturan disimpan"')}</div>`;
  const chat = who => `<div class="${card}"><div class="chat-box space-y-3 mb-4 h-72 overflow-y-auto"><div class="max-w-md bg-surface-container p-3 rounded-xl">${who}: Halo, ada yang bisa dibantu?</div></div><div class="flex gap-3"><input class="chat-in ${inp}" placeholder="Tulis pesan..."><button class="chat-go ${btnP}">Kirim</button></div></div>`;

  function page(r, slug, active, title, sub, body, search) {
    const R = ROLES[r], sec = document.createElement('section');
    sec.id = 'page-' + slug; sec.dataset.page = slug; sec.className = 'app-page bg-background text-on-surface min-h-screen'; sec.hidden = true;
    sec.innerHTML = `<aside class="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest border-r border-outline-variant flex flex-col z-40"><div class="px-6 py-8"><span class="font-headline-md text-headline-md font-extrabold text-primary">IMARA</span><p class="text-[10px] uppercase tracking-widest text-outline mt-1 font-bold">${r}</p></div>
<nav class="flex-1 overflow-y-auto"><ul class="space-y-1">${R.nav.map(n => `<li><a href="#" data-goto="${n[2]}" class="${n[0] === active ? 'sidebar-active' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'} flex items-center gap-3 px-6 py-3 transition-all"><span class="material-symbols-outlined">${n[1]}</span><span class="font-label-md">${n[0]}</span></a></li>`).join('')}</ul></nav>
<div class="p-4 border-t border-outline-variant"><a href="#" data-goto="login_page" class="flex items-center gap-3 px-4 py-3 text-error"><span class="material-symbols-outlined">logout</span><span class="font-label-md">Logout</span></a></div></aside>
<main class="ml-64 p-8 max-w-container-max"><header class="mb-8 flex justify-between items-start gap-4"><div><h2 class="font-headline-lg text-headline-lg font-bold">${title}</h2><p class="text-on-surface-variant">${sub}</p></div>${search ? `<input class="${inp} max-w-xs" placeholder="Cari data...">` : ''}</header>${body}</main>`;
    document.body.insertBefore(sec, $('#imara-modal') || null);
  }

  /* ---------- 10: LAZ ---------- */
  const mk = 'data-goto="marketplace_proyek"';
  page('laz', 'laz_pendanaan', 'Pendanaan', 'Pendanaan', 'Dana zakat produktif yang telah disalurkan.', kpi([['Total Dana Tersalur', 'Rp 4,2 M', '+12%'], ['Proyek Didanai', '356', '48 baru'], ['Menunggu Pencairan', '18', '']]) + tbl('Riwayat Pendanaan', ['Proyek', 'UMKM', 'Dana', 'Status'], [['Pembangkit Solar Mandiri', 'Mitra Energi', 'Rp 450 jt', 'Dicairkan'], ['Pengolahan Sampah Depok', 'Bank Sampah Nur', 'Rp 120 jt', 'Berjalan'], ['Budidaya Jamur Tiram', 'Jamur Barokah', 'Rp 80 jt', 'Menunggu'], ['Mangrove Brebes', 'Kelompok Tani Pesisir', 'Rp 200 jt', 'Selesai']], btn('+ Danai Proyek', mk)), true);
  page('laz', 'laz_monitoring', 'Monitoring', 'Monitoring Proyek Didanai', 'Progres realisasi proyek mustahik.', bars('Progres Realisasi', [['Pembangkit Solar Mandiri', 72], ['Pengolahan Sampah Depok', 55], ['Budidaya Jamur Tiram', 30], ['Mangrove Brebes', 100]]));
  page('laz', 'laz_laporan', 'Laporan Dampak', 'Laporan Dampak', 'Ringkasan dampak ekonomi dan sosial.', kpi([['Graduasi Mustahik', '210', '85% target'], ['UMKM Binaan', '1.284', '+12%'], ['Skor ESG', '88/100', '']]) + tbl('Daftar Laporan', ['Periode', 'Dokumen', 'Status'], [['Q4 2023', 'Laporan Dampak Q4', 'Selesai'], ['Q1 2024', 'Laporan Dampak Q1', 'Selesai'], ['Q2 2024', 'Laporan Dampak Q2', 'Proses']], btn('Unduh PDF', 'data-toast="Laporan diunduh"')), true);
  page('laz', 'laz_analitik', 'Analitik', 'Analitik', 'Tren pendanaan dan sektor UMKM.', chart('Dana Tersalur per Bulan (Rp jt)', ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'], [30, 45, 40, 70, 60, 90]) + bars('Sektor UMKM', [['Agrikultur', 40], ['Energi Terbarukan', 30], ['Waste Management', 20]]));
  page('laz', 'laz_profil', 'Profil', 'Profil Lembaga', 'Informasi LAZ.', profile('Lembaga Amil Zakat Nasional', 'Ahmad Farhan • Admin Executive', [['Lokasi', 'Bandung, ID'], ['Email', 'kontak@laz.or.id'], ['UMKM Binaan', '1.284'], ['Status', 'Terverifikasi']]));
  page('laz', 'laz_settings', 'Settings', 'Settings', 'Atur akun LAZ.', settings('Lembaga Amil Zakat Nasional'));

  /* ---------- 12: Perusahaan ---------- */
  page('perusahaan', 'prs_csr', 'Program CSR', 'Program CSR', 'Program CSR yang didanai perusahaan.', kpi([['Anggaran CSR', 'Rp 5,2 M', ''], ['Terdistribusi', '82%', 'Rp 4,28 M'], ['Program Aktif', '14', '']]) + tbl('Daftar Program', ['Program', 'Bidang', 'Anggaran', 'Status'], [['Beasiswa Hijau', 'Pendidikan', 'Rp 1,5 M', 'Berjalan'], ['Restorasi Hutan Borneo', 'Lingkungan', 'Rp 2 M', 'Berjalan'], ['Pelatihan UMKM', 'Ekonomi', 'Rp 1 M', 'Selesai'], ['Air Bersih Desa', 'Sosial', 'Rp 700 jt', 'Menunggu']], btn('+ Cari Proyek', mk)), true);
  page('perusahaan', 'prs_esg', 'Dashboard ESG', 'Dashboard ESG', 'Skor Environmental, Social, Governance.', kpi([['Environmental', '85', '+3'], ['Social', '78', '+5'], ['Governance', '94', '+1']]) + bars('Pencapaian per Pilar', [['Environmental', 85], ['Social', 78], ['Governance', 94]]));
  page('perusahaan', 'prs_laporan', 'Laporan Dampak', 'Laporan Dampak', 'Laporan dampak CSR dan ESG.', tbl('Daftar Laporan', ['Periode', 'Dokumen', 'Status'], [['2023', 'Laporan Keberlanjutan 2023', 'Selesai'], ['Q1 2024', 'Laporan ESG Q1', 'Selesai'], ['Q2 2024', 'Laporan ESG Q2', 'Proses']], btn('Export PDF', 'data-toast="Laporan diunduh"')), true);
  page('perusahaan', 'prs_analitik', 'Analitik', 'Analitik', 'Tren anggaran dan dampak.', chart('Anggaran CSR (Rp jt)', ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'], [35, 50, 45, 65, 80, 75]) + bars('Distribusi Anggaran', [['Pendidikan', 35], ['Lingkungan', 45], ['Ekonomi', 20]]));
  page('perusahaan', 'prs_profil', 'Profil', 'Profil Perusahaan', 'Informasi perusahaan.', profile('Astra International', 'Sustainability Office', [['Lokasi', 'Jakarta, ID'], ['Email', 'csr@astra.co.id'], ['Transparency Score', 'AA+'], ['Status', 'Pro Enterprise']]));
  page('perusahaan', 'prs_settings', 'Settings', 'Settings', 'Atur akun perusahaan.', settings('Astra International'));

  /* ---------- 13: Assessor ---------- */
  const go1 = 'data-goto="dashboard_assessor"';
  page('assessor', 'asr_dashboard', 'Dashboard', 'Dashboard Assessor', 'Ringkasan tugas verifikasi Anda.', kpi([['Assessment Masuk', '4', '1 urgent'], ['Selesai Bulan Ini', '12', ''], ['Rata-rata Skor', '8,5/10', '']]) + tbl('Antrian Terbaru', ['Proyek', 'ID', 'Prioritas', 'Status'], [['Reboisasi Mangrove', 'PRJ-00923', 'Urgent', 'Menunggu'], ['Optimasi Energi Pabrik Tekstil', 'PRJ-01044', 'Normal', 'Menunggu'], ['Pengolahan Limbah Cair', 'PRJ-00812', 'Mid-Prio', 'Proses']], btn('Buka Assessment', go1)), true);
  page('assessor', 'asr_verifikasi', 'Verifikasi Lapangan', 'Verifikasi Lapangan', 'Jadwal kunjungan lapangan.', tbl('Jadwal Kunjungan', ['Proyek', 'Lokasi', 'Tanggal', 'Status'], [['Reboisasi Mangrove', 'Sumatra Utara', '20 Okt 2023', 'Dijadwalkan'], ['Pabrik Tekstil', 'Jawa Barat', '24 Okt 2023', 'Dijadwalkan'], ['Limbah Cair Terpadu', 'Kalimantan Timur', '15 Okt 2023', 'Selesai']], btn('Mulai Verifikasi', go1)), true);
  page('assessor', 'asr_laporan', 'Laporan', 'Laporan Assessment', 'Riwayat laporan yang dikirim.', tbl('Laporan Terkirim', ['Proyek', 'Skor', 'Rekomendasi', 'Status'], [['Zero Waste Packaging', '9,2', 'Layak', 'Selesai'], ['Solar Workshop Batik', '8,4', 'Layak dengan catatan', 'Selesai'], ['Water Filtration', '7,8', 'Revisi', 'Proses']]), true);
  page('assessor', 'asr_pesan', 'Pesan', 'Pesan', 'Komunikasi dengan UMKM dan admin.', chat('UMKM'));
  page('assessor', 'asr_profil', 'Profil', 'Profil Assessor', 'Informasi assessor.', profile('Dr. Ahmad Salim', 'Senior Assessor', [['Email', 'ahmad@imara.id'], ['Spesialisasi', 'Lingkungan & Energi'], ['Assessment Selesai', '148'], ['Status', 'Terverifikasi']]));

  /* ---------- 14: Administrator ---------- */
  page('admin', 'adm_pengguna', 'Pengguna', 'Manajemen Pengguna', 'Seluruh pengguna platform.', tbl('Daftar Pengguna', ['Nama', 'Peran', 'Email', 'Status'], [['Budi Santoso', 'Assessor', 'budi@imara.id', 'Aktif'], ['Hijau Jaya Lestari', 'UMKM', 'hijau@mail.com', 'Aktif'], ['Lembaga Zakat Nasional', 'LAZ', 'laz@mail.com', 'Menunggu'], ['Eco Kitchen', 'UMKM', 'eco@mail.com', 'Ditolak']], btn('+ Tambah Pengguna', 'data-toast="Form tambah pengguna (prototipe)"')), true);
  page('admin', 'adm_proyek', 'Proyek', 'Manajemen Proyek', 'Seluruh proyek di platform.', tbl('Daftar Proyek', ['Proyek', 'Pemilik', 'Skor', 'Status'], [['Solar Workshop Batik', 'Sri Lestari', '84', 'Proses'], ['Zero Waste Packaging', 'Alam Sejahtera', '92', 'Terverifikasi'], ['Water Filtration', 'Tirta Jaya', '78', 'Berjalan'], ['Eco-Coffee Farm', 'Kopi Lestari', '95', 'Selesai']]), true);
  page('admin', 'adm_assessment', 'Assessment', 'Manajemen Assessment', 'Pantau proses penilaian.', tbl('Assessment Berjalan', ['Proyek', 'Assessor', 'Deadline', 'Status'], [['Reboisasi Mangrove', 'Dr. Ahmad Salim', '20 Okt 2023', 'Proses'], ['Pabrik Tekstil', 'Budi Santoso', '24 Okt 2023', 'Menunggu'], ['Limbah Cair', 'Dr. Sarah Wijaya', '15 Okt 2023', 'Selesai']]), true);
  page('admin', 'adm_organisasi', 'Organisasi', 'Organisasi', 'UMKM, LAZ, dan perusahaan terdaftar.', tbl('Organisasi Terdaftar', ['Nama', 'Tipe', 'Kota', 'Status'], [['Hijau Jaya Lestari', 'UMKM', 'Jakarta', 'Terverifikasi'], ['Lembaga Zakat Nasional', 'LAZ', 'Bandung', 'Menunggu'], ['Astra International', 'Perusahaan', 'Jakarta', 'Terverifikasi']]), true);
  page('admin', 'adm_laporan', 'Laporan', 'Laporan Platform', 'Laporan aktivitas dan dampak platform.', kpi([['Total Pengguna', '12.842', '+12%'], ['Proyek Aktif', '458', '+5,4%'], ['Assessment', '3.190', '+21%']]) + chart('Interaksi 7 Hari', ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'], [40, 60, 50, 80, 70, 95, 65]));
  page('admin', 'adm_settings', 'Pengaturan', 'Pengaturan Sistem', 'Konfigurasi platform.', settings('IMARA Administrator'));
  page('admin', 'adm_profil', 'Profil', 'Profil Administrator', 'Informasi akun admin.', profile('Admin Utama', 'Super Administrator', [['Email', 'admin@imara.id'], ['Akses', 'Penuh'], ['Login Terakhir', 'Hari ini'], ['Status', 'Aktif']]));

  /* tombol toast & chat (delegasi) */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-toast]'); if (t) toast(t.dataset.toast);
    const g = e.target.closest('.chat-go'); if (g) {
      const c = g.closest('.bg-surface-container-lowest'), i = $('.chat-in', c); if (!i.value.trim()) return;
      const d = document.createElement('div'); d.className = 'max-w-md bg-primary text-white p-3 rounded-xl ml-auto'; d.textContent = i.value; $('.chat-box', c).appendChild(d); i.value = '';
    }
  });

  /* ---------- 16: Marketplace — filter CSR / Zakat Produktif / Semua ---------- */
  const mp = $('#page-marketplace_proyek'), cards = [];
  $$('h3', mp).forEach(h => { let c = h; while (c.parentElement && c.parentElement.querySelectorAll('h3').length === 1) c = c.parentElement; if (!cards.includes(c) && !txt(c).includes('Ajukan Proyek')) cards.push(c); });
  const JENIS = ['csr', 'zakat', 'csr', 'csr', 'zakat'];   // urutan kartu: Solar, Borneo, EcoFish, ZeroWaste, HydroFarm -> ubah di sini
  JENIS[2] = 'zakat'; JENIS[1] = 'csr';
  cards.forEach((c, i) => {
    c.dataset.jenis = JENIS[i] || 'csr';
    const b = document.createElement('span'); b.textContent = c.dataset.jenis === 'csr' ? 'CSR' : 'Zakat Produktif';
    b.style.cssText = 'position:absolute;top:12px;right:12px;z-index:5;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;background:' + (c.dataset.jenis === 'csr' ? '#cea72c' : '#006a3b') + ';color:#fff';
    c.style.position = 'relative'; c.appendChild(b);
  });
  let jenis = 'semua', q = '';
  const apply = () => cards.forEach(c => { c.style.display = ((jenis === 'semua' || c.dataset.jenis === jenis) && (!q || c.textContent.toLowerCase().includes(q))) ? '' : 'none'; });
  const bar = document.createElement('div'); bar.className = 'flex gap-3 mb-6';
  [['semua', 'Semua Proyek'], ['csr', 'Khusus CSR'], ['zakat', 'Zakat Produktif']].forEach(([k, l]) => {
    const b = document.createElement('button'); b.textContent = l; b.dataset.k = k;
    b.className = 'px-5 py-2 rounded-full font-bold border border-primary ' + (k === 'semua' ? 'bg-primary text-white' : 'text-primary');
    b.onclick = () => { jenis = k; $$('button', bar).forEach(x => x.className = 'px-5 py-2 rounded-full font-bold border border-primary ' + (x.dataset.k === k ? 'bg-primary text-white' : 'text-primary')); apply(); };
    bar.appendChild(b);
  });
  cards[0].parentElement.parentElement.insertBefore(bar, cards[0].parentElement);

  /* ---------- 15: SEARCH berfungsi di semua halaman ---------- */
  $$('.app-page input').forEach(i => {
    if (!/cari|search/i.test(i.placeholder || '')) return;
    const sec = i.closest('.app-page'), isMkt = sec === mp;
    i.addEventListener('input', () => {
      const v = i.value.toLowerCase().trim();
      if (isMkt) { q = v; apply(); return; }
      $$('tbody tr', sec).forEach(r => r.style.display = (!v || r.textContent.toLowerCase().includes(v)) ? '' : 'none');
    });
    i.addEventListener('keydown', e => {   // Enter: lompat ke menu yang cocok (mis. "monitoring")
      if (e.key !== 'Enter') return;
      const v = i.value.toLowerCase().trim(), hit = ROLES[role].nav.find(n => v && n[0].toLowerCase().includes(v));
      if (hit) go(hit[2]);
    });
  });
  const go = s => window.showPage(s);
})();
