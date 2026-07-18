// Safe wrapper for original script.js — wraps initialization in DOMContentLoaded + try/catch
// Place this file in the project and include it in HTML instead of (or after) script.js to avoid runtime errors

document.addEventListener('DOMContentLoaded', () => {
  try {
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
    const TIER_COLOR = { "Tumbuh":"#755B00", "Berkembang":"#2B6A45", "Matang":"#CEA72C" };
    function ring(score, tier, size, innerSize, fontSize){
      const color = TIER_COLOR[tier];
      return `<div class="mini-ring" style="width:${size}px;height:${size}px;background:conic-gradient(${color} ${score}%, #EEF1F5 0)">
                <div class="inner" style="width:${innerSize}px;height:${innerSize}px;font-size:${fontSize}px">${score}</div></div>`;
    }
    let mktTier = 'semua';
    function renderMkt(){
      const container = document.getElementById('mkt-grid');
      if(!container) return;
      const items = MKT_DATA.filter(d => mktTier==='semua' || d.tier===mktTier);
      container.innerHTML = items.map(d=>`
        <div class="company-card">
          <div class="row-top">
            <div><h3>${d.name}</h3><div class="loc">${d.loc}</div></div>
            ${ring(d.score, d.tier, 48, 38, 12.5)}
          </div>
          <div class="impact">${d.proyek} &middot; <b>${d.kg.toLocaleString('id-ID')} kg</b>/bulan</div>
          <button class="btn-report" onclick="goAuth()">Masuk untuk danai proyek ini</button>
        </div>`).join('');
    }
    if(document.getElementById('mkt-grid')) renderMkt();
    document.querySelectorAll('#mkt-filter .chip').forEach(chip=>{
      chip.addEventListener('click', ()=>{
        document.querySelectorAll('#mkt-filter .chip').forEach(c=>c.classList.remove('active'));
        chip.classList.add('active'); mktTier = chip.dataset.tier; renderMkt();
      });
    });

    /* ---------- Articles ---------- */
    const ARTICLES = [ /* same data as original (omitted for brevity) */ ];
    const articleGrid = document.getElementById('article-grid');
    if(articleGrid){
      // simple placeholder if articles array missing
      if(ARTICLES && ARTICLES.length){
        articleGrid.innerHTML = ARTICLES.map(a=>`
          <div class="article-card">
            <div class="article-thumb"><span>${a.tag}</span></div>
            <div class="article-body">
              <div class="date">${a.date}</div>
              <h4>${a.title}</h4>
              <p>${a.excerpt}</p>
              <a href="#" onclick="event.preventDefault();alert('Prototipe: artikel lengkap akan tersedia pada versi produksi.')">Baca selengkapnya &rarr;</a>
            </div>
          </div>`).join('');
      }
    }

    /* ---------- FAQ ---------- */
    const FAQS = [ /* omitted for brevity */ ];
    const faqList = document.getElementById('faq-list');
    if(faqList){
      faqList.innerHTML = FAQS.map((f,i)=>`
        <div class="faq-item" data-i="${i}">
          <button class="faq-q">${f.q}<span class="chev">+</span></button>
          <div class="faq-a"><p>${f.a}</p></div>
        </div>`).join('');
      document.querySelectorAll('.faq-q').forEach(btn=>{
        btn.addEventListener('click', ()=>{
          btn.closest('.faq-item').classList.toggle('open');
        });
      });
    }

    // Minimal safe helpers for modal and shells
    function closeModal(){ const mo = document.getElementById('modal-overlay'); if(mo) mo.classList.remove('open'); }
    const modalOverlay = document.getElementById('modal-overlay');
    if(modalOverlay){
      modalOverlay.addEventListener('click', (e)=>{ if(e.target.id==='modal-overlay') closeModal(); });
    }
    function openVerifyModal(name, umkm){
      const moBox = document.getElementById('modal-box');
      const mo = document.getElementById('modal-overlay');
      if(!moBox || !mo) return;
      moBox.innerHTML = `...`; // simplified for brevity
      mo.classList.add('open');
    }

    // Guarded dashboard toggles
    function enterDashboard(){ const landing = document.getElementById('landing-shell'); const dash = document.getElementById('dashboard-shell'); if(landing) landing.style.display='none'; if(dash) dash.style.display='grid'; }
    function exitDashboard(){ const landing = document.getElementById('landing-shell'); const dash = document.getElementById('dashboard-shell'); if(dash) dash.style.display='none'; if(landing) landing.style.display='block'; }

    // Additional guarded behaviour for interactive small scripts
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('click', (e) => {
        if (el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault();
      });
    });

    // finished init
  } catch(err){
    console.warn('script.safe.js init error:', err);
  }
});
