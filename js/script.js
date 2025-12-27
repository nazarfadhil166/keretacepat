// commons
function $(s){ return document.querySelector(s); }
function $all(s){ return document.querySelectorAll(s); }

/* ---------- Hero booking search: submit -> redirect to booking.html with params (demo) ---------- */
const searchForm = document.getElementById('searchForm');
if (searchForm){
  searchForm.addEventListener('submit', function(e){
    e.preventDefault();
    const from = document.getElementById('from').value.trim();
    const to = document.getElementById('to').value.trim();
    const outDate = document.getElementById('outDate').value;
    // simple param forwarding
    const params = new URLSearchParams({ from, to, date: outDate });
    window.location.href = `booking.html?${params.toString()}`;
  });
}

/* ---------- Booking page: render date strip & dummy results ---------- */
function generateDateStrip(targetId = 'dateStrip'){
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = '';
  const today = new Date();
  for(let i=0;i<12;i++){
    const d = new Date(today);
    d.setDate(today.getDate()+i);
    const iso = d.toISOString().slice(0,10);
    const label = d.toLocaleDateString('id-ID',{day:'2-digit', month:'2-digit', year:'numeric'});
    const node = document.createElement('div');
    node.className = 'date-item' + (i===0?' active':'');
    node.dataset.date = iso;
    node.textContent = label;
    node.addEventListener('click', ()=>{
      document.querySelectorAll('.date-item').forEach(x=>x.classList.remove('active'));
      node.classList.add('active');
      renderResults(iso);
    });
    el.appendChild(node);
  }
}
function renderResults(dateISO){
  const target = document.getElementById('resultsList');
  if(!target) return;
  // dummy data (you can replace with API later)
  const sample = [
    { code:'G1043', depart:'06:25', arrive:'07:19', dur:'54m', first:600000, business:450000, premium:250000},
    { code:'G1045', depart:'07:00', arrive:'07:47', dur:'47m', first:600000, business:450000, premium:275000},
    { code:'G1047', depart:'08:25', arrive:'09:19', dur:'54m', first:600000, business:450000, premium:250000},
    { code:'G1049', depart:'09:00', arrive:'09:47', dur:'47m', first:600000, business:450000, premium:275000},
  ];
  target.innerHTML = '';
  sample.forEach(train=>{
    const card = document.createElement('div');
    card.className = 'train-card';
    card.innerHTML = `
      <div class="train-info">
        <h3>${train.code} <span style="font-weight:600;color:#777;font-size:13px">Stopover Station</span></h3>
        <div class="train-meta">
          <div><strong style="color:var(--red)">${train.depart}</strong> &nbsp;→&nbsp; <strong>${train.arrive}</strong></div>
          <div>Durasi: ${train.dur}</div>
          <div>Harga: First Rp.${train.first.toLocaleString()}</div>
        </div>
      </div>
      <div style="margin-left:20px;">
        <button class="res-btn" onclick="alert('Reservasi (simulasi) untuk ${train.code}')">Reservation</button>
      </div>
    `;
    target.appendChild(card);
  });
}

/* If on booking page, init */
if (window.location.pathname.endsWith('booking.html') || window.location.pathname.endsWith('/booking')){
  // fill date strip and results
  generateDateStrip();
  // set date from query or today
  const q = new URLSearchParams(window.location.search);
  const date = q.get('date') || new Date().toISOString().slice(0,10);
  renderResults(date);
}

/* ---------- Contact form handling (demo) ---------- */
const contactForm = document.getElementById('contactForm');
if (contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah dikirim (simulasi).');
    contactForm.reset();
  });
}

/* ---------- Login/Register (simulasi localStorage) ---------- */
const btnRegister = document.getElementById('btnRegister');
if (btnRegister){
  btnRegister.addEventListener('click', function(e){
    e.preventDefault();
    const name = $('#regName').value.trim();
    const email = $('#regEmail').value.trim();
    const pass = $('#regPassword').value;
    const conf = $('#regConfirm').value;
    if(!name||!email||!pass){ alert('Mohon isi semua kolom'); return; }
    if(pass!==conf){ alert('Password tidak cocok'); return; }
    // store simple user in localStorage (demo only, not secure)
    localStorage.setItem('kcic_user', JSON.stringify({name,email,pass}));
    alert('Registrasi berhasil! Silakan masuk.');
    window.location.href = 'login.html';
  });
}
const btnLogin = document.getElementById('btnLogin');
if (btnLogin){
  btnLogin.addEventListener('click', function(e){
    e.preventDefault();
    const email = $('#loginEmail').value.trim();
    const pass = $('#loginPassword').value;
    const u = JSON.parse(localStorage.getItem('kcic_user')||'null');
    if(!u){ alert('Akun tidak ditemukan, silakan daftar.'); return; }
    if(u.email===email && u.pass===pass){ alert('Login berhasil (simulasi).'); window.location.href = 'index.html'; }
    else alert('Email atau password salah.');
  });
}

/* ---------- small utility: lazy stop video on mobile to save data ---------- */
(function videoAutoPauseOnMobile(){
  const vid = document.getElementById('bgVideo');
  if(!vid) return;
  const isMobile = /Mobi|Android/i.test(navigator.userAgent);
  if(isMobile){
    vid.pause();
    vid.style.display = 'none';
  }
})();

/* ---------- small UI: highlight nav active based on path ---------- */
(function navActive(){
  const links = document.querySelectorAll('.main-nav .nav-link');
  links.forEach(a=>{
    const href = a.getAttribute('href');
    if(window.location.pathname.endsWith(href) || (href==='index.html' && window.location.pathname.endsWith('/'))){
      a.classList.add('active');
    }
  });
})();
