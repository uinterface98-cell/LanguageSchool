// Mobile nav menu toggle
(function () {
    const btn = document.getElementById('mobileMenuBtn');
    const panel = document.getElementById('mobileMenuPanel');
    const icon = document.getElementById('mobileMenuIcon');
    if (!btn || !panel) return;

    function closeMenu() {
        panel.classList.add('hidden');
        panel.classList.remove('flex');
        btn.setAttribute('aria-expanded', 'false');
        if (icon) icon.textContent = 'menu';
    }
    function openMenu() {
        panel.classList.remove('hidden');
        panel.classList.add('flex');
        btn.setAttribute('aria-expanded', 'true');
        if (icon) icon.textContent = 'close';
    }
    btn.addEventListener('click', () => {
        const isOpen = !panel.classList.contains('hidden');
        isOpen ? closeMenu() : openMenu();
    });
    // Close when a link inside the panel is tapped
    panel.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    // Close on resize back to desktop width
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) closeMenu();
    });
})();

// Active nav highlight on scroll
const sections = ['home','about','courses','contact'];
const navLinks = document.querySelectorAll('.nav-link');

function setActive(id) {
    navLinks.forEach(l => {
        l.classList.remove('active');
        l.style.color = '';
        l.style.borderBottom = '';
        l.style.fontWeight = '';
        l.style.paddingBottom = '';
    });
    const active = document.querySelector(`.nav-link[data-section="${id}"]`);
    if (active) {
        active.classList.add('active');
    }
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setActive(entry.target.id);
        }
    });
}, { threshold: 0.2, rootMargin: '-80px 0px -60% 0px' });

sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
});

// Sticky nav shadow on scroll
const header = document.querySelector('header');
let headerShadowTicking = false;
window.addEventListener('scroll', () => {
    if (headerShadowTicking) return;
    headerShadowTicking = true;
    requestAnimationFrame(() => {
        header.classList.toggle('shadow-lg', window.scrollY > 20);
        headerShadowTicking = false;
    });
}, { passive: true });

// Parallax blobs
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) - 0.5;
    const y = (e.clientY / window.innerHeight) - 0.5;
    const b1 = document.getElementById('blob-1');
    const b2 = document.getElementById('blob-2');
    if (b1) b1.style.transform = `translate(${x * 60}px, ${y * 60}px)`;
    if (b2) b2.style.transform = `translate(${x * -80}px, ${y * -80}px)`;
});

// Glass card micro-interactions
document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
});

// Scroll-in animation for glass cards
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = entry.target.style.transform.replace('translateY(32px)', 'translateY(0)') || '';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.glass-card, .glass-surface').forEach(el => {
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease, background 0.3s, box-shadow 0.3s';
    cardObserver.observe(el);
});

// Contact form
const form = document.querySelector('#contact form');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        if (!btn) return;
        const orig = btn.innerText;
        btn.innerText = 'Application Sent! ✓';
        btn.style.background = '#22c55e';
        btn.style.color = '#fff';
        setTimeout(() => {
            btn.innerText = orig;
            btn.style.background = '';
            btn.style.color = '';
            e.target.reset();
        }, 3000);
    });
}

