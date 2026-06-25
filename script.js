
/* =====================================================================
   DATA
===================================================================== */
const DATA = {
  stats: { filed: 48320, resolved: 41085, active: 2340, rate: 85 },
  categories: ["Food Adulteration","Unhygienic Conditions","Expired Products","Mislabeling / False Claims","Foreign Objects in Food","Improper Storage","Pest Infestation","Other"],
  states: ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh","Chandigarh"],
  complaints: [
    { id:"FS-2026-04821", name:"Rahul Verma", state:"Delhi", category:"Food Adulteration", product:"Brand X Milk", description:"Found synthetic substances mixed in milk. Colour was abnormal and smell was off.", status:"Under Investigation", date:"2026-06-10", officer:"Insp. Priya Sharma",
      timeline:[{date:"2026-06-10",event:"Complaint registered",done:true},{date:"2026-06-11",event:"Assigned to inspector",done:true},{date:"2026-06-13",event:"Sample collected for testing",done:true},{date:"2026-06-18",event:"Lab analysis in progress",done:false},{date:"",event:"Action / Resolution",done:false}]},
    { id:"FS-2026-03917", name:"Meera Nair", state:"Kerala", category:"Expired Products", product:"ABC Biscuits", description:"Purchased biscuits 3 months past their expiry date from local shop.", status:"Resolved", date:"2026-05-22", officer:"Insp. Arun Kumar",
      timeline:[{date:"2026-05-22",event:"Complaint registered",done:true},{date:"2026-05-23",event:"Assigned to inspector",done:true},{date:"2026-05-25",event:"Shop inspected, stock seized",done:true},{date:"2026-05-28",event:"Notice issued to shop owner",done:true},{date:"2026-06-02",event:"Case closed — penalty imposed",done:true}]},
  ],
  tips: [
    {id:1,cat:"Storage",title:"Store food at safe temperatures",desc:"Keep cold foods below 5°C and hot foods above 60°C. Bacterial growth thrives between 5°C–60°C (the danger zone).",icon:"🌡️",sev:"High"},
    {id:2,cat:"Hygiene",title:"Wash hands before handling food",desc:"Wash hands with soap for at least 20 seconds before and after handling food, especially raw meat, poultry, or eggs.",icon:"🤲",sev:"High"},
    {id:3,cat:"Labeling",title:"Check expiry dates always",desc:"Always check manufacturing and expiry dates on packaged food. Never consume products past their best-before date.",icon:"📅",sev:"High"},
    {id:4,cat:"Cooking",title:"Cook meat to safe internal temperatures",desc:"Poultry must reach 74°C internally. Ground meat 71°C. Whole cuts of beef/pork: 63°C with 3 min rest time.",icon:"🍗",sev:"High"},
    {id:5,cat:"Hygiene",title:"Separate raw and cooked foods",desc:"Never place cooked food on surfaces that held raw meat. Use separate cutting boards and utensils.",icon:"🔪",sev:"Medium"},
    {id:6,cat:"Storage",title:"Use airtight containers",desc:"Store leftovers in airtight containers and refrigerate within 2 hours. Consume refrigerated leftovers within 3–4 days.",icon:"📦",sev:"Medium"},
    {id:7,cat:"Labeling",title:"Look for FSSAI license number",desc:"All packaged food sold in India must display an FSSAI license number. Absence of this is a red flag.",icon:"🏷️",sev:"Medium"},
    {id:8,cat:"Cooking",title:"Avoid partial cooking",desc:"Never partially cook meat and store it to finish later — this encourages dangerous bacterial growth.",icon:"🔥",sev:"Medium"},
    {id:9,cat:"Hygiene",title:"Keep kitchen surfaces clean",desc:"Sanitize countertops, cutting boards, and utensils regularly using hot soapy water or food-safe disinfectants.",icon:"🧽",sev:"Low"},
    {id:10,cat:"Storage",title:"Keep dry foods away from moisture",desc:"Store grains, pulses, and spices in cool, dry, ventilated places — moisture leads to mold and contamination.",icon:"🌾",sev:"Low"},
    {id:11,cat:"Labeling",title:"Understand nutritional labels",desc:"Learn to read nutritional info panels. Watch for high sodium, trans fats, and added sugars in processed foods.",icon:"📊",sev:"Low"},
    {id:12,cat:"Cooking",title:"Thaw food safely",desc:"Thaw frozen food in the refrigerator, cold water, or microwave — never on the counter at room temperature.",icon:"🧊",sev:"Low"},
  ],
  dashboard: {
    catChart: [{label:"Adulteration",val:12840,col:"#1a6b3c"},{label:"Unhygienic",val:9200,col:"#d39334"},{label:"Expired",val:8100,col:"#e85d26"},{label:"Mislabeling",val:6500,col:"#2563eb"},{label:"Foreign Objects",val:4900,col:"#8b5cf6"},{label:"Other",val:6780,col:"#6b7280"}],
    monthly:[{m:"Jan",f:3800,r:3200},{m:"Feb",f:4100,r:3600},{m:"Mar",f:3950,r:3500},{m:"Apr",f:4600,r:4100},{m:"May",f:5200,r:4700},{m:"Jun",f:4800,r:4300},{m:"Jul",f:5100,r:4600},{m:"Aug",f:5600,r:5000},{m:"Sep",f:4900,r:4400},{m:"Oct",f:5300,r:4800},{m:"Nov",f:4700,r:4200},{m:"Dec",f:3900,r:3400}],
    states:[{s:"Uttar Pradesh",c:8200},{s:"Maharashtra",c:6700},{s:"Delhi",c:5400},{s:"Tamil Nadu",c:4800},{s:"Karnataka",c:4200},{s:"West Bengal",c:3900}],
  }
};

