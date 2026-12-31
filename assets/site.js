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
      simTabLead: 'Leadership',
      simTabSales: 'Sales',
      simTabExec: 'Team execution',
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
      simTabLead: 'Kepemimpinan',
      simTabSales: 'Penjualan',
      simTabExec: 'Eksekusi tim',
      simGuideLink: 'Buka panduan praktik'
    }
  };

  window.EKSELENSI.SIM_DATA = {
    lead: {
      en: {
        text: '“Every decision comes back to me.”',
        label: 'A supervisor asks you to choose the team schedule for the third time this week. What do you do?',
        opts: [
          {
            text: 'Choose the schedule so work can start.',
            good: false,
            body: 'Fast today, but the decision may return tomorrow. Set limits within which the supervisor can make the call.'
          },
          {
            text: 'Ask for two options and a recommendation, then agree on decision limits.',
            good: true,
            body: 'The supervisor practises judgement. Agree on when to ask for help, for example when overtime costs would exceed a set limit.'
          },
          {
            text: 'Give the supervisor full control from today.',
            good: false,
            body: 'Authority needs boundaries. Clarify the service standards and cost limits that must hold.'
          }
        ]
      },
      id: {
        text: '“Semua keputusan harus lewat saya.”',
        label: 'Seorang supervisor meminta Anda memilih jadwal kerja timnya untuk ketiga kalinya minggu ini. Bagaimana Anda merespons?',
        opts: [
          {
            text: 'Saya pilihkan jadwal supaya pekerjaan segera jalan.',
            good: false,
            body: 'Cepat untuk hari ini, tetapi keputusan serupa bisa kembali besok. Tetapkan batas yang memungkinkan supervisor memutuskan sendiri.'
          },
          {
            text: 'Saya minta dua opsi dan rekomendasinya, lalu sepakati batas kewenangannya.',
            good: true,
            body: 'Supervisor berlatih mengambil keputusan. Sepakati kapan ia perlu meminta bantuan, misalnya saat biaya lembur melewati batas.'
          },
          {
            text: 'Saya serahkan semua keputusan kepadanya mulai hari ini.',
            good: false,
            body: 'Kewenangan perlu disertai batas. Jelaskan standar layanan dan batas biaya yang tidak boleh terlewati.'
          }
        ]
      }
    },
    sales: {
      en: {
        text: '“Your competitor is 10% cheaper.”',
        label: 'The buyer wants you to match a competitor’s price. What would you say first?',
        opts: [
          {
            text: '“We can match that if you order today.”',
            good: false,
            body: 'You may close quickly, but you have offered a concession before understanding the comparison. Check the scope and consequences first.'
          },
          {
            text: '“Our price is higher because our quality is better.”',
            good: false,
            body: 'Quality matters when the buyer can describe its impact. Ask what happens when service is delayed.'
          },
          {
            text: '“What does that offer include, especially if a machine breaks down?”',
            good: true,
            body: 'Now you can compare like with like. Explore response times, the cost of lost production per hour and the risk the buyer can accept.'
          }
        ]
      },
      id: {
        text: '“Pesaing Anda 10% lebih murah.”',
        label: 'Pembeli meminta harga yang sama dengan pesaing. Apa yang Anda katakan lebih dulu?',
        opts: [
          {
            text: '“Kami bisa menyamai harganya kalau Bapak pesan sekarang.”',
            good: false,
            body: 'Anda mendapat peluang menutup transaksi cepat, tetapi memberi konsesi sebelum memahami syarat pembanding. Periksa dulu lingkup dan konsekuensinya.'
          },
          {
            text: '“Harga kami lebih tinggi karena kualitas kami lebih baik.”',
            good: false,
            body: 'Kualitas baru bermakna jika pembeli bisa menjelaskan dampaknya. Tanyakan apa yang terjadi jika layanan terlambat.'
          },
          {
            text: '“Apa saja yang termasuk dalam penawaran itu, terutama saat mesin berhenti?”',
            good: true,
            body: 'Pertanyaan ini membuka perbandingan yang setara. Gali waktu respons, biaya produksi yang hilang per jam, dan toleransi pelanggan terhadap risiko.'
          }
        ]
      }
    },
    exec: {
      en: {
        text: '“The customer needs a firm date.”',
        label: 'Sales wants to promise Friday delivery. Operations has not confirmed capacity. What comes first?',
        opts: [
          {
            text: 'Promise Friday to reassure the customer.',
            good: false,
            body: 'The customer gets false certainty. Decide who will check capacity before committing to a date.'
          },
          {
            text: 'Assign someone to check capacity and give the customer a time for confirmation.',
            good: true,
            body: 'The customer knows when to expect an answer. The team has an owner, a deadline and one source of information.'
          },
          {
            text: 'Forward the email to everyone in operations.',
            good: false,
            body: 'A longer recipient list can obscure responsibility. Ask one person to accept the task and confirm the deadline.'
          }
        ]
      },
      id: {
        text: '“Pelanggan sudah minta tanggal pasti.”',
        label: 'Tim penjualan ingin menjanjikan pengiriman hari Jumat. Operasi belum memastikan kapasitas. Apa langkah pertama?',
        opts: [
          {
            text: 'Menjanjikan Jumat agar pelanggan tenang.',
            good: false,
            body: 'Pelanggan mendapat kepastian semu. Sebelum menjanjikan tanggal, sepakati siapa yang memastikan kapasitas.'
          },
          {
            text: 'Menunjuk satu orang untuk mengecek kapasitas dan menjanjikan waktu konfirmasi.',
            good: true,
            body: 'Pelanggan tahu kapan akan menerima jawaban. Tim juga punya penanggung jawab, batas waktu, dan satu sumber informasi.'
          },
          {
            text: 'Meneruskan email ke seluruh tim operasi.',
            good: false,
            body: 'Makin banyak penerima belum tentu memperjelas tanggung jawab. Minta satu orang menerima tugas dan mengonfirmasi tenggatnya.'
          }
        ]
      }
    }
  };

  window.EKSELENSI.init = function (opts) {
    opts = opts || {};
    var pageI18n = opts.i18n || { en: {}, id: {} };
    var onLangChange = opts.onLangChange || function () {};
    var activeSim = 'lead';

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
          var baseHref = modal.dataset.guideHref || '../insights/';
          var gHash = key === 'lead' ? '#guide-delegation' : (key === 'sales' ? '#guide-negotiation' : '#guide-handover');
          var guideHref = baseHref.indexOf('#') === 0 ? gHash : baseHref + gHash;
          var guideTxt = SHARED_I18N[window.EKSELENSI.lang].simGuideLink + ' →';
          fb.className = 'sim-feedback show ' + (opt.good ? 'good' : 'warn');
          fb.innerHTML = opt.body +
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
      renderSim(key || 'lead');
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
