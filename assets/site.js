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
      simTabSales: 'Sales',
      simTabLead: 'Leadership',
      simTabExec: 'Execution',
      simGuideLink: 'Open the practice guide'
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
      simTabSales: 'Penjualan',
      simTabLead: 'Kepemimpinan',
      simTabExec: 'Eksekusi',
      simGuideLink: 'Buka panduan praktik'
    }
  };

  window.EKSELENSI.SIM_DATA = {
    sales: {
      en: {
        label: 'The buyer wants you to match a competitor’s price. What would you say first?',
        text: '“Your competitor is 10% cheaper.”',
        opts: [
          {
            text: '“We can match that if you order today.”',
            good: false,
            head: 'Risk: Margin Erosion',
            body: 'You may close faster, yet you offered a concession before verifying whether their scope, SLA, and warranty actually match.'
          },
          {
            text: '“Our price is higher because our quality is better.”',
            good: false,
            head: 'Risk: Unverified Pitch',
            body: 'Ask how the buyer measures quality. What happens to their operation if delivery or repair is delayed?'
          },
          {
            text: '“What does that offer include, especially if a machine breaks down?”',
            good: true,
            head: 'EKSELENSI Approach: Defend Value Before Price',
            body: 'Comparing response SLA and lost production cost reframes a 10% price gap into verified risk protection.'
          }
        ]
      },
      id: {
        label: 'Pembeli meminta Anda menyamai harga pesaing. Apa yang Anda ucapkan lebih dulu?',
        text: '“Pesaing Anda 10% lebih murah.”',
        opts: [
          {
            text: '“Kami samakan harganya jika Bapak pesan hari ini.”',
            good: false,
            head: 'Risiko: Margin Langsung Tergerus',
            body: 'Transaksi mungkin lebih cepat, namun Anda memberi konsesi sebelum memeriksa apakah lingkup dan SLA kompetitor setara.'
          },
          {
            text: '“Harga kami lebih tinggi karena kualitas kami lebih baik.”',
            good: false,
            head: 'Risiko: Klaim Tanpa Bukti Terukur',
            body: 'Tanyakan cara pembeli mengukur kualitas. Apa dampak operasionalnya jika pengiriman atau perbaikan terlambat?'
          },
          {
            text: '“Penawaran itu mencakup apa saja, terutama jika terjadi gangguan?”',
            good: true,
            head: 'Pendekatan EKSELENSI: Kunci Nilai Sebelum Harga',
            body: 'Membandingkan waktu respons dan biaya operasional yang terhenti mengubah selisih 10% menjadi proteksi risiko.'
          }
        ]
      }
    },
    lead: {
      en: {
        label: 'A supervisor escalates a routine client complaint straight to your desk again. What do you say?',
        text: '“Can you handle this client call for me?”',
        opts: [
          {
            text: '“Give me the number — I’ll settle it right now.”',
            good: false,
            head: 'Risk: Permanent Bottleneck',
            body: 'You fix today’s fire, but reinforce the habit that routine escalations always return to your desk.'
          },
          {
            text: '“Just figure it out yourself and update me later.”',
            good: false,
            head: 'Risk: Inconsistent Execution',
            body: 'Delegating without explicit authority limits triggers hesitation or avoidable mistakes with key clients.'
          },
          {
            text: '“Bring two options within your limit — which one do you recommend?”',
            good: true,
            head: 'EKSELENSI Approach: Coach Decision Judgment',
            body: 'Asking for options and confirming boundaries builds supervisor ownership while keeping commercial risk controlled.'
          }
        ]
      },
      id: {
        label: 'Supervisor kembali melempar keluhan rutin klien ke meja Anda. Apa respons pertama Anda?',
        text: '“Bisa bantu tangani telepon klien ini?”',
        opts: [
          {
            text: '“Kirim nomornya — biar saya bereskan sekarang.”',
            good: false,
            head: 'Risiko: Penumpukan Keputusan Permanen',
            body: 'Masalah hari ini selesai, namun Anda memperkuat kebiasaan bahwa eskalasi rutin selalu kembali ke atasan.'
          },
          {
            text: '“Selesaikan sendiri dulu, nanti kabari hasilnya.”',
            good: false,
            head: 'Risiko: Kualitas Tidak Konsisten',
            body: 'Mendelegasikan tanpa batas wewenang jelas memicu keraguan atau kesalahan di hadapan klien penting.'
          },
          {
            text: '“Siapkan dua opsi sesuai batasmu — mana yang kamu rekomendasikan?”',
            good: true,
            head: 'Pendekatan EKSELENSI: Latih Ketajaman Keputusan',
            body: 'Meminta opsi dan menegaskan batas kewenangan menumbuhkan kemandirian supervisor tanpa kehilangan kendali risiko.'
          }
        ]
      }
    },
    exec: {
      en: {
        label: 'Sales closed a priority order, but Operations says specifications arrived incomplete. Your first step?',
        text: '“Specs are missing — we can’t process this.”',
        opts: [
          {
            text: 'Escalate blame in a group email so everyone takes it seriously.',
            good: false,
            head: 'Risk: Defensive Silos',
            body: 'Public blame slows future handovers and pushes units to protect themselves instead of the customer.'
          },
          {
            text: 'Ask both sides to sort it out informally over chat each time.',
            good: false,
            head: 'Risk: Repeated Silent Delays',
            body: 'Ad-hoc chats patch one order yet guarantee the exact same missing details next month.'
          },
          {
            text: '“Let’s lock a 5-item handover checklist and one named owner before sign-off.”',
            good: true,
            head: 'EKSELENSI Approach: Fix the Handover System',
            body: 'One crisp checklist, capacity confirmation, and a single owner remove friction across every future order.'
          }
        ]
      },
      id: {
        label: 'Sales menutup pesanan prioritas, tetapi Operasional mengeluh spesifikasi tidak lengkap. Langkah pertama?',
        text: '“Spesifikasinya kurang — belum bisa diproses.”',
        opts: [
          {
            text: 'Tegur keras di grup email agar semua pihak lebih serius.',
            good: false,
            head: 'Risiko: Silo Semakin Defensif',
            body: 'Menyalahkan di forum terbuka membuat tiap unit saling bertahan alih-alih mempercepat layanan pelanggan.'
          },
          {
            text: 'Minta kedua tim berkoordinasi lewat chat setiap ada pesanan.',
            good: false,
            head: 'Risiko: Keterlambatan Berulang',
            body: 'Koordinasi dadakan menambal satu pesanan, tetapi masalah yang sama akan terulang bulan depan.'
          },
          {
            text: '“Mari kunci checklist 5 poin dan satu penanggung jawab sebelum serah terima.”',
            good: true,
            head: 'Pendekatan EKSELENSI: Perbaiki Sistem Serah Terima',
            body: 'Checklist singkat dan satu pemilik tugas menghilangkan jeda senyap pada seluruh pesanan berikutnya.'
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
