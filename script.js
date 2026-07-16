/* ---------- Marketplace data ---------- */
const MKT_DATA = [
  { name:"Kelompok Daur Ulang Amanah", loc:"Semarang, Jawa Tengah", proyek:"Pengelolaan Sampah Organik", score:91, tier:"Matang", kg:1560,
    funded:45000000, target:60000000, durasi:"12 Bulan", mustahik:4, omzetNaik:"+35%", emisi:"18 ton CO2e" },
  { name:"Budidaya Jamur Tiram Ramah Lingkungan", loc:"Bogor, Jawa Barat", proyek:"Pertanian Berkelanjutan", score:87, tier:"Matang", kg:850,
    funded:50000000, target:80000000, durasi:"10 Bulan", mustahik:3, omzetNaik:"+28%", emisi:"0,85 ton CO2e" },
  { name:"Kelompok Tani Hijau Makmur", loc:"Sleman, Yogyakarta", proyek:"Pengelolaan Sampah Organik", score:64, tier:"Berkembang", kg:610,
    funded:30000000, target:55000000, durasi:"9 Bulan", mustahik:5, omzetNaik:"+15%", emisi:"6 ton CO2e" },
  { name:"UD Barokah Pupuk Organik", loc:"Malang, Jawa Timur", proyek:"Pengelolaan Sampah Organik", score:45, tier:"Berkembang", kg:380,
    funded:15000000, target:40000000, durasi:"8 Bulan", mustahik:2, omzetNaik:"+9%", emisi:"3 ton CO2e" },
  { name:"Bank Sampah Nur Ilahi", loc:"Cirebon, Jawa Barat", proyek:"Pengelolaan Sampah Organik", score:28, tier:"Tumbuh", kg:150,
    funded:8000000, target:35000000, durasi:"6 Bulan", mustahik:2, omzetNaik:"+4%", emisi:"1,2 ton CO2e" },
  { name:"Green House Melon Barokah", loc:"Banyuwangi, Jawa Timur", proyek:"Pertanian Berkelanjutan", score:73, tier:"Matang", kg:920,
    funded:35000000, target:50000000, durasi:"10 Bulan", mustahik:3, omzetNaik:"+22%", emisi:"5 ton CO2e" }
];
const TIER_COLOR = { "Tumbuh":"#8A6D3F", "Berkembang":"#3B6350", "Matang":"#B98F1F" };
function ring(score, tier, size, innerSize, fontSize){
  const color = TIER_COLOR[tier];
  return `<div class="mini-ring" style="width:${size}px;height:${size}px;background:conic-gradient(${color} ${score}%, #E8ECE1 0)">
            <div class="inner" style="width:${innerSize}px;height:${innerSize}px;font-size:${fontSize}px">${score}</div></div>`;
}
let mktTier = 'semua';
function renderMkt(){
  const items = MKT_DATA.filter(d => mktTier==='semua' || d.tier===mktTier);
  document.getElementById('mkt-grid').innerHTML = items.map(d=>`
    <div class="company-card">
      <div class="row-top">
        <div><h3>${d.name}</h3><div class="loc">${d.loc}</div></div>
        ${ring(d.score, d.tier, 48, 38, 12.5)}
      </div>
      <div class="impact">${d.proyek} &middot; <b>${d.kg.toLocaleString('id-ID')} kg</b>/bulan</div>
      <button class="btn-report" onclick="goAuth()">Masuk untuk danai proyek ini</button>
    </div>`).join('');
}
renderMkt();
document.querySelectorAll('#mkt-filter .chip').forEach(chip=>{
  chip.addEventListener('click', ()=>{
    document.querySelectorAll('#mkt-filter .chip').forEach(c=>c.classList.remove('active'));
    chip.classList.add('active'); mktTier = chip.dataset.tier; renderMkt();
  });
});