/* =====================================================================
   ROUTER
===================================================================== */
let currentPage = 'home';
let charts = {};

function navigate(page) {
  currentPage = page;
  document.querySelectorAll('[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
  window.scrollTo(0,0);
  const main = document.getElementById('main');
  main.innerHTML = '';
  // destroy old charts
  Object.values(charts).forEach(c => { try { c.destroy(); } catch(e){} });
  charts = {};

  const renders = { home: renderHome, report: renderReport, track: renderTrack, tips: renderTips, dashboard: renderDashboard };
  (renders[page] || renderHome)();
}

/* =====================================================================
   THEME
===================================================================== */
let dark = localStorage.getItem('fssai-theme') === 'dark';
function applyTheme() {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  document.getElementById('themeBtn').textContent = dark ? '☀️' : '🌙';
  localStorage.setItem('fssai-theme', dark ? 'dark' : 'light');
}
document.getElementById('themeBtn').addEventListener('click', () => { dark = !dark; applyTheme(); });
applyTheme();

/* =====================================================================
   HAMBURGER
===================================================================== */
document.getElementById('hamBtn').addEventListener('click', () => {
  document.getElementById('mobMenu').classList.toggle('open');
});
function closeMob() { document.getElementById('mobMenu').classList.remove('open'); }

/* =====================================================================
   TOAST
===================================================================== */
function showToast(msg, dur=3200) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), dur);
}

/* =====================================================================
   HELPERS
===================================================================== */
function fmt(n) { return n.toLocaleString('en-IN'); }
function pct(a,b) { return Math.round((a/b)*100); }
function genId() { return 'FS-2026-' + (10000 + Math.floor(Math.random()*90000)); }
function sevBadge(s) { const m={High:'b-red',Medium:'b-yellow',Low:'b-green'}; return `<span class="badge ${m[s]||'b-gray'}">${s}</span>`; }
function statusBadge(s) { const m={'Resolved':'b-green','Under Investigation':'b-yellow','Pending':'b-red','Assigned':'b-blue'}; return `<span class="badge ${m[s]||'b-gray'}">${s}</span>`; }