(function () {
  var payModal    = document.getElementById('payModal');
  var payBackdrop = document.getElementById('payBackdrop');
  var payCloseBtn = document.getElementById('payCloseBtn');
  var payForm     = document.getElementById('payForm');
  var payError    = document.getElementById('payError');
  var payErrorText= document.getElementById('payErrorText');
  var paySuccess  = document.getElementById('paySuccess');
  var paySuccessClose = document.getElementById('paySuccessCloseBtn');

  function openPayModal(courseName, price) {
    document.getElementById('payCourseLabel').textContent   = courseName;
    document.getElementById('payCourseDisplay').textContent = courseName;
    document.getElementById('payPriceDisplay').textContent  = price;
    document.getElementById('payBtnPrice').textContent      = price;
    document.getElementById('paySuccessCourse').textContent = courseName;

    payForm.reset();
    payError.style.display   = 'none';
    paySuccess.style.display = 'none';

    payModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        payModal.classList.add('pay-open');
      });
    });
  }

  function closePayModal() {
    payModal.classList.remove('pay-open');
    setTimeout(function () {
      payModal.style.display = 'none';
      document.body.style.overflow = '';
    }, 380);
  }

  window.openPayModal  = openPayModal;
  window.closePayModal = closePayModal;

  payBackdrop.addEventListener('click', closePayModal);
  payCloseBtn.addEventListener('click', closePayModal);
  paySuccessClose.addEventListener('click', closePayModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && payModal.style.display !== 'none') closePayModal();
  });

  /* Form validation */
  payForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var name   = document.getElementById('payName').value.trim();
    var email  = document.getElementById('payEmail').value.trim();
    var card   = document.getElementById('payCard').value.replace(/\s/g, '');
    var expiry = document.getElementById('payExpiry').value.replace(/[\s\/]/g, '');
    var cvc    = document.getElementById('payCvc').value.trim();

    var missing = [];
    if (!name)                          missing.push('full name');
    if (!email || !email.includes('@')) missing.push('valid email');
    if (card.length < 16)               missing.push('card number (16 digits)');
    if (expiry.length < 4)              missing.push('expiry date');
    if (cvc.length < 3)                 missing.push('CVC');

    if (missing.length > 0) {
      payErrorText.textContent = 'Missing: ' + missing.join(', ') + '.';
      payError.style.display = 'flex';
      payError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    payError.style.display   = 'none';
    paySuccess.style.display = 'flex';
  });

  /* Input formatting */
  document.getElementById('payCard').addEventListener('input', function (e) {
    var v = e.target.value.replace(/\D/g, '').substring(0, 16);
    e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
  });
  document.getElementById('payExpiry').addEventListener('input', function (e) {
    var v = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (v.length >= 2) v = v.substring(0, 2) + ' / ' + v.substring(2);
    e.target.value = v;
  });
  document.getElementById('payCvc').addEventListener('input', function (e) {
    e.target.value = e.target.value.replace(/\D/g, '').substring(0, 4);
  });

  /* Wire up all .pay-course-btn buttons */
  document.querySelectorAll('.pay-course-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openPayModal(btn.dataset.course, btn.dataset.price);
    });
  });
}());

(function () {
  var modal    = document.getElementById('demoModal');
  var closeBtn = document.getElementById('demoCloseBtn');
  var backdrop = document.getElementById('demoBackdrop');
  var playBtn  = document.getElementById('demoPlayPauseBtn');
  var playIco  = document.getElementById('demoPlayIcon');
  var fill     = document.getElementById('demoProgressFill');
  var timeDisp = document.getElementById('demoTimeDisplay');
  var progCont = document.getElementById('demoProgressContainer');
  var thumb    = document.getElementById('demoThumbPreview');
  var watchBtn = document.getElementById('watchDemoBtn');

  var DURATION = 225;   // 3:45
  var current  = 76;    // start at 1:16
  var playing  = false;
  var ticker   = null;

  function fmt(s) {
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function render() {
    var pct = (current / DURATION) * 100;
    fill.style.width = pct + '%';
    timeDisp.textContent = fmt(current) + ' / ' + fmt(DURATION);
  }

  function play() {
    playing = true;
    playIco.textContent = 'pause';
    ticker = setInterval(function () {
      current = (current + 1) % DURATION;
      render();
    }, 1000);
  }

  function pause() {
    playing = false;
    playIco.textContent = 'play_arrow';
    clearInterval(ticker);
  }

  function openModal() {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        modal.classList.add('dm-open');
      });
    });
    current = 76;
    render();
    setTimeout(play, 400);
  }

  function closeModal() {
    modal.classList.remove('dm-open');
    pause();
    setTimeout(function () {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }, 380);
  }

  if (watchBtn) watchBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  playBtn.addEventListener('click', function () {
    if (playing) pause(); else play();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.style.display !== 'none') closeModal();
  });

  /* Seek on click */
  progCont.addEventListener('click', function (e) {
    var rect = progCont.getBoundingClientRect();
    current = Math.round(((e.clientX - rect.left) / rect.width) * DURATION);
    render();
  });

  /* Thumbnail preview on hover */
  progCont.addEventListener('mousemove', function (e) {
    var rect = progCont.getBoundingClientRect();
    var pct  = Math.max(0.04, Math.min(0.96, (e.clientX - rect.left) / rect.width));
    thumb.style.left    = (pct * 100) + '%';
    thumb.style.opacity = '1';
  });
  progCont.addEventListener('mouseleave', function () {
    thumb.style.opacity = '0';
  });
}());