/* ---------- Artikel data ---------- */
const ARTICLES = [
  {tag:"Wawasan", date:"10 Jul 2026", title:"Zakat Produktif dan Jalan Menuju UMKM Naik Kelas", excerpt:"Bagaimana pendampingan berkelanjutan bisa mengubah bantuan sekali cair menjadi usaha yang mandiri."},
  {tag:"Riset", date:"02 Jul 2026", title:"Mengukur Dampak Lingkungan UMKM Skala Mikro, Bisakah?", excerpt:"Tantangan dan pendekatan praktis dalam menilai dampak lingkungan usaha berskala kecil."},
  {tag:"Panduan", date:"28 Jun 2026", title:"Apa Itu Skor Hijau dan Kenapa Penting", excerpt:"Mengenal empat pilar penilaian yang menjadi dasar Skor Hijau setiap proyek di platform kami."},
  {tag:"Studi Kasus", date:"15 Jun 2026", title:"Kolaborasi LAZ dan Perusahaan untuk Ekonomi Hijau", excerpt:"Contoh kemitraan yang menghubungkan dana ZISWAF dengan kebutuhan pelaporan ESG korporasi."},
  {tag:"Panduan", date:"05 Jun 2026", title:"Empat Pilar Penilaian Proyek Hijau Barakah Hijau", excerpt:"Penjelasan Environmental, Economic, Social, dan Governance dalam metodologi skoring kami."},
  {tag:"Wawasan", date:"22 Mei 2026", title:"Kenapa Transparansi Penting dalam Pengelolaan ZISWAF", excerpt:"Kepercayaan muzakki dibangun dari keterbukaan proses, bukan sekadar hasil akhir."}
];
document.getElementById('article-grid').innerHTML = ARTICLES.map(a=>`
  <div class="article-card">
    <div class="article-thumb"><span>${a.tag}</span></div>
    <div class="article-body">
      <div class="date">${a.date}</div>
      <h4>${a.title}</h4>
      <p>${a.excerpt}</p>
      <a href="#" onclick="event.preventDefault();alert('Prototipe: artikel lengkap akan tersedia pada versi produksi.')">Baca selengkapnya &rarr;</a>
    </div>
  </div>`).join('');

/* ---------- FAQ data ---------- */
const FAQS = [
  {q:"Apa itu Barakah Hijau?", a:"Barakah Hijau adalah platform yang menghubungkan Lembaga Amil Zakat dan perusahaan dengan UMKM hijau melalui sistem validasi dan pemantauan dampak yang transparan."},
  {q:"Bagaimana proyek dinilai kelayakannya?", a:"Setiap proyek dinilai oleh Assessor berdasarkan empat pilar yaitu Environmental, Economic, Social, dan Governance, menghasilkan Skor Hijau dari 0 hingga 100."},
  {q:"Siapa saja yang bisa bergabung?", a:"UMKM pengelola proyek hijau, Lembaga Amil Zakat, perusahaan dengan program CSR, serta Assessor yang bermitra dengan kami."},
  {q:"Apakah Barakah Hijau menyalurkan dana secara langsung?", a:"Tidak. Barakah Hijau adalah penyedia teknologi validasi dan data. Keputusan penyaluran dana tetap berada di tangan Lembaga Amil Zakat dan perusahaan mitra."},
  {q:"Bagaimana cara UMKM mengajukan proyek?", a:"UMKM mendaftar, melengkapi data proyek, dan mengajukan proposal melalui dashboard. Proses verifikasi dan assessment berlangsung setelah pengajuan diterima."}
];
document.getElementById('faq-list').innerHTML = FAQS.map((f,i)=>`
  <div class="faq-item" data-i="${i}">
    <button class="faq-q">${f.q}<span class="chev">+</span></button>
    <div class="faq-a"><p>${f.a}</p></div>
  </div>`).join('');
document.querySelectorAll('.faq-q').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    btn.closest('.faq-item').classList.toggle('open');
  });
});

/* ---------- Landing nav ---------- */
document.querySelectorAll('.lnav').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.lnav').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.lpage').forEach(p=>p.style.display='none');
    document.getElementById('lp-'+btn.dataset.p).style.display='block';
  });
});
function goAuth(){
  document.querySelectorAll('.lnav').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.lpage').forEach(p=>p.style.display='none');
  document.getElementById('lp-auth').style.display='block';
  window.scrollTo({top:0, behavior:'smooth'});
}