/* =====================================================================
   COUNT UP ANIMATION
===================================================================== */
function countUp(el, target, duration=1800) {
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(Math.floor(eased * target));
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
function initCountUps() {
  document.querySelectorAll('[data-countup]').forEach(el => {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { countUp(el, +el.dataset.countup); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(el);
  });
}

/* =====================================================================
   HOME PAGE
===================================================================== */
function renderHome() {
  document.getElementById('main').innerHTML = `
<!-- HERO -->
<section class="hero">
  <div class="container">
    <div class="hero-content">
      <div class="hero-pill fade-up">🇮🇳 Powered by FSSAI Initiative</div>
      <h1 class="hero-title fade-up d1">Making India's Food <span>Safe & Healthy</span></h1>
      <p class="hero-desc fade-up d2">Report food safety violations, track complaint status, and access food safety guidelines — all in one place. Together we ensure every Indian eats safe.</p>
      <div class="hero-btns fade-up d3">
        <button class="btn btn-white btn-lg" onclick="navigate('report')">📋 Report a Complaint</button>
        <button class="btn btn-ghost btn-lg" onclick="navigate('track')">🔍 Track Complaint</button>
      </div>
      <div class="hero-meta fade-up d4">
        <div class="hero-meta-item"><div class="val">1800-112-100</div><div class="lbl">Helpline</div></div>
        <div class="hero-meta-item"><div class="val">24 hrs</div><div class="lbl">Response Time</div></div>
        <div class="hero-meta-item"><div class="val">35 States</div><div class="lbl">Coverage</div></div>
      </div>
    </div>
  </div>
</section>

<!-- STATS -->
<section class="section-sm" style="background:var(--bg)">
  <div class="container">
    <div class="g4">
      <div class="card stat-card"><div class="icon">📋</div><div class="num text-green" data-countup="${DATA.stats.filed}">0</div><div class="lbl">Complaints Filed</div></div>
      <div class="card stat-card"><div class="icon">✅</div><div class="num" style="color:#16a34a" data-countup="${DATA.stats.resolved}">0</div><div class="lbl">Complaints Resolved</div></div>
      <div class="card stat-card"><div class="icon">🔎</div><div class="num" style="color:#f59e0b" data-countup="${DATA.stats.active}">0</div><div class="lbl">Active Inspections</div></div>
      <div class="card stat-card"><div class="icon">📈</div><div class="num" style="color:#2563eb" data-countup="${DATA.stats.rate}">0</div><div class="lbl">Resolution Rate %</div></div>
    </div>
  </div>
</section>

<!-- HOW IT WORKS -->
<section class="section" style="background:var(--surface);border-top:1px solid var(--border)">
  <div class="container">
    <div class="section-head">
      <div class="label">Process</div>
      <h2 class="title">How it works</h2>
      <p class="subtitle">Your complaint is handled with full transparency in 4 structured steps.</p>
    </div>
    <div class="steps">
      <div class="step"><div class="step-icon">📝</div><div class="step-num">STEP 01</div><h3>File a Complaint</h3><p>Describe the food safety issue with details and supporting images.</p></div>
      <div class="step"><div class="step-icon">🔎</div><div class="step-num">STEP 02</div><h3>Inspector Assigned</h3><p>A trained FSSAI inspector is assigned within 24 hours of filing.</p></div>
      <div class="step"><div class="step-icon">🧪</div><div class="step-num">STEP 03</div><h3>Investigation</h3><p>Samples collected and tested at FSSAI-certified laboratories.</p></div>
      <div class="step"><div class="step-icon">✅</div><div class="step-num">STEP 04</div><h3>Resolution</h3><p>Action taken and results communicated to the complainant.</p></div>
    </div>
  </div>
</section>

<!-- TIPS PREVIEW -->
<section class="section" style="background:var(--bg)">
  <div class="container">
    <div class="section-head">
      <div class="label">Safety Tips</div>
      <h2 class="title">Essential food safety guidelines</h2>
      <p class="subtitle">Quick tips every Indian household should know to stay safe.</p>
    </div>
    <div class="g3" style="margin-bottom:2rem">
      ${DATA.tips.slice(0,3).map(t=>`
      <div class="card tip-card">
        <div class="tip-icon">${t.icon}</div>
        ${sevBadge(t.sev)}
        <div class="tip-cat" style="margin-top:.45rem">${t.cat}</div>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
      </div>`).join('')}
    </div>
    <div style="text-align:center">
      <button class="btn btn-outline" onclick="navigate('tips')">View All Safety Tips →</button>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="cta-banner">
  <div class="container">
    <h2>Spotted a food safety violation?</h2>
    <p>Don't stay silent — your complaint can protect thousands of families.</p>
    <button class="btn btn-white btn-lg" onclick="navigate('report')">Report Now — It's Free & Anonymous</button>
  </div>
</section>`;

  initCountUps();
}

/* =====================================================================
   REPORT PAGE
===================================================================== */
let reportState = { submitting: false, imageFile: null };

function renderReport() {
  document.getElementById('main').innerHTML = `
<div class="page-hero"><div class="container"><h1>📋 Report a Food Safety Complaint</h1><p>All fields marked * are required. Your information is kept confidential.</p></div></div>
<div class="container section-sm" style="max-width:720px">
  <form id="reportForm" novalidate>
    <div class="card" style="margin-bottom:1.25rem">
      <h3 style="font-weight:600;margin-bottom:1.1rem;font-size:.95rem;color:var(--green)">👤 Personal Details</h3>
      <div class="g2">
        <div class="form-group">
          <label class="form-label">Full Name <span class="req">*</span></label>
          <input class="form-input" id="f-name" placeholder="Rahul Verma"/>
          <div class="form-error hidden" id="e-name">Full name is required.</div>
        </div>
        <div class="form-group">
          <label class="form-label">Email Address <span class="req">*</span></label>
          <input class="form-input" id="f-email" type="email" placeholder="rahul@example.com"/>
          <div class="form-error hidden" id="e-email">Enter a valid email address.</div>
        </div>
        <div class="form-group">
          <label class="form-label">Mobile Number <span class="req">*</span></label>
          <input class="form-input" id="f-mobile" placeholder="9876543210" maxlength="10"/>
          <div class="form-error hidden" id="e-mobile">Enter a valid 10-digit mobile number.</div>
        </div>
        <div class="form-group">
          <label class="form-label">State <span class="req">*</span></label>
          <select class="form-select" id="f-state">
            <option value="">— Select State —</option>
            ${DATA.states.map(s=>`<option value="${s}">${s}</option>`).join('')}
          </select>
          <div class="form-error hidden" id="e-state">Please select your state.</div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:1.25rem">
      <h3 style="font-weight:600;margin-bottom:1.1rem;font-size:.95rem;color:var(--green)">🍽️ Complaint Details</h3>
      <div class="form-group">
        <label class="form-label">Complaint Category <span class="req">*</span></label>
        <select class="form-select" id="f-cat">
          <option value="">— Select Category —</option>
          ${DATA.categories.map(c=>`<option value="${c}">${c}</option>`).join('')}
        </select>
        <div class="form-error hidden" id="e-cat">Please select a category.</div>
      </div>
      <div class="form-group">
        <label class="form-label">Product / Restaurant Name <span class="req">*</span></label>
        <input class="form-input" id="f-product" placeholder="e.g. Brand X Milk / Sharma Dhaba"/>
        <div class="form-error hidden" id="e-product">Product or restaurant name is required.</div>
      </div>
      <div class="form-group">
        <label class="form-label">Description <span class="req">*</span></label>
        <textarea class="form-textarea" id="f-desc" placeholder="Describe the food safety issue in detail — what you found, where, and when..."></textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:.25rem">
          <div class="form-error hidden" id="e-desc">Please describe in at least 30 characters.</div>
          <span class="form-hint" id="char-count" style="margin-left:auto">0 chars (min 30)</span>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:1.5rem">
      <h3 style="font-weight:600;margin-bottom:.6rem;font-size:.95rem;color:var(--green)">📷 Upload Evidence <span style="font-weight:400;color:var(--muted);font-size:.82rem">(Optional)</span></h3>
      <p class="form-hint" style="margin-bottom:.85rem">Upload a photo of the product, label, or location. JPG, PNG, WEBP — max 5MB</p>
      <label class="upload-zone" id="uploadZone">
        <input type="file" id="imgInput" accept="image/*" style="display:none"/>
        <div id="uzContent">
          <div class="uz-icon">📁</div>
          <div class="uz-main">Click to upload image</div>
          <div class="uz-sub">or drag and drop</div>
        </div>
        <img id="img-preview"/>
      </label>
      <button type="button" class="hidden" id="removeImg" onclick="removeImage()" style="margin-top:.4rem;font-size:.78rem;color:var(--red);background:none;border:none;cursor:pointer;font-family:inherit">✕ Remove image</button>
    </div>

    <button type="submit" class="btn btn-primary btn-lg" id="submitBtn" style="width:100%;justify-content:center">
      📤 Submit Complaint
    </button>
    <p style="text-align:center;font-size:.75rem;color:var(--muted);margin-top:.65rem">🔒 Protected under FSSAI privacy guidelines. Your data is confidential.</p>
  </form>
  <div class="card hidden" id="successCard">
    <div class="success-screen">
      <div class="s-icon">✅</div>
      <h2>Successfully Filed!</h2>
      <p>Your food safety complaint has been registered. An inspector will be assigned within 24 hours.</p>
      <div class="complaint-id-box">
        <div class="cid-lbl">Your Complaint ID</div>
        <div class="cid" id="successId"></div>
        <div class="cid-note">Save this ID to track your complaint</div>
      </div>
      <div style="display:flex;gap:.75rem;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="resetReport()">File Another</button>
        <button class="btn btn-outline" onclick="navigate('track')">Track This Complaint</button>
      </div>
    </div>
  </div>
</div>`;

  // Char counter
  document.getElementById('f-desc').addEventListener('input', function() {
    document.getElementById('char-count').textContent = this.value.length + ' chars (min 30)';
  });

  // Image upload
  document.getElementById('imgInput').addEventListener('change', handleImageSelect);
  const zone = document.getElementById('uploadZone');
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.style.borderColor='var(--green)'; });
  zone.addEventListener('dragleave', () => zone.style.borderColor='');
  zone.addEventListener('drop', e => {
    e.preventDefault(); zone.style.borderColor='';
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith('image/')) processImage(f);
  });

  // Submit
  document.getElementById('reportForm').addEventListener('submit', handleReportSubmit);
}

