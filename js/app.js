(() => {
  const pages = document.querySelectorAll('.page-view');
  const navLinks = document.querySelectorAll('[data-page]');
  const mobileNav = document.getElementById('mobileNav');
  const navToggle = document.getElementById('navToggle');

  const metaTitles = {
    home: 'Reckora — Platform Live Interaktif Gaming Indonesia',
    produk: 'Produk & Fitur — Reckora',
    solusi: 'Solusi untuk Kreator, Komunitas & Brand — Reckora',
    teknologi: 'Teknologi & Arsitektur — Reckora',
    harga: 'Harga & Paket — Reckora',
    tentang: 'Tentang Reckora — Sejak 2022',
    karier: 'Karier — Reckora',
    blog: 'Blog — Reckora',
    faq: 'Support & FAQ — Reckora',
    kontak: 'Kontak — Reckora',
    privacy: 'Privacy Policy — Reckora',
    terms: 'Terms of Service — Reckora'
  };

  function showPage(id, pushHash = true) {
    if (!metaTitles[id]) id = 'home';
    pages.forEach(p => p.classList.toggle('active', p.id === `page-${id}`));
    navLinks.forEach(el => {
      const active = el.dataset.page === id && el.classList.contains('nav-link');
      el.classList.toggle('active', active);
      if (el.classList.contains('nav-link')) {
        el.setAttribute('aria-current', active ? 'page' : 'false');
      }
    });
    document.title = metaTitles[id];
    if (pushHash) history.replaceState(null, '', `#${id}`);
    if (mobileNav) {
      mobileNav.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navLinks.forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showPage(el.dataset.page);
    });
  });

  navToggle?.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  const initialHash = location.hash.replace('#', '');
  showPage(initialHash || 'home', false);

  // Interactive Live Guild Hero Simulation
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bossHpBar = document.getElementById('bossHpBar');
  const bossHpText = document.getElementById('bossHpText');
  const queueList = document.getElementById('queueList');
  const memberCard = document.getElementById('memberCard');
  const aiLog = document.getElementById('aiGuardLog');
  const toggleSimBtn = document.getElementById('toggleSimBtn');

  const queueSamples = [
    ['@raka_n', 'Pendekar', 'DMG 420'],
    ['@nisa.gg', 'Tabib', 'HEAL +180'],
    ['@dimas_k', 'Pemanah Langit', 'CRIT 610'],
    ['@farah_x', 'Perapal', 'SPELL 530'],
    ['@bima_s', 'Bayangan', 'BURST 490'],
    ['@tara.m', 'Necromancer', 'SUMMON 380']
  ];
  const aiMessages = [
    'AI Guard: "@dimas_k memicu Crit Pemanah Langit! Boss kehilangan 610 HP."',
    'AI Guard: "@nisa.gg memulihkan anggota guild. Antrean berikutnya siap masuk."',
    'AI Guard: "Komentar spam otomatis difilter. Arena tetap aman untuk semua penonton."',
    'AI Guard: "Fase Raid meningkat! Gunakan skill Tier A atau lebih tinggi bersama guild."'
  ];

  let hp = 78;
  let tick = 0;
  let simRunning = !reducedMotion;

  function renderSimTick() {
    tick++;
    hp = hp - (6 + (tick % 5) * 2);
    if (hp <= 8) hp = 100;
    if (bossHpBar) bossHpBar.style.width = `${hp}%`;
    if (bossHpText) bossHpText.textContent = `${hp}% HP`;

    const a = queueSamples[tick % queueSamples.length];
    const b = queueSamples[(tick + 1) % queueSamples.length];
    const c = queueSamples[(tick + 2) % queueSamples.length];
    if (queueList) {
      queueList.innerHTML = [a, b, c]
        .map(item => `<li><span>${item[0]}</span><span style="color:#fbbf24">${item[1]}</span></li>`)
        .join('');
    }
    if (memberCard) {
      memberCard.innerHTML = `<strong>Aktif di Arena</strong><div style="font-weight:700;color:#f8fafc">${a[0]}</div><div style="color:#94a3b8;font-size:0.78rem">Role: ${a[1]}</div><div style="color:#2dd4bf;font-weight:700;margin-top:4px">${a[2]}</div>`;
    }
    if (aiLog) {
      aiLog.innerHTML = `<b>AI Guard Administrator</b><br>${aiMessages[tick % aiMessages.length]}`;
    }
  }

  let simTimer = null;
  if (simRunning) {
    simTimer = setInterval(renderSimTick, 2600);
  }
  toggleSimBtn?.addEventListener('click', () => {
    simRunning = !simRunning;
    if (simRunning) {
      toggleSimBtn.textContent = 'Jeda Simulasi';
      renderSimTick();
      simTimer = setInterval(renderSimTick, 2600);
    } else {
      toggleSimBtn.textContent = 'Jalankan Simulasi';
      clearInterval(simTimer);
    }
  });
  if (toggleSimBtn && reducedMotion) toggleSimBtn.textContent = 'Jalankan Simulasi';

  // Product Filter Tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('#productGrid .card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      productCards.forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'block' : 'none';
      });
    });
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Blog Modal
  const blogData = {
    'blog-1': {
      title: 'Mengapa Komentar Live Gaming Bisa Jadi Mekanik Gameplay Utama',
      date: '14 Desember 2026',
      body: `<p>Pada siaran live gaming konvensional, komentar penonton sering kali hanya lewat tanpa dampak nyata di layar. Ketika jumlah penonton meningkat, kreator kesulitan membaca dan membalas semua pesan.</p>
      <p>Dengan pendekatan Live Guild Adventure dari Reckora, komentar diubah menjadi aksi permainan: bergabung ke guild, memilih role, masuk antrean, lalu menyerang boss raid bersama. Penonton tidak hanya menonton, tetapi memiliki peran aktif di dalam alur siaran.</p>`
    },
    'blog-2': {
      title: 'Merancang Moderasi Otomatis untuk Siaran Interaktif Tanpa Mematikan Keseruan',
      date: '2 Desember 2026',
      body: `<p>Salah satu risiko terbesar interaksi berbasis komentar adalah munculnya spam, tautan berbahaya, dan promosi ilegal yang mengganggu kenyamanan komunitas maupun keamanan akun kreator.</p>
      <p>AI Guard Administrator Reckora dirancang dengan dua prinsip: menyaring spam/tautan secara otomatis sebelum tampil di overlay, sekaligus tetap memberi kendali penuh di tangan kreator untuk mengatur daftar kata, batas antrean, dan mode moderasi ketat.</p>`
    },
    'blog-3': {
      title: 'Menyiapkan Overlay HTML5 Ringan untuk Streamer Spesifikasi Menengah',
      date: '18 November 2026',
      body: `<p>Banyak kreator gaming di Indonesia menjalankan game, OBS, dan browser source sekaligus pada satu perangkat. Overlay yang terlalu berat dapat menurunkan FPS dan memicu frame drop.</p>
      <p>Reckora memisahkan logika pemrosesan komentar dan moderasi di backend ringan, lalu hanya mengirim pembaruan state ke overlay HTML5. Pendekatan ini menjaga beban CPU/GPU lokal tetap rendah dan mendukung opsi cloud GPU bagi kreator yang butuh siaran panjang.</p>`
    }
  };
  const modal = document.getElementById('blogModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDate = document.getElementById('modalDate');
  const modalBody = document.getElementById('modalBody');
  const closeModal = document.getElementById('closeModal');

  document.querySelectorAll('[data-blog]').forEach(btn => {
    btn.addEventListener('click', () => {
      const data = blogData[btn.dataset.blog];
      if (!data) return;
      modalTitle.textContent = data.title;
      modalDate.textContent = data.date;
      modalBody.innerHTML = data.body;
      modal.classList.add('open');
    });
  });
  closeModal?.addEventListener('click', () => modal.classList.remove('open'));
  modal?.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });

  // Contact Form Validation
  const form = document.getElementById('contactForm');
  const statusBox = document.getElementById('formStatus');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const msg = document.getElementById('cMsg').value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    statusBox.className = 'form-status';
    if (!name || name.length < 2) {
      statusBox.textContent = 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).';
      statusBox.classList.add('err');
      return;
    }
    if (!emailOk) {
      statusBox.textContent = 'Format email belum valid. Contoh: nama@domain.com';
      statusBox.classList.add('err');
      return;
    }
    if (!msg || msg.length < 10) {
      statusBox.textContent = 'Mohon tuliskan pesan atau kebutuhan Anda minimal 10 karakter.';
      statusBox.classList.add('err');
      return;
    }
    statusBox.textContent = `Terima kasih, ${name}. Form tervalidasi. Karena situs ini bersifat statis tanpa backend, silakan lanjutkan pengiriman langsung ke hello@reckora.my.id dengan menyertakan ringkasan pesan Anda.`;
    statusBox.classList.add('ok');
    const mailto = `mailto:hello@reckora.my.id?subject=${encodeURIComponent('Pertanyaan dari ' + name)}&body=${encodeURIComponent(msg + '\n\nPengirim: ' + name + ' (' + email + ')')}`;
    const link = document.createElement('a');
    link.href = mailto;
    link.textContent = ' Buka aplikasi email';
    link.style.color = '#fbbf24';
    link.style.fontWeight = '700';
    statusBox.appendChild(link);
  });
})();