/* ---------- Auth tabs ---------- */
function switchAuthTab(tab){
  document.querySelectorAll('.atab').forEach(b=>b.classList.remove('active'));
  document.querySelector(`.atab[data-a="${tab}"]`).classList.add('active');
  document.getElementById('auth-masuk').style.display = tab==='masuk' ? 'block':'none';
  document.getElementById('auth-daftar').style.display = tab==='daftar' ? 'block':'none';
  document.getElementById('auth-switch-line').innerHTML = tab==='masuk'
    ? 'Belum punya akun? <button onclick="switchAuthTab(\'daftar\')">Daftar di sini</button>'
    : 'Sudah punya akun? <button onclick="switchAuthTab(\'masuk\')">Masuk di sini</button>';
}
document.querySelectorAll('.atab').forEach(btn=>{
  btn.addEventListener('click', ()=> switchAuthTab(btn.dataset.a));
});
document.querySelectorAll('#role-pick .rp').forEach(rp=>{
  rp.addEventListener('click', ()=>{
    document.querySelectorAll('#role-pick .rp').forEach(r=>r.classList.remove('active'));
    rp.classList.add('active');
  });
});
function handleAuthSubmit(){
  const activeTab = document.querySelector('.atab.active').dataset.a;
  let role = 'UMKM';
  if(activeTab==='daftar'){
    role = document.querySelector('#role-pick .rp.active').dataset.r;
  }
  if(role==='UMKM'){
    enterDashboard();
  } else if(role==='LAZ'){
    enterFunderDashboard();
  } else if(role==='Assessor' || role==='Admin'){
    enterAdminDashboard();
  } else {
    alert('Prototipe: dashboard untuk peran ini akan dibangun pada tahap berikutnya.');
  }
}

/* ---------- Enter / exit dashboard (UMKM) ---------- */
function enterDashboard(){
  document.getElementById('landing-shell').style.display='none';
  document.getElementById('dashboard-shell').style.display='grid';
}
function exitDashboard(){
  document.getElementById('dashboard-shell').style.display='none';
  document.getElementById('landing-shell').style.display='block';
}

/* ---------- Enter / exit dashboard (Funder) ---------- */
function enterFunderDashboard(){
  document.getElementById('landing-shell').style.display='none';
  document.getElementById('funder-shell').style.display='grid';
  renderFunderMarket();
  document.getElementById('fdash-mkt-grid').innerHTML = document.getElementById('fmkt-grid').innerHTML;
  attachFunderMarketButtons('fdash-mkt-grid');
  renderFundingList();
  showFunderDetail(0);
}
function exitFunderDashboard(){
  document.getElementById('funder-shell').style.display='none';
  document.getElementById('landing-shell').style.display='block';
}

const TIER_COLOR_MAP = TIER_COLOR;
let fmktTier = 'semua';
function renderFunderMarket(){
  const items = MKT_DATA.filter(d => fmktTier==='semua' || d.tier===fmktTier);
  document.getElementById('fmkt-grid').innerHTML = items.map((d)=>`
    <div class="company-card">
      <div class="row-top">
        <div><h3>${d.name}</h3><div class="loc">${d.loc}</div></div>
        ${ring(d.score, d.tier, 48, 38, 12.5)}
      </div>
      <div class="impact">${d.proyek} &middot; <b>${d.kg.toLocaleString('id-ID')} kg</b>/bulan</div>
      <button class="btn-report" data-name="${d.name}" onclick="showFunderDetailByName(this.dataset.name)">Lihat detail proyek</button>
    </div>`).join('');
}
function attachFunderMarketButtons(containerId){
  document.querySelectorAll('#'+containerId+' .btn-report').forEach(btn=>{
    btn.setAttribute('onclick', "showFunderDetailByName(this.dataset.name)");
  });
}
document.querySelectorAll('#fmkt-filter .chip').forEach(chip=>{
  chip.addEventListener('click', ()=>{
    document.querySelectorAll('#fmkt-filter .chip').forEach(c=>c.classList.remove('active'));
    chip.classList.add('active'); fmktTier = chip.dataset.tier; renderFunderMarket();
  });
});