function handleImageSelect(e) {
  const f = e.target.files[0];
  if (f) processImage(f);
}
function processImage(file) {
  reportState.imageFile = file;
  const r = new FileReader();
  r.onload = () => {
    const prev = document.getElementById('img-preview');
    prev.src = r.result; prev.style.display = 'block';
    document.getElementById('uzContent').style.display = 'none';
    document.getElementById('removeImg').classList.remove('hidden');
  };
  r.readAsDataURL(file);
}
function removeImage() {
  reportState.imageFile = null;
  document.getElementById('img-preview').style.display = 'none';
  document.getElementById('img-preview').src = '';
  document.getElementById('uzContent').style.display = '';
  document.getElementById('removeImg').classList.add('hidden');
  document.getElementById('imgInput').value = '';
}

function validate() {
  let ok = true;
  const checks = [
    ['f-name','e-name', v => v.trim().length > 0],
    ['f-email','e-email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)],
    ['f-mobile','e-mobile', v => /^[6-9]\d{9}$/.test(v)],
    ['f-state','e-state', v => v !== ''],
    ['f-cat','e-cat', v => v !== ''],
    ['f-product','e-product', v => v.trim().length > 0],
    ['f-desc','e-desc', v => v.trim().length >= 30],
  ];
  checks.forEach(([fid,eid,fn]) => {
    const val = document.getElementById(fid).value;
    const err = document.getElementById(eid);
    if (!fn(val)) { err.classList.remove('hidden'); ok = false; }
    else err.classList.add('hidden');
  });
  return ok;
}

function handleReportSubmit(e) {
  e.preventDefault();
  if (!validate()) return;
  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Submitting...';
  setTimeout(() => {
    const id = genId();
    document.getElementById('reportForm').classList.add('hidden');
    const sc = document.getElementById('successCard');
    sc.classList.remove('hidden');
    document.getElementById('successId').textContent = id;
    showToast('✅ Complaint ' + id + ' filed successfully!');
  }, 1800);
}

function resetReport() {
  document.getElementById('reportForm').classList.remove('hidden');
  document.getElementById('successCard').classList.add('hidden');
  document.getElementById('reportForm').reset();
  document.getElementById('submitBtn').disabled = false;
  document.getElementById('submitBtn').innerHTML = '📤 Submit Complaint';
  removeImage();
  document.getElementById('char-count').textContent = '0 chars (min 30)';
  document.querySelectorAll('.form-error').forEach(e => e.classList.add('hidden'));
}

/* =====================================================================
   TRACK PAGE
===================================================================== */
function renderTrack() {
  document.getElementById('main').innerHTML = `
<div class="page-hero"><div class="container"><h1>🔍 Track Your Complaint</h1><p>Enter your complaint ID to see real-time status and updates.</p></div></div>
<div class="container section-sm" style="max-width:680px">
  <div class="card" style="margin-bottom:1.5rem">
    <h3 style="font-weight:600;margin-bottom:.45rem">Enter Complaint ID</h3>
    <p style="font-size:.83rem;color:var(--muted);margin-bottom:.85rem">
      Try sample IDs: 
      <button onclick="setTrackId('FS-2026-04821')" style="background:none;border:none;color:var(--green);font-weight:600;cursor:pointer;font-size:.83rem;font-family:inherit">FS-2026-04821</button> or
      <button onclick="setTrackId('FS-2026-03917')" style="background:none;border:none;color:var(--green);font-weight:600;cursor:pointer;font-size:.83rem;font-family:inherit">FS-2026-03917</button>
    </p>
    <div style="display:flex;gap:.75rem">
      <input class="form-input font-mono" id="trackInput" placeholder="e.g. FS-2026-04821" style="font-size:.95rem;letter-spacing:.04em;flex:1"/>
      <button class="btn btn-primary" id="trackBtn" onclick="doTrack()">Search</button>
    </div>
  </div>
  <div id="trackResult"></div>
</div>`;
}

function setTrackId(id) {
  document.getElementById('trackInput').value = id;
  document.getElementById('trackInput').focus();
}

function doTrack() {
  const val = document.getElementById('trackInput').value.trim();
  if (!val) return;
  const btn = document.getElementById('trackBtn');
  btn.disabled = true; btn.textContent = '...';
  document.getElementById('trackResult').innerHTML = `<div style="text-align:center;padding:2rem"><div class="spinner" style="border-top-color:var(--green);border-color:var(--border);margin:0 auto"></div><p style="color:var(--muted);font-size:.875rem;margin-top:.75rem">Fetching complaint details...</p></div>`;

  setTimeout(() => {
    btn.disabled = false; btn.textContent = 'Search';
    const found = DATA.complaints.find(c => c.id.toLowerCase() === val.toLowerCase());
    if (!found) {
      document.getElementById('trackResult').innerHTML = `
      <div class="card" style="text-align:center;padding:2.5rem">
        <div style="font-size:3rem;margin-bottom:.75rem">🔎</div>
        <h3 style="font-weight:600;margin-bottom:.4rem">No Complaint Found</h3>
        <p style="color:var(--muted);font-size:.875rem">We couldn't find a complaint with ID <strong>${val}</strong>. Please check and try again.</p>
      </div>`;
      return;
    }
    document.getElementById('trackResult').innerHTML = `
    <div class="card fade-up" style="padding:1.75rem">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:1.25rem;flex-wrap:wrap;gap:.5rem">
        <div>
          <p style="font-size:.73rem;color:var(--muted);margin-bottom:.18rem">Complaint ID</p>
          <p class="font-mono" style="font-weight:800;font-size:1.1rem;color:var(--green);letter-spacing:.05em">${found.id}</p>
        </div>
        ${statusBadge(found.status)}
      </div>
      <div class="g2" style="margin-bottom:1.25rem;gap:.65rem">
        ${[['Complainant',found.name],['Date Filed',found.date],['State',found.state],['Category',found.category],['Product / Outlet',found.product],['Assigned Inspector',found.officer]].map(([l,v])=>`
        <div style="background:var(--bg);border-radius:var(--r-sm);padding:.7rem .9rem">
          <p style="font-size:.68rem;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:.18rem">${l}</p>
          <p style="font-weight:500;font-size:.875rem">${v}</p>
        </div>`).join('')}
      </div>
      <div style="background:var(--bg);border-radius:var(--r-sm);padding:.7rem .9rem;margin-bottom:1.35rem">
        <p style="font-size:.68rem;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:.3rem">Description</p>
        <p style="font-size:.875rem;line-height:1.65">${found.description}</p>
      </div>
      <h4 style="font-weight:600;margin-bottom:1rem;font-size:.9rem">📍 Progress Timeline</h4>
      <div class="timeline">
        ${found.timeline.map(t=>`
        <div class="tl-item">
          <div class="tl-dot ${t.done?'done':''}"></div>
          <div>
            <div class="tl-event" style="color:${t.done?'var(--text)':'var(--muted)'}">${t.event}</div>
            ${t.date?`<div class="tl-date">${t.date}</div>`:''}
          </div>
        </div>`).join('')}
      </div>
    </div>`;
  }, 1300);
}

/* =====================================================================
   TIPS PAGE
===================================================================== */
let tipsFilter = { search: '', cat: 'All', sev: 'All' };

function renderTips() {
  document.getElementById('main').innerHTML = `
<div class="page-hero"><div class="container"><h1>💡 Food Safety Tips</h1><p>Expert-backed guidelines to keep your food safe at home and while eating out.</p></div></div>
<div class="container" style="padding:2.5rem 1.5rem">
  <div class="card" style="margin-bottom:1.75rem">
    <div class="filter-row">
      <div style="flex:2;min-width:200px">
        <label class="form-label">🔍 Search tips</label>
        <input class="form-input" id="tipSearch" placeholder="e.g. wash hands, expiry..." value="${tipsFilter.search}" oninput="filterTips()"/>
      </div>
      <div>
        <label class="form-label">Category</label>
        <select class="form-select" id="tipCat" onchange="filterTips()">
          ${['All','Storage','Hygiene','Cooking','Labeling'].map(c=>`<option ${tipsFilter.cat===c?'selected':''}>${c}</option>`).join('')}
        </select>
      </div>
      <div>
        <label class="form-label">Priority</label>
        <select class="form-select" id="tipSev" onchange="filterTips()">
          ${['All','High','Medium','Low'].map(s=>`<option ${tipsFilter.sev===s?'selected':''}>${s}</option>`).join('')}
        </select>
      </div>
      <div style="display:flex;align-items:flex-end">
        <button class="btn btn-outline btn-sm" onclick="clearTipFilters()">Clear</button>
      </div>
    </div>
  </div>
  <p class="results-count" id="tipCount"></p>
  <div class="g3" id="tipsGrid"></div>
  <div class="card-flat" style="margin-top:2.5rem;background:linear-gradient(135deg,#dcfce7,#d1fae5);border-color:#bbf7d0;display:flex;align-items:center;gap:1rem;flex-wrap:wrap">
    <span style="font-size:2rem">🏛️</span>
    <div style="flex:1">
      <p style="font-weight:600;color:#166534;margin-bottom:.2rem">Official FSSAI Guidelines</p>
      <p style="font-size:.83rem;color:#15803d">These tips align with FSSAI's official food safety standards. For comprehensive guidelines, visit fssai.gov.in.</p>
    </div>
    <a href="https://fssai.gov.in" target="_blank" class="btn btn-sm" style="background:#16a34a;color:#fff;white-space:nowrap">Visit FSSAI ↗</a>
  </div>
</div>`;
  filterTips();
}

function filterTips() {
  tipsFilter.search = document.getElementById('tipSearch')?.value || '';
  tipsFilter.cat = document.getElementById('tipCat')?.value || 'All';
  tipsFilter.sev = document.getElementById('tipSev')?.value || 'All';
  const filtered = DATA.tips.filter(t => {
    const s = tipsFilter.search.toLowerCase();
    return (!s || t.title.toLowerCase().includes(s) || t.desc.toLowerCase().includes(s))
      && (tipsFilter.cat === 'All' || t.cat === tipsFilter.cat)
      && (tipsFilter.sev === 'All' || t.sev === tipsFilter.sev);
  });
  document.getElementById('tipCount').innerHTML = `Showing <strong>${filtered.length}</strong> of ${DATA.tips.length} tips`;
  const grid = document.getElementById('tipsGrid');
  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3.5rem 0;color:var(--muted)"><div style="font-size:2.8rem;margin-bottom:.65rem">🔎</div><p style="font-weight:500">No tips matched your search.</p><p style="font-size:.83rem;margin-top:.3rem">Try different keywords or clear the filters.</p></div>`;
    return;
  }
  grid.innerHTML = filtered.map(t=>`
  <div class="card tip-card">
    <div class="tip-icon">${t.icon}</div>
    ${sevBadge(t.sev)}
    <div class="tip-cat" style="margin-top:.4rem">${t.cat}</div>
    <h3>${t.title}</h3>
    <p>${t.desc}</p>
  </div>`).join('');
}

