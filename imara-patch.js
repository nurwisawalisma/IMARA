/* imara-patch.js — taruh SEBELUM </body> dan SETELAH <script defer src="script.js"></script>
   <script src="imara-patch.js"></script> */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const go = slug => window.showPage(slug);
  const txt = el => el.textContent.replace(/\s+/g, ' ').trim();

  // pastikan atribut hidden selalu menyembunyikan halaman
  const st = document.createElement('style');
  st.textContent = '.app-page[hidden]{display:none!important}#imara-modal{position:fixed;inset:0;z-index:10000;background:rgba(20,27,43,.55);display:none;align-items:center;justify-content:center;padding:16px}#imara-modal.open{display:flex}';
  document.head.appendChild(st);

  function toast(msg) {
    const t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#006a3b;color:#fff;padding:12px 22px;border-radius:999px;z-index:10001;font-weight:600;box-shadow:0 10px 30px rgba(0,0,0,.2)';
    document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
  }

  /* ========== 1-3: LANDING PAGE ========== */
  $$('#page-landing_page button').forEach(b => {
    const t = txt(b);
    if (['Mulai Sekarang', 'Daftar Sekarang', 'Konsultasi Gratis', 'Login'].includes(t)) b.dataset.goto = 'login_page';
    if (t.startsWith('Lihat Proyek')) b.dataset.goto = 'marketplace_proyek';
  });

  /* ========== 4-8: LOGIN -> DASHBOARD SESUAI PERAN ========== */
  const ROLE_PAGE = { umkm: 'dashboard_umkm', laz: 'dashboard_laz', perusahaan: 'dashboard_perusahaan', assessor: 'dashboard_assessor', admin: 'dashboard_administrator' };
  let role = 'umkm';
  $$('.role-button').forEach(b => b.addEventListener('click', () => {
    const m = (b.getAttribute('onclick') || '').match(/selectRole\('(\w+)'/);
    if (m) role = m[1];
  }));
  const form = $('#loginForm');
  form.setAttribute('novalidate', '');           // email/sandi boleh kosong atau asal
  form.addEventListener('submit', e => {
    e.preventDefault(); e.stopImmediatePropagation();   // matikan alert + reload bawaan
    const ov = $('#successOverlay');
    ov.classList.remove('opacity-0', 'pointer-events-none');
    setTimeout(() => {
      ov.classList.add('opacity-0', 'pointer-events-none');
      go(ROLE_PAGE[role]);
    }, 900);
  }, true);

  /* ========== 10: HALAMAN BARU UMKM ========== */
  const NAV = [
    ['Dashboard', 'dashboard', 'dashboard_umkm'], ['Proyek Saya', 'account_tree', 'halaman_proyek_saya'],
    ['Assessment', 'assignment_turned_in', 'halaman_green_project_score'], ['Monitoring', 'monitoring', 'umkm_monitoring'],
    ['Dokumen', 'description', 'umkm_dokumen'], ['Pesan', 'mail', 'umkm_pesan'], ['Profil', 'person', 'umkm_profil']
  ];
  function layout(slug, active, title, sub, body) {
    const sec = document.createElement('section');
    sec.id = 'page-' + slug; sec.dataset.page = slug; sec.className = 'app-page bg-background text-on-surface min-h-screen'; sec.hidden = true;
    sec.innerHTML = `
<aside class="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest border-r border-outline-variant flex flex-col z-40">
  <div class="px-6 py-8"><span class="font-headline-md text-headline-md font-extrabold text-primary">IMARA</span>
  <p class="text-[10px] uppercase tracking-widest text-outline mt-1 font-bold">Enterprise Sustainability</p></div>
  <nav class="flex-1"><ul class="space-y-1">${NAV.map(n => `<li><a href="#" data-goto="${n[2]}" class="${n[0] === active ? 'sidebar-active' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'} flex items-center gap-3 px-6 py-3 transition-all"><span class="material-symbols-outlined">${n[1]}</span><span class="font-label-md text-label-md">${n[0]}</span></a></li>`).join('')}</ul></nav>
  <div class="p-4 border-t border-outline-variant">
    <a href="#" data-goto="umkm_settings" class="flex items-center gap-3 px-4 py-3 ${active === 'Settings' ? 'text-primary font-bold' : 'text-on-surface-variant'}"><span class="material-symbols-outlined">settings</span><span class="font-label-md">Settings</span></a>
    <a href="#" data-goto="login_page" class="flex items-center gap-3 px-4 py-3 text-error"><span class="material-symbols-outlined">logout</span><span class="font-label-md">Logout</span></a>
  </div>
</aside>
<main class="ml-64 p-8 max-w-container-max">
  <header class="mb-8"><h2 class="font-headline-lg text-headline-lg font-bold">${title}</h2><p class="text-on-surface-variant">${sub}</p></header>
  ${body}
</main>`;
    document.body.insertBefore(sec, $('script[src="script.js"]'));
  }
  const card = 'bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 shadow-sm';
  const inp = 'w-full px-4 py-3 border border-outline-variant rounded-lg bg-white outline-none focus:ring-2 focus:ring-primary';
  const btnP = 'px-5 py-2.5 rounded-xl bg-primary text-white font-bold hover:opacity-90';
  const btnS = 'px-5 py-2.5 rounded-xl border border-outline font-bold hover:bg-surface-container';

  layout('umkm_monitoring', 'Monitoring', 'Monitoring Proyek', 'Pantau progres realisasi dan dampak proyek hijau Anda.', `
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
  ${[['Emisi Terhindar', '840 kg CO2e', 70], ['Limbah Terolah', '1.2 Ton', 55], ['Efisiensi Energi', '15%', 40]].map(m => `<div class="${card}"><p class="text-on-surface-variant">${m[0]}</p><p class="text-3xl font-bold my-2">${m[1]}</p><div class="h-2 bg-primary/10 rounded-full"><div class="h-2 bg-primary rounded-full" style="width:${m[2]}%"></div></div></div>`).join('')}
</div>
<div class="${card}"><h3 class="font-bold text-lg mb-4">Progres per Proyek</h3>
  ${[['Solar Workshop Batik', 72], ['Zero Waste Packaging', 100], ['Water Filtration System', 45]].map(p => `<div class="mb-4"><div class="flex justify-between mb-1"><span>${p[0]}</span><b class="text-primary">${p[1]}%</b></div><div class="h-2 bg-primary/10 rounded-full"><div class="h-2 bg-primary rounded-full" style="width:${p[1]}%"></div></div></div>`).join('')}
</div>`);

  layout('umkm_dokumen', 'Dokumen', 'Dokumen', 'Kelola dokumen legal dan pendukung proyek.', `
<div class="${card}"><div class="flex justify-between items-center mb-4"><h3 class="font-bold text-lg">Daftar Dokumen</h3>
  <label class="${btnP} cursor-pointer">+ Unggah Dokumen<input id="doc-upload" type="file" class="hidden" multiple></label></div>
  <ul id="doc-list" class="divide-y divide-outline-variant/40">
  ${[['NIB_Usaha.pdf', 'Terverifikasi'], ['NPWP.pdf', 'Terverifikasi'], ['Izin_Lingkungan.pdf', 'Menunggu']].map(d => `<li class="py-3 flex justify-between"><span>📄 ${d[0]}</span><span class="px-3 py-1 rounded-full text-xs font-bold ${d[1] === 'Terverifikasi' ? 'bg-secondary-container text-on-secondary-container' : 'bg-tertiary-fixed text-on-tertiary-fixed'}">${d[1]}</span></li>`).join('')}
  </ul></div>`);

  layout('umkm_pesan', 'Pesan', 'Pesan', 'Komunikasi dengan assessor dan LAZ.', `
<div class="${card}"><div id="chat-box" class="space-y-3 mb-4 h-72 overflow-y-auto">
  <div class="max-w-md bg-surface-container p-3 rounded-xl">Assessor: Mohon lengkapi foto lokasi proyek.</div>
  <div class="max-w-md bg-primary text-white p-3 rounded-xl ml-auto">Baik, segera kami unggah.</div></div>
  <div class="flex gap-3"><input id="chat-input" class="${inp}" placeholder="Tulis pesan..."><button id="chat-send" class="${btnP}">Kirim</button></div></div>`);

  layout('umkm_profil', 'Profil', 'Profil Usaha', 'Informasi UMKM Anda.', `
<div class="${card} max-w-2xl"><div class="flex items-center gap-4 mb-6"><div class="w-16 h-16 rounded-full bg-primary-container text-white flex items-center justify-center text-2xl font-bold">BS</div>
  <div><p class="font-bold text-xl">UMKM Mandiri</p><p class="text-on-surface-variant">Budi Santoso • Owner</p></div></div>
  <dl class="grid grid-cols-2 gap-4"><div><dt class="text-on-surface-variant text-sm">Lokasi</dt><dd class="font-bold">Semarang, Jawa Tengah</dd></div>
  <div><dt class="text-on-surface-variant text-sm">Sektor</dt><dd class="font-bold">Energi Terbarukan</dd></div>
  <div><dt class="text-on-surface-variant text-sm">Email</dt><dd class="font-bold">budi@umkmmandiri.id</dd></div>
  <div><dt class="text-on-surface-variant text-sm">Level</dt><dd class="font-bold text-primary">Gold</dd></div></dl></div>`);

  layout('umkm_settings', 'Settings', 'Settings', 'Atur akun dan notifikasi.', `
<div class="${card} max-w-2xl space-y-5">
  <div><label class="block font-bold mb-1">Nama Usaha</label><input class="${inp}" value="UMKM Mandiri"></div>
  <div><label class="block font-bold mb-1">Email</label><input class="${inp}" value="budi@umkmmandiri.id"></div>
  <label class="flex items-center gap-3"><input type="checkbox" checked> Notifikasi email</label>
  <label class="flex items-center gap-3"><input type="checkbox"> Verifikasi 2 langkah (2FA)</label>
  <button id="save-settings" class="${btnP}">Simpan Perubahan</button></div>`);

  /* ========== 12: DETAIL PROYEK & UPLOAD ========== */
  layout('proyek_detail', 'Proyek Saya', 'Detail Proyek', '', '<div id="detail-body"></div>');
  layout('proyek_upload', 'Proyek Saya', 'Upload Data & Dokumentasi', '', '<div id="upload-body"></div>');

  function rowData(tr) {
    const td = $$('td', tr), ps = $$('p', td[0]);
    return { nama: txt(ps[0]), sub: txt(ps[1] || ps[0]), kategori: txt(td[1]), tanggal: txt(td[2]), status: txt(td[3]), score: txt(td[4]) };
  }
  function showDetail(p) {
    $('#page-proyek_detail header p').textContent = p.nama;
    $('#detail-body').innerHTML = `
<div class="${card} mb-6"><div class="grid grid-cols-2 md:grid-cols-4 gap-4">
  ${[['Kategori', p.kategori], ['Sub-sektor', p.sub], ['Tanggal', p.tanggal], ['Status', p.status]].map(x => `<div><p class="text-on-surface-variant text-sm">${x[0]}</p><p class="font-bold">${esc(x[1])}</p></div>`).join('')}</div></div>
<div class="grid md:grid-cols-2 gap-6 mb-6">
  <div class="${card}"><p class="text-on-surface-variant">Green Project Score</p><p class="text-5xl font-bold text-primary my-2">${esc(p.score)}</p><div class="h-2 bg-primary/10 rounded-full"><div class="h-2 bg-primary rounded-full" style="width:${parseInt(p.score) || 0}%"></div></div></div>
  <div class="${card}"><p class="font-bold mb-3">Checklist Dokumen</p><ul class="space-y-2"><li>✅ Proposal proyek</li><li>✅ NIB & NPWP</li><li>⏳ Foto dokumentasi lapangan</li><li>⏳ Laporan progres</li></ul></div></div>
<div class="flex gap-3"><button data-goto="halaman_proyek_saya" class="${btnS}">← Kembali</button><button id="detail-upload" class="${btnP}">Upload Data</button></div>`;
    $('#detail-upload').onclick = () => showUpload(p);
    go('proyek_detail');
  }
  function showUpload(p) {
    $('#page-proyek_upload header p').textContent = p.nama;
    $('#upload-body').innerHTML = `
<div class="${card} max-w-3xl space-y-5">
  <div class="grid md:grid-cols-2 gap-4">
    <div><label class="block font-bold mb-1">Tanggal Pelaksanaan *</label><input id="up-tgl" type="date" class="${inp}"></div>
    <div><label class="block font-bold mb-1">Kapasitas / Volume *</label><input id="up-vol" class="${inp}" placeholder="mis. 500 kWp / 1.2 ton"></div></div>
  <div><label class="block font-bold mb-1">Deskripsi Progres *</label><textarea id="up-desc" rows="4" class="${inp}"></textarea></div>
  <div><label class="block font-bold mb-1">Foto Dokumentasi *</label><input id="up-foto" type="file" accept="image/*" multiple class="${inp}"></div>
  <div><label class="block font-bold mb-1">Laporan / Bukti Pendukung (PDF)</label><input id="up-pdf" type="file" accept=".pdf" class="${inp}"></div>
  <p id="up-err" class="text-error font-bold"></p>
  <div class="flex gap-3"><button data-goto="halaman_proyek_saya" class="${btnS}">Batal</button><button id="up-submit" class="${btnP}">Kirim Data</button></div></div>`;
    $('#up-submit').onclick = () => {
      if (!$('#up-tgl').value || !$('#up-vol').value.trim() || !$('#up-desc').value.trim() || !$('#up-foto').files.length) { $('#up-err').textContent = 'Lengkapi semua kolom bertanda *.'; return; }
      toast('Data & dokumentasi berhasil dikirim'); go('halaman_proyek_saya');
    };
    go('proyek_upload');
  }
  // event delegation: tombol di tabel Proyek Saya (termasuk baris baru)
  $('#page-halaman_proyek_saya').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const t = txt(b), tr = b.closest('tr');
    if (tr && (t === 'Lihat Detail' || t === 'Lihat Laporan')) showDetail(rowData(tr));
    else if (tr && t === 'Upload' && !b.className.includes('cursor-not-allowed')) showUpload(rowData(tr));
    else if (t.includes('Buat Proyek Baru')) openWizard();
  });

  /* ========== 11: TOMBOL + -> WIZARD PROYEK BARU ========== */
  const modal = document.createElement('div'); modal.id = 'imara-modal'; document.body.appendChild(modal);
  let step = 1, data = {};
  const DOCS = ['NIB (Nomor Induk Berusaha)', 'NPWP Usaha', 'Proposal Proyek', 'Foto Lokasi Usaha'];
  function openWizard() { step = 1; data = {}; renderWizard(); modal.classList.add('open'); }
  function renderWizard() {
    const steps = ['Data Proyek', 'Dokumen', 'Verifikasi'];
    let body = '';
    if (step === 1) body = `<div class="space-y-4">
      <div><label class="font-bold">Nama Proyek *</label><input id="w-nama" class="${inp}" value="${esc(data.nama || '')}"></div>
      <div class="grid grid-cols-2 gap-4"><div><label class="font-bold">Kategori *</label><select id="w-kat" class="${inp}">${['Energi', 'Limbah', 'Air', 'Pangan', 'Kehutanan'].map(k => `<option ${data.kat === k ? 'selected' : ''}>${k}</option>`).join('')}</select></div>
      <div><label class="font-bold">Target Dana (Rp) *</label><input id="w-dana" type="number" class="${inp}" value="${esc(data.dana || '')}"></div></div>
      <div><label class="font-bold">Lokasi *</label><input id="w-lok" class="${inp}" value="${esc(data.lok || '')}"></div>
      <div><label class="font-bold">Deskripsi *</label><textarea id="w-desc" rows="3" class="${inp}">${esc(data.desc || '')}</textarea></div></div>`;
    if (step === 2) body = `<div class="space-y-3">${DOCS.map((d, i) => `<div><label class="font-bold">${d} *</label><input type="file" class="${inp} w-doc" data-i="${i}"></div>`).join('')}</div>`;
    if (step === 3) body = `<div class="space-y-3"><div class="bg-surface-container p-4 rounded-xl"><b>${esc(data.nama)}</b><br>${esc(data.kat)} • ${esc(data.lok)} • Rp ${Number(data.dana).toLocaleString('id-ID')}<br>${DOCS.length} dokumen terlampir</div>
      <label class="flex gap-3"><input id="w-ok1" type="checkbox"> Saya menyatakan data dan dokumen benar.</label>
      <label class="flex gap-3"><input id="w-ok2" type="checkbox"> Saya bersedia diverifikasi oleh assessor IMARA.</label></div>`;
    modal.innerHTML = `<div class="bg-white rounded-2xl p-8 w-full max-w-xl max-h-[90vh] overflow-y-auto">
      <div class="flex justify-between mb-2"><h3 class="font-bold text-xl">Tambah Proyek Baru</h3><button id="w-x" class="text-2xl">×</button></div>
      <p class="text-primary font-bold mb-5">Langkah ${step}/3 — ${steps[step - 1]}</p>${body}
      <p id="w-err" class="text-error font-bold mt-3"></p>
      <div class="flex justify-between mt-6"><button id="w-back" class="${btnS}">${step === 1 ? 'Batal' : 'Kembali'}</button><button id="w-next" class="${btnP}">${step === 3 ? 'Ajukan Proyek' : 'Lanjut'}</button></div></div>`;
    $('#w-x').onclick = () => modal.classList.remove('open');
    $('#w-back').onclick = () => { if (step === 1) modal.classList.remove('open'); else { step--; renderWizard(); } };
    $('#w-next').onclick = nextStep;
  }
  function nextStep() {
    const err = m => { $('#w-err').textContent = m; };
    if (step === 1) {
      data = { nama: $('#w-nama').value.trim(), kat: $('#w-kat').value, dana: $('#w-dana').value, lok: $('#w-lok').value.trim(), desc: $('#w-desc').value.trim() };
      if (!data.nama || !data.dana || !data.lok || !data.desc) return err('Lengkapi semua kolom bertanda *.');
    }
    if (step === 2 && $$('.w-doc').some(f => !f.files.length)) return err('Semua dokumen wajib diunggah.');
    if (step === 3) {
      if (!$('#w-ok1').checked || !$('#w-ok2').checked) return err('Centang kedua pernyataan verifikasi.');
      addRow(data); modal.classList.remove('open'); toast('Proyek diajukan & menunggu verifikasi'); go('halaman_proyek_saya'); return;
    }
    step++; renderWizard();
  }
  function addRow(d) {
    const tb = $('#page-halaman_proyek_saya tbody'), first = $('tr', tb), tr = first.cloneNode(true), td = $$('td', tr);
    const ps = $$('p', td[0]); ps[0].textContent = d.nama; ps[1].textContent = d.kat;
    td[1].textContent = d.kat; td[2].textContent = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    $('span', td[3]).textContent = 'Assessment';
    $('span.font-bold', td[4]).textContent = '—'; $('.bg-primary', td[4]).style.width = '0%';
    tb.insertBefore(tr, tb.firstChild);
  }
  // tombol + (FAB) di Dashboard UMKM
  $$('#page-dashboard_umkm button.fixed').forEach(b => b.addEventListener('click', openWizard));

  /* ========== 9 & sidebar UMKM: sambungkan menu ke halaman ========== */
  const MAP = { 'Dashboard': 'dashboard_umkm', 'Proyek Saya': 'halaman_proyek_saya', 'Proyek': 'halaman_proyek_saya', 'Assessment': 'halaman_green_project_score',
    'Marketplace': 'marketplace_proyek', 'Monitoring': 'umkm_monitoring', 'Dokumen': 'umkm_dokumen', 'Pesan': 'umkm_pesan', 'Profil': 'umkm_profil',
    'Laporan': 'halaman_impact_reporting', 'Settings': 'umkm_settings', 'Logout': 'login_page' };
  ['dashboard_umkm', 'halaman_proyek_saya'].forEach(slug => {
    $$('#page-' + slug + ' aside a').forEach(a => { const l = txt($$('span', a).pop()); if (MAP[l]) a.dataset.goto = MAP[l]; });
  });

  /* kecil: chat, upload dokumen, simpan settings */
  $('#chat-send').onclick = () => {
    const i = $('#chat-input'); if (!i.value.trim()) return;
    $('#chat-box').insertAdjacentHTML('beforeend', `<div class="max-w-md bg-primary text-white p-3 rounded-xl ml-auto">${esc(i.value)}</div>`); i.value = '';
  };
  $('#doc-upload').onchange = e => Array.from(e.target.files).forEach(f => $('#doc-list').insertAdjacentHTML('beforeend', `<li class="py-3 flex justify-between"><span>📄 ${esc(f.name)}</span><span class="px-3 py-1 rounded-full text-xs font-bold bg-tertiary-fixed">Menunggu</span></li>`));
  $('#save-settings').onclick = () => toast('Pengaturan disimpan');
})();
