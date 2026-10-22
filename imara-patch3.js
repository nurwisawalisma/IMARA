/* imara-patch3.js — pasang SETELAH imara-patch2.js
   <script src="imara-patch3.js"></script> */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const txt = el => el.textContent.replace(/\s+/g, ' ').trim();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const toast = m => { const t = document.createElement('div'); t.textContent = m; t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#006a3b;color:#fff;padding:12px 22px;border-radius:999px;z-index:10001;font-weight:600'; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); };
  const byText = (root, sel, t) => $$(sel, root).find(b => txt(b).includes(t));
  const inp = 'w-full px-4 py-3 border border-outline-variant rounded-lg bg-white outline-none focus:ring-2 focus:ring-primary';
  const btnP = 'px-5 py-2.5 rounded-xl bg-primary text-white font-bold hover:opacity-90';
  const btnS = 'px-5 py-2.5 rounded-xl border border-outline font-bold';

  /* =============== PEMBUAT FILE ASLI (tanpa library) =============== */
  function download(bytes, name, mime) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: mime })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  // ---- PDF: item '# ' = judul bagian, '- ' = poin, lainnya = paragraf
  function makePDF(title, items) {
    const W = 595, H = 842, M = 56, LH = 16;
    const clean = s => String(s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/[^\x20-\xff]/g, '?').replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    const wrap = (s, n) => { const out = []; let line = ''; s.split(' ').forEach(w => { if ((line + ' ' + w).trim().length > n) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); }); out.push(line); return out; };
    const pages = [[]]; let y = H - M;
    const put = (text, size, bold, x = M, gap = LH) => { if (y < M + 20) { pages.push([]); y = H - M; } pages[pages.length - 1].push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${x} ${y} Td (${clean(text)}) Tj ET`); y -= gap; };
    put('IMARA Green Impact Intelligence', 10, false, M, 18);
    put(title, 20, true, M, 30);
    put('Dibuat: ' + new Date().toLocaleString('id-ID'), 9, false, M, 26);
    items.forEach(it => {
      if (it.startsWith('# ')) { y -= 8; put(it.slice(2), 13, true, M, 20); }
      else if (it.startsWith('- ')) wrap(it.slice(2), 85).forEach((l, i) => put((i ? '   ' : '- ') + l, 11, false, M + 8));
      else wrap(it, 90).forEach(l => put(l, 11, false));
    });
    const objs = []; // index = nomor objek - 1
    const n = pages.length;
    objs[0] = '<< /Type /Catalog /Pages 2 0 R >>';
    objs[1] = `<< /Type /Pages /Kids [${pages.map((_, i) => `${5 + i * 2} 0 R`).join(' ')}] /Count ${n} >>`;
    objs[2] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
    objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
    pages.forEach((p, i) => {
      const c = p.join('\n');
      objs[4 + i * 2] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`;
      objs[5 + i * 2] = `<< /Length ${c.length} >>\nstream\n${c}\nendstream`;
    });
    let out = '%PDF-1.4\n', off = [];
    objs.forEach((o, i) => { off.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const xr = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + off.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`;
    const u = new Uint8Array(out.length); for (let i = 0; i < out.length; i++) u[i] = out.charCodeAt(i) & 255;
    return u;
  }
  // ---- XLSX asli (zip tanpa kompresi)
  const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = d => { let c = -1; for (let i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
  function zip(files) {
    const enc = new TextEncoder(), parts = [], cd = []; let off = 0;
    files.forEach(f => {
      const nm = enc.encode(f.name), d = enc.encode(f.data), crc = crc32(d);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x800, true); lh.setUint16(12, 0x21, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, d.length, true); lh.setUint32(22, d.length, true); lh.setUint16(26, nm.length, true);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x800, true); ch.setUint16(14, 0x21, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, d.length, true); ch.setUint32(24, d.length, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true);
      parts.push(new Uint8Array(lh.buffer), nm, d); cd.push(new Uint8Array(ch.buffer), nm);
      off += 30 + nm.length + d.length;
    });
    const cdSize = cd.reduce((a, b) => a + b.length, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cdSize, true); e.setUint32(16, off, true);
    const all = [...parts, ...cd, new Uint8Array(e.buffer)], res = new Uint8Array(off + cdSize + 22); let p = 0;
    all.forEach(a => { res.set(a, p); p += a.length; }); return res;
  }
  function makeXLSX(sheets) {   // sheets: [{name, rows:[[...],[...]]}]
    const col = i => String.fromCharCode(65 + i), x = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    const H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    const sheetXml = s => `${H}<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols><col min="1" max="8" width="28" customWidth="1"/></cols><sheetData>${s.rows.map((r, ri) => `<row r="${ri + 1}">${r.map((v, ci) => typeof v === 'number' ? `<c r="${col(ci)}${ri + 1}"><v>${v}</v></c>` : `<c r="${col(ci)}${ri + 1}" t="inlineStr"><is><t>${x(v)}</t></is></c>`).join('')}</row>`).join('')}</sheetData></worksheet>`;
    return zip([
      { name: '[Content_Types].xml', data: `${H}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>` },
      { name: '_rels/.rels', data: `${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>` },
      { name: 'xl/workbook.xml', data: `${H}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s, i) => `<sheet name="${x(s.name).slice(0, 31)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>` },
      { name: 'xl/_rels/workbook.xml.rels', data: `${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}</Relationships>` },
      ...sheets.map((s, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, data: sheetXml(s) }))
    ]);
  }
  const XMIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  window.IMARA_EXPORT = { makePDF, makeXLSX };

  /* =============== 1. IMPACT REPORTING: Unduh PDF & Ekspor Excel =============== */
  const imp = $('#page-halaman_impact_reporting');
  const IMPACT = {
    kpi: [['Total Impact Value', 'Rp 4.2B (+12.4% vs LY)'], ['UMKM Terbantu', '842 Unit'], ['Graduasi Mustahik', '156 Orang'], ['Skor ESG', '88/100']],
    dana: [['Modal Kerja', 45], ['Pelatihan', 25], ['Infrastruktur', 30]],
    eko: [['Peningkatan Pendapatan', '+28%'], ['Penyerapan Tenaga Kerja', '1,240'], ['Akses Kredit Baru', 'Rp 1.1B']],
    env: [['Reduksi Emisi Karbon', '42.5 Ton'], ['Lahan Hijau Direvitalisasi', '12 Ha'], ['Efisiensi Energi', '15%']],
    sos: [['Indeks Kesejahteraan', '7.8/10'], ['Peserta Pelatihan Skill', '2,500+'], ['Akses Air Bersih', '14 Desa']],
    grad: [['Telah Lulus', '156'], ['Success Rate', '82%'], ['Kepuasan', '4.5'], ['Rata-rata Waktu', '12 Bulan']]
  };
  const bt = byText(imp, 'button', 'Unduh PDF'), bx = byText(imp, 'button', 'Ekspor Excel');
  if (bt) bt.onclick = () => {
    const L = ['Ringkasan eksekutif dampak ekonomi dan sosial periode Q4 2023.', '# Indikator Utama', ...IMPACT.kpi.map(k => `- ${k[0]}: ${k[1]}`),
      '# Distribusi Pendanaan', ...IMPACT.dana.map(d => `- ${d[0]}: ${d[1]}%`),
      '# Dampak Ekonomi', ...IMPACT.eko.map(d => `- ${d[0]}: ${d[1]}`), '# Dampak Lingkungan', ...IMPACT.env.map(d => `- ${d[0]}: ${d[1]}`), '# Dampak Sosial', ...IMPACT.sos.map(d => `- ${d[0]}: ${d[1]}`),
      '# Graduasi Mustahik: Program Kemandirian', ...IMPACT.grad.map(d => `- ${d[0]}: ${d[1]}`), 'ID: IMARA-REP-2023-Q4 - Verified by Audit Board'];
    download(makePDF('Impact Reporting Q4 2023', L), 'IMARA-Impact-Reporting-Q4-2023.pdf', 'application/pdf'); toast('PDF berhasil diunduh');
  };
  if (bx) bx.onclick = () => {
    download(makeXLSX([
      { name: 'Ringkasan', rows: [['Indikator', 'Nilai'], ...IMPACT.kpi] },
      { name: 'Distribusi Dana', rows: [['Kategori', 'Persentase (%)'], ...IMPACT.dana] },
      { name: 'Dampak', rows: [['Kelompok', 'Indikator', 'Nilai'], ...IMPACT.eko.map(r => ['Ekonomi', ...r]), ...IMPACT.env.map(r => ['Lingkungan', ...r]), ...IMPACT.sos.map(r => ['Sosial', ...r])] },
      { name: 'Graduasi', rows: [['Indikator', 'Nilai'], ...IMPACT.grad] }
    ]), 'IMARA-Impact-Reporting-Q4-2023.xlsx', XMIME); toast('Excel berhasil diunduh');
  };

  /* =============== 3. PERUSAHAAN: Export Dampak (PDF) =============== */
  const prs = $('#page-dashboard_perusahaan'), be = byText(prs, 'button', 'Export Dampak');
  if (be) be.onclick = () => {
    download(makePDF('Enterprise Impact Overview - Astra International', ['Laporan real-time dampak ESG dan pemanfaatan anggaran CSR tahun 2024.',
      '# Pemanfaatan Anggaran CSR', '- Terdistribusi: Rp 4.280.000.000 (82%)', '- Target tahunan: Rp 5,2 M', '- Sisa anggaran: Rp 920 jt',
      '# Alokasi Bidang', '- Pendidikan: 35%', '- Lingkungan: 45%', '- Ekonomi: 20%', '# Fokus Utama SDGs', '- SDG 13, SDG 4, SDG 14, SDG 10',
      '# Indikator Dampak', '- Carbon Avoided: 12.4K tCO2e (+14.2% YoY)', '- Impacted Communities: 450.8K jiwa (+28.5% YoY)', '- Transparency Score: AA+ (Top 5% Industry Benchmarking)']),
      'IMARA-Dampak-Perusahaan-2024.pdf', 'application/pdf'); toast('PDF berhasil diunduh');
  };

  /* =============== 4-5. PERUSAHAAN: Lihat Semua & Dukung Proyek =============== */
  const all = byText(prs, 'a', 'Lihat Semua Marketplace'); if (all) all.dataset.goto = 'marketplace_proyek';

  // halaman detail proyek marketplace
  const sec = document.createElement('section');
  sec.id = 'page-market_detail'; sec.dataset.page = 'market_detail'; sec.className = 'app-page bg-background text-on-surface min-h-screen'; sec.hidden = true;
  sec.innerHTML = '<main class="max-w-4xl mx-auto p-8" id="md-body"></main>';
  document.body.appendChild(sec);
  let backTo = 'marketplace_proyek';
  function openDetail(d, from) {
    backTo = from;
    $('#md-body').innerHTML = `<button id="md-back" class="${btnS} mb-6">← Kembali</button>
    <div class="bg-surface-container-lowest rounded-2xl border border-outline-variant overflow-hidden shadow-sm">
      ${d.img ? `<img src="${esc(d.img)}" class="w-full h-72 object-cover" alt="">` : ''}
      <div class="p-8"><span class="px-3 py-1 rounded-full text-xs font-bold bg-secondary-container text-on-secondary-container">${esc(d.cat)}</span>
        <h2 class="font-headline-lg text-headline-lg font-bold mt-3">${esc(d.name)}</h2>
        ${d.loc ? `<p class="text-on-surface-variant mt-1">📍 ${esc(d.loc)}</p>` : ''}
        <p class="mt-4 text-on-surface-variant">${esc(d.desc)}</p>
        <div class="grid grid-cols-3 gap-4 my-6">
          <div class="bg-surface-container p-4 rounded-xl"><p class="text-sm text-on-surface-variant">Green Score</p><p class="text-2xl font-bold text-primary">${esc(d.score)}</p></div>
          <div class="bg-surface-container p-4 rounded-xl"><p class="text-sm text-on-surface-variant">Terkumpul</p><p class="text-2xl font-bold">${esc(d.got)}</p></div>
          <div class="bg-surface-container p-4 rounded-xl"><p class="text-sm text-on-surface-variant">Target Dana</p><p class="text-2xl font-bold">${esc(d.target)}</p></div></div>
        <div class="h-3 bg-primary/10 rounded-full mb-2"><div class="h-3 bg-primary rounded-full" style="width:${d.pct}%"></div></div>
        <p class="text-primary font-bold mb-6">${d.pct}% terdanai</p>
        <h3 class="font-bold mb-2">Dokumen & Verifikasi</h3>
        <ul class="mb-6 space-y-1"><li>✅ Terverifikasi assessor IMARA</li><li>✅ Dokumen legal lengkap</li><li>✅ Monitoring dampak berkala</li></ul>
        <button id="md-fund" class="${btnP}">Dukung Proyek Ini</button></div></div>`;
    $('#md-back').onclick = () => window.showPage(backTo);
    $('#md-fund').onclick = () => fundModal(d);
    window.showPage('market_detail');
  }
  function fundModal(d) {
    const m = $('#imara-modal');
    m.innerHTML = `<div class="bg-white rounded-2xl p-8 w-full max-w-md"><h3 class="font-bold text-xl mb-4">Dukung: ${esc(d.name)}</h3>
      <label class="font-bold">Nominal dukungan (Rp)</label><input id="f-nom" type="number" min="1" class="${inp} mb-2" placeholder="mis. 50000000">
      <p id="f-err" class="text-error font-bold"></p>
      <div class="flex justify-end gap-3 mt-4"><button id="f-no" class="${btnS}">Batal</button><button id="f-ok" class="${btnP}">Konfirmasi</button></div></div>`;
    m.classList.add('open');
    $('#f-no').onclick = () => m.classList.remove('open');
    $('#f-ok').onclick = () => { const v = Number($('#f-nom').value); if (!v || v < 1) { $('#f-err').textContent = 'Masukkan nominal yang valid.'; return; } m.classList.remove('open'); toast('Terima kasih! Dukungan Rp ' + v.toLocaleString('id-ID') + ' tercatat.'); };
  }
  // dari kartu dashboard perusahaan
  $$('button', prs).filter(b => txt(b) === 'Dukung Proyek').forEach(b => b.addEventListener('click', () => {
    let c = b; while (c.parentElement && !c.querySelector('h5')) c = c.parentElement;
    const img = $('img', c), cat = $$('div', c).find(d => !d.children.length && txt(d) && d.className.includes('absolute'));
    openDetail({ img: img ? img.src : '', cat: cat ? txt(cat) : 'Proyek Hijau', name: txt($('h5', c)), loc: 'Indonesia', desc: txt($('p', c)), score: '90', got: 'Rp 1,2 M', target: 'Rp 2 M', pct: 60 }, 'dashboard_perusahaan');
  }));
  // tombol "Lihat Detail" di marketplace
  const mp = $('#page-marketplace_proyek');
  $$('button', mp).filter(b => txt(b) === 'Lihat Detail').forEach(b => b.addEventListener('click', () => {
    let c = b; while (!($('h3', c) && c.parentElement.querySelectorAll('h3').length > 1)) c = c.parentElement;
    const t = txt(c), img = $('img', c), g = t.match(/Ter\w*pul:\s*(Rp\s?[\d.,]+\s?\w*)\s*(\d+)%/), tg = t.match(/Target:\s*(Rp\s?[\d.,]+)/);
    const lo = $$('.material-symbols-outlined', c).find(i => txt(i) === 'location_on');
    const sc = $$('.material-symbols-outlined', c).find(i => txt(i) === 'verified');
    openDetail({ img: img ? img.src : '', cat: (() => { const e = $$('[class*="absolute"]', c).find(x => x.querySelector('.material-symbols-outlined') && !/^\W*verified/.test(txt(x))); return e ? txt($$('span', e).pop()) : 'Proyek Hijau'; })(), name: txt($('h3', c)), loc: lo ? txt(lo.parentElement).replace('location_on', '').trim() : '', desc: 'Proyek berkelanjutan yang telah terverifikasi secara cerdas oleh IMARA dan siap menerima dukungan pendanaan.', score: sc ? txt(sc.parentElement).replace(/\D/g, '') : '90', got: g ? g[1] : '-', target: tg ? tg[1] : '-', pct: g ? +g[2] : 50 }, 'marketplace_proyek');
  }));

  /* =============== 2. LAZ: tombol + -> Assessment Baru =============== */
  const laz = $('#page-dashboard_laz'), fab = $('button.fixed', laz);
  const PROJECTS = {};   // data detail untuk assessor
  if (fab) fab.addEventListener('click', () => {
    const m = $('#imara-modal');
    m.innerHTML = `<div class="bg-white rounded-2xl p-8 w-full max-w-xl max-h-[90vh] overflow-y-auto"><div class="flex justify-between mb-4"><h3 class="font-bold text-xl">Assessment Baru</h3><button id="a-x" class="text-2xl">×</button></div>
      <div class="space-y-3">
      <div><label class="font-bold">Nama Proyek *</label><input id="a-nama" class="${inp}"></div>
      <div class="grid grid-cols-2 gap-3"><div><label class="font-bold">Mitra / UMKM *</label><input id="a-umkm" class="${inp}"></div><div><label class="font-bold">Lokasi *</label><input id="a-lok" class="${inp}"></div></div>
      <div class="grid grid-cols-2 gap-3"><div><label class="font-bold">Dana Diajukan (Rp) *</label><input id="a-dana" type="number" class="${inp}"></div><div><label class="font-bold">Deadline *</label><input id="a-dl" type="date" class="${inp}"></div></div>
      <div class="grid grid-cols-2 gap-3"><div><label class="font-bold">Prioritas</label><select id="a-pri" class="${inp}"><option>Normal</option><option>Urgent</option><option>Mid-Prio</option></select></div>
      <div><label class="font-bold">Assessor</label><select id="a-asr" class="${inp}"><option>Dr. Ahmad Salim</option><option>Budi Santoso</option><option>Dr. Sarah Wijaya</option></select></div></div>
      <div><label class="font-bold">Catatan</label><textarea id="a-cat" rows="2" class="${inp}"></textarea></div></div>
      <p id="a-err" class="text-error font-bold mt-3"></p>
      <div class="flex justify-end gap-3 mt-4"><button id="a-no" class="${btnS}">Batal</button><button id="a-ok" class="${btnP}">Buat Assessment</button></div></div>`;
    m.classList.add('open');
    $('#a-x').onclick = $('#a-no').onclick = () => m.classList.remove('open');
    $('#a-ok').onclick = () => {
      const d = { nama: $('#a-nama').value.trim(), umkm: $('#a-umkm').value.trim(), lok: $('#a-lok').value.trim(), dana: $('#a-dana').value, dl: $('#a-dl').value, pri: $('#a-pri').value, asr: $('#a-asr').value, cat: $('#a-cat').value.trim() };
      if (!d.nama || !d.umkm || !d.lok || !d.dana || !d.dl) { $('#a-err').textContent = 'Lengkapi semua kolom bertanda *.'; return; }
      const tb = $('tbody', laz), tr = $('tr', tb).cloneNode(true), ps = $$('p', tr);
      ps[0].textContent = d.nama; ps[1].textContent = d.lok + ' - ' + d.umkm;
      const f = $$('p', tr).find(p => /Rp/.test(p.textContent)); if (f) f.textContent = 'Rp 0 / Rp ' + Number(d.dana).toLocaleString('id-ID');
      const bar = $$('div', tr).find(x => x.style.width); if (bar) bar.style.width = '0%';
      const st = $('span', tr); if (st) st.textContent = 'Assessment';
      tb.insertBefore(tr, tb.firstChild);
      queueAdd(d); m.classList.remove('open'); toast('Assessment dibuat & dikirim ke ' + d.asr);
    };
  });

  /* =============== 6. ASSESSOR: detail tiap proyek =============== */
  const asr = $('#page-dashboard_assessor'), secs = $$('section', asr), queue = secs[0], det = secs[1];
  const CRIT = {
    mangrove: { id: 'PRJ-00923', icon: 'forest', title: 'Proyek Reboisasi Mangrove', level: 'Verification Level: Stage 2 - Field Assessment', status: 'Status: High Urgency', dl: 'Deadline: 20 Okt 2023', photos: true, karbon: '2.4k', skor: '8.5', mitra: 'Yayasan Hijau Lestari', tier: 'Tier-1 Registered Partner',
      c: [['Verifikasi Luas Lahan', 40, 'Pastikan koordinat GPS di lapangan sesuai dengan data poligon yang diunggah di sistem.'], ['Kesehatan Bibit Mangrove', 30, 'Sampling 10% dari total bibit untuk memastikan tidak ada hama dan pertumbuhan normal.'], ['Keterlibatan Masyarakat Lokal', 30, 'Validasi dokumen daftar hadir pelatihan penanaman dan wawancara singkat perwakilan warga.']] },
    tekstil: { id: 'PRJ-01044', icon: 'bolt', title: 'Optimasi Energi Pabrik Tekstil', level: 'Verification Level: Stage 1 - Document & Energy Audit', status: 'Status: Normal Priority', dl: 'Deadline: 28 Okt 2023', karbon: '5.1k', skor: '7.9', mitra: 'PT Tekstil Nusantara Hijau', tier: 'Tier-2 Registered Partner',
      c: [['Audit Konsumsi Energi', 40, 'Bandingkan data meteran listrik 12 bulan terakhir dengan laporan efisiensi energi yang diunggah.'], ['Instalasi Peralatan Hemat Energi', 35, 'Periksa langsung mesin, inverter, dan panel surya atap sesuai spesifikasi di proposal.'], ['Pelatihan & Kepatuhan K3', 25, 'Validasi sertifikat pelatihan operator dan kepatuhan keselamatan kerja di area produksi.']] },
    limbah: { id: 'PRJ-00812', icon: 'water_drop', title: 'Pengolahan Limbah Cair Terpadu', level: 'Verification Level: Stage 2 - Field Assessment', status: 'Status: Medium Priority', dl: 'Deadline: 31 Okt 2023', karbon: '1.8k', skor: '8.1', mitra: 'Koperasi Tirta Lestari', tier: 'Tier-1 Registered Partner',
      c: [['Kapasitas Instalasi IPAL', 40, 'Pastikan kapasitas dan debit olah IPAL di lapangan sesuai dengan rancangan teknis yang diajukan.'], ['Kualitas Air Olahan', 35, 'Ambil sampel outlet dan bandingkan parameter BOD, COD, dan pH dengan baku mutu.'], ['Dampak pada Warga Sekitar', 25, 'Wawancarai perwakilan warga tentang bau, kualitas air sungai, dan keluhan yang pernah diterima.']] }
  };
  const idToKey = { 'PRJ-00923': 'mangrove', 'PRJ-01044': 'tekstil', 'PRJ-00812': 'limbah' };
  const items = () => $$('.divide-y > div', queue);
  const drafts = {};
  let cur = 'mangrove';
  function saveDraft() {
    drafts[cur] = { cb: $$('input[type=checkbox]', det).map(i => i.checked), sc: $$('input[type=number]', det).map(i => i.value), nt: $$('input[type=text]', det).map(i => i.value), sel: $('select', det).selectedIndex };
  }
  function showProj(key) {
    saveDraft(); cur = key; const p = CRIT[key];
    $('h3', det).textContent = p.title; $('h3', det).parentElement.querySelector('p').textContent = p.level;
    const ic = $('.material-symbols-outlined', det); ic.textContent = p.icon;
    const stEl = $$('div', det).find(d => !d.children.length && txt(d).startsWith('Status:')), dlEl = $$('div', det).find(d => !d.children.length && txt(d).startsWith('Deadline:'));
    if (stEl) stEl.textContent = p.status; if (dlEl) dlEl.textContent = p.dl;
    $$('input[type=checkbox]', det).forEach((cb, i) => {
      const root = cb.parentElement, ps = $$('p', root), c = p.c[i];
      ps[0].textContent = c[0]; $('span', root).textContent = 'BOBOT: ' + c[1] + '%'; ps[1].textContent = c[2];
    });
    const imgs = $$('img', det); if (imgs.length) imgs[0].parentElement.parentElement.style.display = p.photos ? '' : 'none';
    const h5 = $$('h5', det); if (h5[0]) h5[0].firstChild.textContent = p.karbon + ' '; if (h5[1]) h5[1].firstChild.textContent = p.skor + ' '; if (h5[2]) { h5[2].textContent = p.mitra; h5[2].nextElementSibling.textContent = p.tier; }
    const d = drafts[key];
    $$('input[type=checkbox]', det).forEach((i, n) => i.checked = d ? d.cb[n] : false);
    $$('input[type=number]', det).forEach((i, n) => i.value = d ? d.sc[n] : '');
    $$('input[type=text]', det).forEach((i, n) => i.value = d ? d.nt[n] : '');
    $('select', det).selectedIndex = d ? d.sel : 0;
    items().forEach(it => { const on = it.dataset.key === key; it.classList.toggle('bg-primary/5', on); it.classList.toggle('border-l-4', on); it.classList.toggle('border-primary', on); it.classList.toggle('bg-surface-container-lowest', !on); });
  }
  function bindItem(it) { it.style.cursor = 'pointer'; it.addEventListener('click', () => showProj(it.dataset.key)); }
  items().forEach(it => { const m = txt(it).match(/PRJ-\d+/); it.dataset.key = m ? idToKey[m[0]] : 'mangrove'; bindItem(it); });
  function queueAdd(d) {
    const key = 'new' + Date.now(), list = $('.divide-y', queue), it = items()[1].cloneNode(true);
    $$('span', it)[0].textContent = d.nama; $$('span', it)[1].textContent = d.pri.toUpperCase();
    $('p', it).textContent = 'ID: PRJ-' + String(Math.floor(Math.random() * 90000) + 10000) + ' | ' + d.lok;
    const dt = $$('span', it).find(s => /Submitted/.test(s.textContent)); if (dt) dt.lastChild.textContent = ' Submitted: ' + new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    it.dataset.key = key; list.insertBefore(it, list.firstChild);
    CRIT[key] = { icon: 'assignment', title: d.nama, level: 'Verification Level: Stage 1 - Document Review (' + d.asr + ')', status: 'Status: ' + d.pri + ' Priority', dl: 'Deadline: ' + d.dl, karbon: '-', skor: '-', mitra: d.umkm, tier: 'Dana diajukan Rp ' + Number(d.dana).toLocaleString('id-ID'),
      c: [['Verifikasi Dokumen Legal', 40, 'Periksa NIB, NPWP, dan izin usaha yang diunggah mitra.'], ['Verifikasi Lokasi Proyek', 30, 'Pastikan lokasi ' + d.lok + ' sesuai dengan data proposal.'], ['Kelayakan Dampak', 30, d.cat || 'Nilai potensi dampak lingkungan dan sosial proyek.']] };
    bindItem(it); const bd = $$('span', queue).find(s => /BARU/.test(s.textContent)); if (bd) bd.textContent = (parseInt(bd.textContent) + 1) + ' BARU';
  }

  /* =============== 7. ADMIN: Export Data =============== */
  const adm = $('#page-dashboard_administrator'), ex = byText(adm, 'button', 'Export Data');
  if (ex) ex.onclick = () => {
    const leaves = td => td.children.length ? $$('*', td).filter(e => !e.children.length).map(txt).filter(Boolean) : [txt(td)];
    const rows = $$('tbody tr', adm).filter(r => r.style.display !== 'none' && $$('td', r).length >= 5).map(r => {
      const td = $$('td', r), n = leaves(td[0]), v = leaves(td[4]);
      return [n[1] || n[0] || '', n[2] || '', leaves(td[1]).pop() || '', leaves(td[2]).join(' '), leaves(td[3]).pop() || '', v.pop() || ''];
    });
    download(makeXLSX([{ name: 'Registrasi', rows: [['Entity Name', 'Lokasi', 'Type', 'Reg. Date', 'Status', 'Verification'], ...rows] }]), 'IMARA-Data-Registrasi-' + new Date().toISOString().slice(0, 10) + '.xlsx', XMIME);
    toast('Data diekspor (' + rows.length + ' baris)');
  };
})();