function clearTipFilters() {
  tipsFilter = { search:'', cat:'All', sev:'All' };
  document.getElementById('tipSearch').value='';
  document.getElementById('tipCat').value='All';
  document.getElementById('tipSev').value='All';
  filterTips();
}

/* =====================================================================
   DASHBOARD PAGE
===================================================================== */
function renderDashboard() {
  document.getElementById('main').innerHTML = `
<div class="page-hero"><div class="container"><h1>📊 Analytics Dashboard</h1><p>Real-time overview of food safety complaints and resolutions across India.</p></div></div>
<div class="container" style="padding:2.5rem 1.5rem">
  <div class="tabs">
    <button class="tab-btn active" onclick="switchTab('overview',this)">Overview</button>
    <button class="tab-btn" onclick="switchTab('trends',this)">Monthly Trends</button>
    <button class="tab-btn" onclick="switchTab('categories',this)">Categories</button>
    <button class="tab-btn" onclick="switchTab('states',this)">States</button>
  </div>

  <!-- OVERVIEW -->
  <div class="tab-panel active" id="tab-overview">
    <div class="kpi-row">
      <div class="kpi"><div class="kpi-icon">📋</div><div class="kpi-val text-green" data-countup="${DATA.stats.filed}">0</div><div class="kpi-lbl">Total Complaints</div></div>
      <div class="kpi"><div class="kpi-icon">✅</div><div class="kpi-val" style="color:#16a34a" data-countup="${DATA.stats.resolved}">0</div><div class="kpi-lbl">Resolved</div></div>
      <div class="kpi"><div class="kpi-icon">🔎</div><div class="kpi-val" style="color:#f59e0b" data-countup="${DATA.stats.active}">0</div><div class="kpi-lbl">Active Inspections</div></div>
      <div class="kpi"><div class="kpi-icon">📈</div><div class="kpi-val" style="color:#2563eb" data-countup="${DATA.stats.rate}">0</div><div class="kpi-lbl">Resolution Rate %</div></div>
    </div>
    <div class="card-flat" style="margin-bottom:1.25rem">
      <div style="display:flex;justify-content:space-between;margin-bottom:.45rem">
        <span style="font-weight:600;font-size:.9rem">Overall Resolution Progress</span>
        <span style="font-weight:700;color:var(--green)">${DATA.stats.rate}%</span>
      </div>
      <div class="prog-bar"><div class="prog-fill" style="width:0%;background:linear-gradient(90deg,var(--green),var(--green-lt))" id="overviewProg"></div></div>
      <div style="display:flex;justify-content:space-between;margin-top:.35rem;font-size:.73rem;color:var(--muted)">
        <span>0</span><span>${fmt(DATA.stats.filed)} total</span>
      </div>
    </div>
    <div class="card-flat">
      <h3 style="font-weight:600;font-size:.9rem;margin-bottom:1.1rem">Complaints vs Resolutions — First 6 Months 2026</h3>
      <div class="chart-wrap"><canvas id="overviewChart"></canvas></div>
    </div>
  </div>

  <!-- TRENDS -->
  <div class="tab-panel" id="tab-trends">
    <div class="card-flat">
      <h3 style="font-weight:600;font-size:.9rem;margin-bottom:1.1rem">Monthly Complaint Trends — 2026</h3>
      <div class="chart-wrap" style="height:320px"><canvas id="trendsChart"></canvas></div>
    </div>
  </div>

  <!-- CATEGORIES -->
  <div class="tab-panel" id="tab-categories">
    <div class="g2">
      <div class="card-flat">
        <h3 style="font-weight:600;font-size:.9rem;margin-bottom:1.1rem">Complaints by Category</h3>
        <div class="chart-wrap"><canvas id="catChart"></canvas></div>
      </div>
      <div class="card-flat">
        <h3 style="font-weight:600;font-size:.9rem;margin-bottom:1.1rem">Category Breakdown</h3>
        ${DATA.dashboard.catChart.map(c=>{
          const p = pct(c.val, DATA.stats.filed);
          return `<div class="state-bar">
            <div class="state-bar-header"><span>${c.label}</span><span>${fmt(c.val)} (${p}%)</span></div>
            <div class="prog-bar"><div class="prog-fill" style="width:${p}%;background:${c.col}"></div></div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>

  <!-- STATES -->
  <div class="tab-panel" id="tab-states">
    <div class="card-flat" style="margin-bottom:1.25rem">
      <h3 style="font-weight:600;font-size:.9rem;margin-bottom:1.1rem">Top States by Complaints Filed</h3>
      <div class="chart-wrap" style="height:300px"><canvas id="statesChart"></canvas></div>
    </div>
    <div class="card-flat">
      <table class="data-table">
        <thead><tr><th>Rank</th><th>State</th><th>Complaints</th><th>Share</th></tr></thead>
        <tbody>
          ${DATA.dashboard.states.map((r,i)=>`
          <tr>
            <td style="color:var(--muted)">#${i+1}</td>
            <td style="font-weight:500">${r.s}</td>
            <td>${fmt(r.c)}</td>
            <td style="color:var(--green);font-weight:600">${((r.c/DATA.stats.filed)*100).toFixed(1)}%</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>
</div>`;

  initCountUps();
  setTimeout(() => {
    document.getElementById('overviewProg').style.width = DATA.stats.rate + '%';
  }, 200);
  initOverviewChart();
}

function switchTab(name, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + name).classList.add('active');

  // init chart when tab becomes visible
  requestAnimationFrame(() => {
    if (name === 'trends' && !charts.trends) initTrendsChart();
    if (name === 'categories' && !charts.cat) initCatChart();
    if (name === 'states' && !charts.states) initStatesChart();
  });
}

function chartDefaults() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return { gridColor: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)', tickColor: isDark ? '#8b91a7' : '#6b7280' };
}

