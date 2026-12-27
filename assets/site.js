/* ==========================================================================
   EKSELENSI Shared Navigation, Persistent Bilingual Engine & Motion Shell
   ========================================================================== */
(function () {
  window.EKSELENSI = window.EKSELENSI || {};

  // Determine initial language from ?lang= query or localStorage (default 'en')
  var params = new URLSearchParams(window.location.search);
  var qLang = params.get('lang');
  var savedLang = null;
  try { savedLang = localStorage.getItem('ekselensi_lang'); } catch (e) {}
  var initialLang = (qLang === 'id' || qLang === 'en') ? qLang : ((savedLang === 'id' || savedLang === 'en') ? savedLang : 'en');
  window.EKSELENSI.lang = initialLang;

  var SHARED_I18N = {
    en: {
      navSol: 'Solutions',
      navSvc: 'Services',
      navApp: 'Approach',
      navExp: 'Experience',
      navIns: 'Insights',
      navAbout: 'About',
      navContact: 'Contact Us',
      crumbHome: 'Home',
      rights: 'All rights reserved.',
      demoNote: 'Demo Preview — ekselensi.id',
      simKicker: 'Executive Decision Simulator',
      simTitle: 'Try how EKSELENSI trains real judgment',
      simTabSales: 'Sales & Margin',
      simTabLead: 'Leadership',
      simTabExec: 'Team Execution',
      simGuideLink: 'Open practice guide →'
    },
    id: {
      navSol: 'Solusi',
      navSvc: 'Layanan',
      navApp: 'Pendekatan',
      navExp: 'Pengalaman',
      navIns: 'Wawasan',
      navAbout: 'Tentang kami',
      navContact: 'Hubungi kami',
      crumbHome: 'Beranda',
      rights: 'Hak cipta dilindungi.',
      demoNote: 'Pratinjau Demo — ekselensi.id',
      simKicker: 'Simulasi Keputusan Eksekutif',
      simTitle: 'Coba cara EKSELENSI melatih ketajaman keputusan',
      simTabSales: 'Penjualan & Margin',
      simTabLead: 'Kepemimpinan',
      simTabExec: 'Eksekusi Tim',
      simGuideLink: 'Buka panduan praktik →'
    }
  };

  window.EKSELENSI.SIM_DATA = {
    sales: {
      en: {
        label: 'SCENARIO 01 · SALES & MARGIN NEGOTIATION',
        text: '“Your competitor is 10% cheaper.”',
        opts: [
          {
            text: 'Match the 10% discount immediately to secure the deal',
            good: false,
            head: 'Risk: Margin Erosion',
            body: 'The deal may close faster, yet your team still has not verified whether the competitor’s scope, response SLA, and warranty actually match yours.'
          },
          {
            text: 'Claim our product quality is higher without specifics',
            good: false,
            head: 'Risk: Unverified Pitch',
            body: 'Ask how the buyer actually measures quality. What happens to their operation if delivery or support is delayed?'
          },
          {
            text: 'Compare service scope & quantify cost of downtime first',
            good: true,
            head: 'EKSELENSI Approach: Defend Value Before Price',
            body: 'Compare response times and lost production cost. Bring those verified numbers into the next negotiation table before discussing any concession.'
          }
        ]
      },
      id: {
        label: 'SKENARIO 01 · NEGOSIASI PENJUALAN & MARGIN',
        text: '“Pesaing Anda 10% lebih murah.”',
        opts: [
          {
            text: 'Langsung menyamai diskon 10% agar transaksi cepat selesai',
            good: false,
            head: 'Risiko: Margin Langsung Tergerus',
            body: 'Transaksi mungkin lebih cepat, tetapi penjual belum mengetahui apakah lingkup penawaran, SLA respons, dan garansi kompetitor benar-benar setara.'
          },
          {
            text: 'Menyebut kualitas produk kita lebih baik secara umum',
            good: false,
            head: 'Risiko: Klaim Tanpa Bukti Terukur',
            body: 'Tanyakan bagaimana pelanggan menilai kualitas. Apa akibatnya pada operasional mereka jika perbaikan atau pengiriman terlambat?'
          },
          {
            text: 'Memeriksa cakupan layanan & menghitung biaya gangguan operasional dulu',
            good: true,
            head: 'Pendekatan EKSELENSI: Kunci Nilai Sebelum Harga',
            body: 'Bandingkan waktu respons dan biaya produksi yang hilang. Bawa pertanyaan dan angka terverifikasi ini ke pertemuan negosiasi berikutnya.'
          }
        ]
      }
    },
    lead: {
      en: {
        label: 'SCENARIO 02 · DELEGATION & OWNERSHIP',
        text: 'A supervisor escalates a routine client complaint straight to your desk again.',
        opts: [
          {
            text: 'Take over the call yourself so the client gets an instant fix',
            good: false,
            head: 'Risk: Permanent Bottleneck',
            body: 'You solve today’s fire, but reinforce the habit that escalations bypass ownership and always land back on your calendar.'
          },
          {
            text: 'Tell them to figure it out without structured guidance',
            good: false,
            head: 'Risk: Inconsistent Client Experience',
            body: 'Delegating without clear authority boundaries creates hesitation or avoidable errors with important clients.'
          },
          {
            text: 'Ask for two options, confirm authority limits, and let them execute',
            good: true,
            head: 'EKSELENSI Approach: Coach Decision Judgment',
            body: 'Mapping decision boundaries and asking supervisors to bring recommendations builds real ownership while keeping commercial risk controlled.'
          }
        ]
      },
      id: {
        label: 'SKENARIO 02 · DELEGASI & KEPEMILIKAN',
        text: 'Supervisor kembali melempar keluhan rutin klien langsung ke meja Anda.',
        opts: [
          {
            text: 'Ambil alih teleponnya sendiri agar klien cepat beres',
            good: false,
            head: 'Risiko: Penumpukan Keputusan Permanen',
            body: 'Masalah hari ini selesai, tetapi Anda memperkuat kebiasaan bahwa setiap masalah selalu kembali ke meja atasan.'
          },
          {
            text: 'Suruh mereka menyelesaikan sendiri tanpa panduan batas',
            good: false,
            head: 'Risiko: Kualitas Penanganan Tidak Konsisten',
            body: 'Mendelegasikan tanpa batas wewenang yang jelas memicu keraguan atau kesalahan di hadapan klien penting.'
          },
          {
            text: 'Minta dua opsi solusi, tegaskan batas wewenang, lalu biarkan mereka eksekusi',
            good: true,
            head: 'Pendekatan EKSELENSI: Latih Ketajaman Keputusan',
            body: 'Meminta rekomendasi sambil menegaskan batas kewenangan menumbuhkan keberanian supervisor tanpa kehilangan kendali risiko.'
          }
        ]
      }
    },
    exec: {
      en: {
        label: 'SCENARIO 03 · CROSS-UNIT HANDOVER',
        text: 'Sales closed a priority order, but Operations says specifications arrived incomplete.',
        opts: [
          {
            text: 'Escalate blame in a group email so everyone takes it seriously',
            good: false,
            head: 'Risk: Defensive Silos',
            body: 'Public blame slows future handovers and pushes teams to protect themselves rather than serve the customer.'
          },
          {
            text: 'Let both teams negotiate informally over chat each time',
            good: false,
            head: 'Risk: Repeated Silent Delays',
            body: 'Ad-hoc chats fix one order yet guarantee the exact same missing details on next month’s deals.'
          },
          {
            text: 'Agree on a 5-item handover checklist & single owner before sign-off',
            good: true,
            head: 'EKSELENSI Approach: Fix the Handover System',
            body: 'Defining one crisp handover checklist, capacity confirmation, and a single named owner eliminates silent delays across future orders.'
          }
        ]
      },
      id: {
        label: 'SKENARIO 03 · SERAH TERIMA LINTAS DIVISI',
        text: 'Tim sales menutup pesanan prioritas, tetapi operasional mengeluh spesifikasi tidak lengkap.',
        opts: [
          {
            text: 'Tegur keras di grup email agar semua pihak lebih serius',
            good: false,
            head: 'Risiko: Silo Semakin Defensif',
            body: 'Menyalahkan di forum terbuka membuat tim saling bertahan alih-alih fokus mempercepat layanan ke pelanggan.'
          },
          {
            text: 'Biarkan kedua tim berkoordinasi lewat chat tiap ada pesanan',
            good: false,
            head: 'Risiko: Keterlambatan Berulang',
            body: 'Koordinasi dadakan menyelesaikan satu pesanan, tetapi masalah yang sama akan terulang bulan depan.'
          },
          {
            text: 'Sepakati daftar periksa 5 poin & satu penanggung jawab sebelum serah terima',
            good: true,
            head: 'Pendekatan EKSELENSI: Perbaiki Sistem Serah Terima',
            body: 'Checklist singkat, konfirmasi kapasitas, dan satu pemilik tugas menghilangkan jeda senyap pada seluruh pesanan berikutnya.'
          }
        ]
      }
    }
  };

  window.EKSELENSI.init = function (opts) {
    opts = opts || {};
    var pageI18n = opts.i18n || { en: {}, id: {} };
    var onLangChange = opts.onLangChange || function () {};
    var activeSim = 'sales';

    function applyLang(nextLang) {
      window.EKSELENSI.lang = nextLang;
      document.documentElement.lang = nextLang;
      try { localStorage.setItem('ekselensi_lang', nextLang); } catch (e) {}

      var merged = Object.assign({}, SHARED_I18N[nextLang], pageI18n[nextLang] || {});
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var k = el.getAttribute('data-i18n');
        if (merged[k] !== undefined) el.textContent = merged[k];
      });
      document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
        var k = el.getAttribute('data-i18n-html');
        if (merged[k] !== undefined) el.innerHTML = merged[k];
      });
      document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
        var k = el.getAttribute('data-i18n-ph');
        if (merged[k] !== undefined) el.placeholder = merged[k];
      });

      var btnEn = document.getElementById('btn-en');
      var btnId = document.getElementById('btn-id');
      if (btnEn && btnId) {
        btnEn.classList.toggle('active', nextLang === 'en');
        btnEn.setAttribute('aria-pressed', nextLang === 'en' ? 'true' : 'false');
        btnId.classList.toggle('active', nextLang === 'id');
        btnId.setAttribute('aria-pressed', nextLang === 'id' ? 'true' : 'false');
      }

      if (document.getElementById('sim-modal')) renderSim(activeSim);
      onLangChange(nextLang, merged);
    }

    var btnEn = document.getElementById('btn-en');
    var btnId = document.getElementById('btn-id');
    if (btnEn) btnEn.addEventListener('click', function () { applyLang('en'); });
    if (btnId) btnId.addEventListener('click', function () { applyLang('id'); });

    // Mobile drawer
    var drawer = document.getElementById('mobile-drawer');
    var openBtn = document.getElementById('open-drawer');
    var closeBtn = document.getElementById('close-drawer');
    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
    document.querySelectorAll('.drawer-link').forEach(function (a) {
      a.addEventListener('click', function () { setDrawer(false); });
    });

    // Optional Simulator Modal
    var modal = document.getElementById('sim-modal');
    function renderSim(key) {
      activeSim = key;
      var data = window.EKSELENSI.SIM_DATA[key][window.EKSELENSI.lang];
      var lbl = document.getElementById('sim-sc-label');
      var txt = document.getElementById('sim-sc-text');
      var fb = document.getElementById('sim-feedback');
      var wrap = document.getElementById('sim-options');
      if (!lbl || !txt || !fb || !wrap) return;

      lbl.textContent = data.label;
      txt.textContent = data.text;
      fb.className = 'sim-feedback';
      fb.innerHTML = '';
      wrap.innerHTML = '';

      data.opts.forEach(function (opt) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'sim-opt';
        b.textContent = opt.text;
        b.addEventListener('click', function () {
          wrap.querySelectorAll('.sim-opt').forEach(function (o) { o.classList.remove('selected'); });
          b.classList.add('selected');
          var guideHref = modal.dataset.guideHref || '../insights/';
          var guideTxt = SHARED_I18N[window.EKSELENSI.lang].simGuideLink;
          fb.className = 'sim-feedback show ' + (opt.good ? 'good' : 'warn');
          fb.innerHTML = '<strong>' + opt.head + '</strong>' + opt.body +
            '<div style="margin-top:10px;"><a href="' + guideHref + '" class="editorial-link" style="font-size:0.86rem;">' + guideTxt + '</a></div>';
        });
        wrap.appendChild(b);
      });

      document.querySelectorAll('.sim-topic-btn').forEach(function (b) {
        b.classList.toggle('active', b.dataset.sim === key);
      });
    }

    function openSim(key) {
      if (!modal) return;
      renderSim(key || 'sales');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeSim() {
      if (!modal) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    window.EKSELENSI.openSim = openSim;

    document.querySelectorAll('[data-open-sim]').forEach(function (el) {
      el.addEventListener('click', function () { openSim(el.dataset.openSim || 'sales'); });
    });
    var closeSimBtn = document.getElementById('close-sim');
    if (closeSimBtn) closeSimBtn.addEventListener('click', closeSim);
    if (modal) {
      modal.addEventListener('click', function (e) { if (e.target === modal) closeSim(); });
      document.querySelectorAll('.sim-topic-btn').forEach(function (b) {
        b.addEventListener('click', function () { renderSim(b.dataset.sim); });
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeSim(); setDrawer(false); }
    });

    // Scroll progress bar + sticky header elevation + hero parallax
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var prog = document.getElementById('scroll-progress');
    var header = document.getElementById('site-header');
    var heroImg = document.querySelector('.page-hero-bg img');
    var ticking = false;

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY || window.pageYOffset;
        var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (prog) prog.style.transform = 'scaleX(' + Math.min(1, Math.max(0, y / max)) + ')';
        if (header) header.classList.toggle('scrolled', y > 20);
        if (!reducedMotion && heroImg && y < 650) {
          heroImg.style.transform = 'scale(1.01) translate3d(0,' + (y * 0.14).toFixed(1) + 'px,0)';
        }
        ticking = false;
      });
    }, { passive: true });

    // Scroll-triggered reveals
    if (!reducedMotion && 'IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
      document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });
    } else {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
    }

    // Cursor-follow spotlight on dark cards
    if (!reducedMotion) {
      document.querySelectorAll('.spotlight-dark').forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
      });
    }

    // Apply initial persisted language
    applyLang(window.EKSELENSI.lang);
  };
})();