function showFunderDetailByName(name){
  const idx = MKT_DATA.findIndex(d=>d.name===name);
  showFunderDetail(idx<0?0:idx);
  document.querySelectorAll('.fnav').forEach(b=>b.classList.remove('active'));
  document.querySelector('.fnav[data-p="detail"]').classList.add('active');
  document.querySelectorAll('.fpage').forEach(p=>p.style.display='none');
  document.getElementById('fp-detail').style.display='block';
}
function showFunderDetail(idx){
  const d = MKT_DATA[idx];
  const pct = Math.round((d.funded/d.target)*100);
  document.getElementById('funder-detail-content').innerHTML = `
    <div class="detail-hero">
      <div class="thumb">&#127793;</div>
      <div>
        <h2 style="font-size:20px;font-weight:600;color:var(--forest-dark);">${d.name}</h2>
        <div class="tag-row">
          <span class="pill tier" style="background:${TIER_COLOR_MAP[d.tier]}">${d.tier}</span>
          <span class="pill">${d.proyek}</span>
          <span class="pill">${d.loc}</span>
          <span class="pill">Skor ${d.score}/100</span>
        </div>
      </div>
    </div>
    <div class="fund-grid" style="margin-top:0;margin-bottom:18px;">
      <div class="card"><h3>Dana Tersalurkan</h3><p class="mono" style="font-size:17px;color:var(--forest-dark);">Rp ${d.funded.toLocaleString('id-ID')} / Rp ${d.target.toLocaleString('id-ID')}</p><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div></div>
      <div class="card"><h3>Durasi Proyek</h3><p class="mono" style="font-size:17px;color:var(--forest-dark);">${d.durasi}</p></div>
      <div class="card"><h3>Penerima Mustahik</h3><p class="mono" style="font-size:17px;color:var(--forest-dark);">${d.mustahik} Orang</p></div>
    </div>
    <p class="eyebrow">Dampak proyek</p>
    <div class="impact-row" style="margin-bottom:22px;">
      <div class="impact-item"><div class="ic">&#128200;</div><div class="v">${d.omzetNaik}</div><div class="l">Omzet UMKM</div></div>
      <div class="impact-item"><div class="ic">&#9851;&#65039;</div><div class="v">${d.kg.toLocaleString('id-ID')} kg</div><div class="l">Terkelola/bulan</div></div>
      <div class="impact-item"><div class="ic">&#127757;</div><div class="v">${d.emisi}</div><div class="l">Emisi berkurang</div></div>
      <div class="impact-item"><div class="ic">&#11088;</div><div class="v">${d.score}/100</div><div class="l">Skor Hijau</div></div>
    </div>
    <button class="btn-primary" onclick="alert('Prototipe: proses pengajuan pendanaan akan tersedia pada versi produksi.')">Ajukan Pendanaan</button>
  `;
}

function renderFundingList(){
  const recent = [MKT_DATA[1], MKT_DATA[0], MKT_DATA[5]];
  document.getElementById('funding-list').innerHTML = recent.map(d=>`
    <div class="funding-card">
      <div class="fthumb">&#127793;</div>
      <div class="fmeta"><strong>${d.name}</strong><span>${d.loc}</span></div>
      <div class="famt">Rp ${d.funded.toLocaleString('id-ID')}</div>
    </div>`).join('');
}

document.querySelectorAll('.fnav').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.fnav').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.fpage').forEach(p=>p.style.display='none');
    document.getElementById('fp-'+btn.dataset.p).style.display='block';
  });
});

/* ---------- Enter / exit dashboard (Admin/Assessor) ---------- */
function enterAdminDashboard(){
  document.getElementById('landing-shell').style.display='none';
  document.getElementById('admin-shell').style.display='grid';
}
function exitAdminDashboard(){
  document.getElementById('admin-shell').style.display='none';
  document.getElementById('landing-shell').style.display='block';
  closeModal();
}
document.querySelectorAll('.anav').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.anav').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.apage').forEach(p=>p.style.display='none');
    document.getElementById('ap-'+btn.dataset.p).style.display='block';
  });
});

/* ---------- Modal helpers ---------- */
function closeModal(){
  document.getElementById('modal-overlay').classList.remove('open');
}
document.getElementById('modal-overlay').addEventListener('click', (e)=>{
  if(e.target.id==='modal-overlay') closeModal();
});