function initOverviewChart() {
  const d = DATA.dashboard.monthly.slice(0,6);
  const { gridColor, tickColor } = chartDefaults();
  const ctx = document.getElementById('overviewChart');
  if (!ctx) return;
  charts.overview = new Chart(ctx, {
    type: 'bar',
    data: { labels: d.map(x=>x.m), datasets:[
      { label:'Filed', data: d.map(x=>x.f), backgroundColor:'#1a6b3c', borderRadius:4 },
      { label:'Resolved', data: d.map(x=>x.r), backgroundColor:'#f4a020', borderRadius:4 }
    ]},
    options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{labels:{font:{size:11},color:tickColor}}},
      scales:{ x:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:11}}}, y:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:11}}} }}
  });
}

function initTrendsChart() {
  const d = DATA.dashboard.monthly;
  const { gridColor, tickColor } = chartDefaults();
  const ctx = document.getElementById('trendsChart');
  if (!ctx) return;
  charts.trends = new Chart(ctx, {
    type: 'line',
    data: { labels: d.map(x=>x.m), datasets:[
      { label:'Filed', data: d.map(x=>x.f), borderColor:'#1a6b3c', backgroundColor:'rgba(26,107,60,.08)', fill:true, tension:.35, pointRadius:3, pointHoverRadius:5 },
      { label:'Resolved', data: d.map(x=>x.r), borderColor:'#f4a020', backgroundColor:'rgba(244,160,32,.06)', fill:true, tension:.35, pointRadius:3, pointHoverRadius:5 }
    ]},
    options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{labels:{font:{size:11},color:tickColor}}},
      scales:{ x:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:11}}}, y:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:11}}} }}
  });
}

function initCatChart() {
  const d = DATA.dashboard.catChart;
  const ctx = document.getElementById('catChart');
  if (!ctx) return;
  charts.cat = new Chart(ctx, {
    type: 'doughnut',
    data: { labels: d.map(x=>x.label), datasets:[{ data: d.map(x=>x.val), backgroundColor: d.map(x=>x.col), borderWidth:2, borderColor:'var(--surface)' }] },
    options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom', labels:{font:{size:10},padding:12,color:chartDefaults().tickColor} } } }
  });
}

function initStatesChart() {
  const d = DATA.dashboard.states;
  const { gridColor, tickColor } = chartDefaults();
  const ctx = document.getElementById('statesChart');
  if (!ctx) return;
  charts.states = new Chart(ctx, {
    type: 'bar',
    data: { labels: d.map(x=>x.s), datasets:[{ label:'Complaints', data: d.map(x=>x.c), backgroundColor:'#1a6b3c', borderRadius:4 }] },
    options: { indexAxis:'y', responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{ x:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:11}}}, y:{grid:{color:gridColor},ticks:{color:tickColor,font:{size:11}}} }}
  });
}

/* =====================================================================
   BOOT
===================================================================== */
navigate('home');