/* ---------- Verifikasi Dokumen modal ---------- */
function openVerifyModal(name, umkm){
  document.getElementById('modal-box').innerHTML = `
    <h3>Verifikasi Dokumen</h3>
    <p class="mdesc"><strong>${name}</strong> &middot; diajukan oleh ${umkm}. Periksa kelengkapan dokumen sebelum melanjutkan proyek ke tahap assessment.</p>
    <div class="doc-check"><span class="cb">&#10003;</span>Proposal proyek</div>
    <div class="doc-check"><span class="cb">&#10003;</span>KTP / identitas pengelola</div>
    <div class="doc-check"><span class="cb">&#10003;</span>Surat keterangan usaha</div>
    <div class="doc-check"><span class="cb">&#10003;</span>Foto lokasi proyek</div>
    <div class="modal-actions">
      <button class="btn-reject" onclick="alert('Pengajuan \\'${name}\\' ditolak. UMKM akan menerima catatan alasan penolakan.');closeModal();">Tolak Pengajuan</button>
      <button class="btn-approve" onclick="alert('\\'${name}\\' terverifikasi dan dilanjutkan ke tahap assessment.');closeModal();">Setujui & Lanjutkan</button>
    </div>
    <button class="modal-cancel" onclick="closeModal()">Batal</button>
  `;
  document.getElementById('modal-overlay').classList.add('open');
}

/* ---------- Nilai Proyek (scoring) modal ---------- */
function openScoreModal(name){
  document.getElementById('modal-box').innerHTML = `
    <h3>Nilai Proyek</h3>
    <p class="mdesc">Berikan skor untuk <strong>${name}</strong> berdasarkan empat pilar penilaian.</p>
    <div class="score-total"><span class="lbl">Skor Hijau (rata-rata)</span><span class="val" id="score-total-val">85</span></div>
    <div class="score-input-row"><div class="sirow-top"><span>Environmental</span><b id="sv-env">85</b></div><input type="range" min="0" max="100" value="85" oninput="updateScoreTotal()" id="si-env"></div>
    <div class="score-input-row"><div class="sirow-top"><span>Economic</span><b id="sv-eco">85</b></div><input type="range" min="0" max="100" value="85" oninput="updateScoreTotal()" id="si-eco"></div>
    <div class="score-input-row"><div class="sirow-top"><span>Social</span><b id="sv-soc">85</b></div><input type="range" min="0" max="100" value="85" oninput="updateScoreTotal()" id="si-soc"></div>
    <div class="score-input-row"><div class="sirow-top"><span>Governance</span><b id="sv-gov">85</b></div><input type="range" min="0" max="100" value="85" oninput="updateScoreTotal()" id="si-gov"></div>
    <label class="field-label" style="margin-top:0;">Catatan Assessor</label>
    <textarea class="field-textarea" placeholder="Tuliskan catatan atau rekomendasi untuk UMKM"></textarea>
    <div class="modal-actions">
      <button class="btn-approve" style="flex:1;" onclick="submitScore('${name}')">Simpan Penilaian</button>
    </div>
    <button class="modal-cancel" onclick="closeModal()">Batal</button>
  `;
  document.getElementById('modal-overlay').classList.add('open');
}
function updateScoreTotal(){
  const ids = ['env','eco','soc','gov'];
  let sum = 0;
  ids.forEach(id=>{
    const v = document.getElementById('si-'+id).value;
    document.getElementById('sv-'+id).textContent = v;
    sum += Number(v);
  });
  document.getElementById('score-total-val').textContent = Math.round(sum/4);
}
function submitScore(name){
  const total = document.getElementById('score-total-val').textContent;
  alert(`Penilaian untuk '${name}' tersimpan dengan Skor Hijau ${total}/100. Proyek akan tampil di marketplace setelah disetujui admin.`);
  closeModal();
}

/* ---------- Dashboard sidebar nav ---------- */
document.querySelectorAll('.dnav').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.dnav').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.dpage').forEach(p=>p.style.display='none');
    document.getElementById('dp-'+btn.dataset.p).style.display='block';
  });
});

/* ---------- Detail Proyek tabs ---------- */
document.querySelectorAll('#detail-tabs button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('#detail-tabs button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    ['overview','timeline','monitoring','dokumen'].forEach(t=>{
      document.getElementById('dt-'+t).style.display = (t===btn.dataset.t) ? 'block' : 'none';
    });
  });
});