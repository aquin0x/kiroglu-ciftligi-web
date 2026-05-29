    // ── SCROLL REVEAL ──
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => observer.observe(el));

    // ── COUNT-UP STATS ──
    function animateCount(el) {
      const target = parseInt(el.dataset.count, 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(target * eased);
        el.textContent = prefix + val + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    const countEls = document.querySelectorAll('.hero-stat-num[data-count]');
    // Delay matches the staggered hero-stats reveal animation (1.35s)
    setTimeout(() => countEls.forEach(animateCount), 1450);

    // ── CATEGORY TABS ──
    function switchTab(cat, btn) {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.animal-section').forEach(s => s.classList.remove('active'));
      const target = document.querySelector('[data-cat="' + cat + '"]');
      if (target) {
        target.classList.add('active');
        // Re-trigger reveal for newly visible cards
        target.querySelectorAll('.reveal').forEach(el => {
          el.classList.remove('visible');
          setTimeout(() => observer.observe(el), 10);
        });
      }
    }

    // ── NAV scroll hide/show ──
    let lastScroll = 0;
    const nav = document.querySelector('.nav');
    window.addEventListener('scroll', () => {
      const cur = window.scrollY;
      if (cur > lastScroll && cur > 80) {
        nav.style.transform = 'translateY(-100%)';
        nav.style.transition = 'transform 0.3s ease';
      } else {
        nav.style.transform = 'translateY(0)';
      }
      lastScroll = cur;
    }, { passive: true });

    // ══════════════════════════════════
    //   HAYVAN DETAY VERİLERİ
    //   weight ve pricePerShare aralık olarak girilebilir.
    //   Buradaki değerleri güncelleyebilirsiniz.
    // ══════════════════════════════════
    const ANIMAL_DATA = {
      1: {
        name: 'Tony', breed: 'Simental', age: '2 yaş', weight: '600-650 kg', carcass: '300-330 kg', meatPerShare: '43-48 kg', pricePerShare: '₺37.000 - ₺41.000', gender: 'Erkek', status: 'sold', shares: 7, type: 'Büyükbaş Kurbanlık',
        images: ['animal-1.webp', 'IMG_1979.webp', 'IMG_1982.webp', 'IMG_1998.webp']
      },
      2: {
        name: 'Azman', breed: 'Yerli Irk', age: '2 yaş', weight: '450-500 kg', carcass: '225-250 kg', meatPerShare: '33-38 kg', pricePerShare: '₺28.000 - ₺33.000', gender: 'Erkek', status: 'sold', shares: 7, type: 'Büyükbaş Kurbanlık',
        images: ['animal-2.webp', 'IMG_1970.webp', 'IMG_1986.webp', 'IMG_1987.webp']
      },
      3: {
        name: 'Kemera', breed: 'Simental', age: '2 yaş', weight: '480-530 kg', carcass: '240-265 kg', meatPerShare: '34-39 kg', pricePerShare: '₺28.500 - ₺32.500', gender: 'Dişi', status: 'sold', shares: 7, type: 'Büyükbaş Kurbanlık',
        images: ['animal-3.webp', 'IMG_1972.webp', 'IMG_1977.webp']
      },
      4: {
        name: 'Kemer', breed: 'Simental', age: '2 yaş', weight: '580-630 kg', carcass: '290-315 kg', meatPerShare: '41-46 kg', pricePerShare: '₺35.000 - ₺40.000', gender: 'Erkek', status: 'sold', shares: 7, type: 'Büyükbaş Kurbanlık',
        images: ['animal-4.webp', 'IMG_1980.webp', 'IMG_1997.webp']
      },
      5: {
        name: 'Karanfil', breed: 'Simental', age: '2 yaş', weight: '470-520 kg', carcass: '235-265 kg', meatPerShare: '34-38 kg', pricePerShare: '₺27.500 - ₺30.500', gender: 'Dişi', status: 'sold', shares: 7, type: 'Büyükbaş Kurbanlık',
        images: ['animal-5.webp', 'IMG_1975.webp', 'IMG_2004.webp', 'IMG_2006.webp']
      },
      6: {
        name: 'Kısır Dana', breed: 'Yerli Irk', age: '2 yaş', weight: '380-430 kg', carcass: '190-215 kg', meatPerShare: '27-31 kg', pricePerShare: '₺23.000 - ₺27.000', gender: 'Dişi', status: 'sold', shares: 7, type: 'Büyükbaş Kurbanlık',
        images: ['animal-6.webp', 'IMG_1989.webp', 'IMG_1991.webp']
      },
      7: {
        name: 'Kudurmiş', breed: 'Yerli Irk', age: '2 yaş', weight: '510-560 kg', carcass: '255-285 kg', meatPerShare: '36-41 kg', pricePerShare: '₺29.000 - ₺33.000', gender: 'Erkek', status: 'sold', shares: 7, type: 'Büyükbaş Kurbanlık',
        images: ['animal-7.webp', 'IMG_1985.webp', 'IMG_1994.webp']
      },
      8: {
        name: 'Durmiş', breed: 'Yerli Irk', age: '2 yaş', weight: '500-550 kg', carcass: '250-280 kg', meatPerShare: '36-41 kg', pricePerShare: '₺31.000 - ₺35.000', gender: 'Erkek', status: 'sold', shares: 7, type: 'Büyükbaş Kurbanlık',
        images: ['animal-8.webp', 'IMG_1974.webp', 'IMG_1984.webp']
      },
      9: {
        name: 'Mavro', breed: 'Yerli Irk', age: '2 yaş', weight: '520-570 kg', carcass: '235-260 kg', meatPerShare: '34-37 kg', pricePerShare: '₺27.500 - ₺30.000', gender: 'Erkek', status: 'sold', shares: 7, type: 'Büyükbaş Kurbanlık',
        images: ['animal-9.webp', 'IMG_1983.webp', 'IMG_1996.webp', 'IMG_2003.webp']
      },
    };
    const TOTAL_SHARES = 7;

    // ── Kart üzerine durum/hisse rozeti enjekte et ──
    document.querySelectorAll('.animal-card[data-animal-id]').forEach(card => {
      const id = card.dataset.animalId;
      const data = ANIMAL_DATA[id];
      if (!data) return;
      const cardImage = card.querySelector('.card-image');
      if (!cardImage) return;
      const isSold = data.status === 'sold' || data.shares >= TOTAL_SHARES;

      // SEO için kart görsel alt metnini zenginleştir
      const cardImg = cardImage.querySelector('.card-photo');
      if (cardImg && data.breed) {
        const namePrefix = data.name ? data.name + ' — ' : '';
        cardImg.alt = namePrefix + 'Kurbanlık Büyükbaş Dana No. ' + id + ' - ' + data.breed +
          (data.weight ? ' - ' + data.weight : '') + ' - Trabzon Dernekpazarı';
      }

      // Rozet metnini hayvanın cinsi ile değiştir
      const badge = cardImage.querySelector('.card-badge');
      if (badge && data.breed) {
        badge.textContent = data.breed;
      }

      // Kart gövdesine kilo + fiyat bilgisi ekle (eski .card-price'ı değiştir)
      const cardBody = card.querySelector('.card-body');
      const oldPrice = cardBody && cardBody.querySelector('.card-price');
      if (cardBody && data.weight) {
        const info = document.createElement('div');
        info.className = 'card-info';
        const priceText = data.pricePerShare || 'İletişime geçin';
        info.innerHTML =
          '<div class="card-info-row">' +
          '<span class="card-info-label">Kilo</span>' +
          '<span class="card-info-value">' + data.weight + '</span>' +
          '</div>' +
          '<div class="card-info-row">' +
          '<span class="card-info-label">Hisse</span>' +
          '<span class="card-info-value price">' + priceText + '</span>' +
          '</div>';
        if (oldPrice) oldPrice.replaceWith(info);
        else cardBody.insertBefore(info, cardBody.querySelector('.card-whatsapp'));
      }

      if (isSold) {
        card.classList.add('is-sold');
        // YENİ rozetini de kaldır
        const hot = cardImage.querySelector('.badge-hot');
        if (hot) hot.remove();
        const stamp = document.createElement('div');
        stamp.className = 'sold-stamp';
        stamp.textContent = 'SATILDI';
        cardImage.appendChild(stamp);
      }
    });

    // ══════════════════════════════════
    //   MODAL & SWIPE GALLERY
    // ══════════════════════════════════
    const modal = document.getElementById('animalModal');
    const modalTrack = document.getElementById('modalTrack');
    const modalDots = document.getElementById('modalDots');
    const modalPrev = document.getElementById('modalPrev');
    const modalNext = document.getElementById('modalNext');
    const modalClose = document.getElementById('modalClose');
    const modalCounter = document.getElementById('modalCounter');
    const modalTitle = document.getElementById('modalTitle');
    const modalEyebrow = document.getElementById('modalEyebrow');
    const modalStatus = document.getElementById('modalStatus');
    const modalWA = document.getElementById('modalWA');
    const modalPrice = document.getElementById('modalPrice');
    const specBreed = document.getElementById('specBreed');
    const specWeight = document.getElementById('specWeight');
    const specGender = document.getElementById('specGender');
    const specCarcass = document.getElementById('specCarcass');
    const specMeatShare = document.getElementById('specMeatShare');

    let currentSlide = 0;
    let slideCount = 0;

    function renderDots() {
      modalDots.innerHTML = '';
      for (let i = 0; i < slideCount; i++) {
        const d = document.createElement('span');
        if (i === currentSlide) d.classList.add('active');
        modalDots.appendChild(d);
      }
    }
    function goToSlide(idx) {
      currentSlide = Math.max(0, Math.min(slideCount - 1, idx));
      modalTrack.style.transform = 'translateX(' + (-currentSlide * 100) + '%)';
      modalCounter.textContent = (currentSlide + 1) + ' / ' + slideCount;
      [...modalDots.children].forEach((d, i) => d.classList.toggle('active', i === currentSlide));
      modalPrev.disabled = currentSlide === 0;
      modalNext.disabled = currentSlide === slideCount - 1;
    }

    function openModal(id) {
      const data = ANIMAL_DATA[id];
      if (!data) return;

      // Galeri
      modalTrack.innerHTML = '';
      data.images.forEach((file, i) => {
        const slide = document.createElement('div');
        slide.className = 'modal-slide';
        const img = document.createElement('img');
        img.src = 'images/webp/animals/animal-' + id + '/' + file;
        img.alt = 'Hayvan No. ' + id + ' - ' + (i + 1);
        img.loading = i === 0 ? 'eager' : 'lazy';
        slide.appendChild(img);
        modalTrack.appendChild(slide);
      });
      slideCount = data.images.length;
      currentSlide = 0;
      renderDots();
      modalTrack.style.transition = 'none';
      modalTrack.style.transform = 'translateX(0)';
      requestAnimationFrame(() => { modalTrack.style.transition = ''; goToSlide(0); });

      // Detaylar
      modalTitle.textContent = data.name ? data.name + ' (No. ' + id + ')' : 'Hayvan No. ' + id;
      modalEyebrow.textContent = data.type || 'Kurbanlık';
      specBreed.textContent = data.breed || '—';
      specWeight.textContent = data.weight || '—';
      specGender.textContent = data.gender || '—';
      specCarcass.textContent = data.carcass || '—';
      specMeatShare.textContent = data.meatPerShare || '—';
      modalPrice.textContent = data.pricePerShare || 'Bilgi için iletişime geçin';

      // Durum
      const isSold = data.status === 'sold' || data.shares >= TOTAL_SHARES;
      modalStatus.className = 'status-pill ' + (isSold ? 'status-sold' : 'status-available');
      modalStatus.textContent = isSold ? 'SATILDI' : 'MEVCUT';

      // WhatsApp linki
      modalWA.href = 'https://wa.me/905370587890?text=' +
        encodeURIComponent('Merhaba, Hayvan No. ' + id + ' hakkında bilgi almak istiyorum.');

      modal.classList.add('open');
      document.body.classList.add('modal-open');
    }

    function closeModal() {
      modal.classList.remove('open');
      document.body.classList.remove('modal-open');
    }

    // Kart tıklamaları (WhatsApp butonu hariç)
    document.querySelectorAll('.animal-card[data-animal-id]').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.card-whatsapp')) return;
        openModal(card.dataset.animalId);
      });
    });

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    modalPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
    modalNext.addEventListener('click', () => goToSlide(currentSlide + 1));

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
      else if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    });

    // ── Swipe / drag ──
    let dragStartX = 0, dragDeltaX = 0, dragging = false, dragStartY = 0, lockedAxis = null;
    const gallery = document.querySelector('.modal-gallery');

    function onDragStart(x, y) {
      dragStartX = x; dragStartY = y; dragDeltaX = 0; dragging = true; lockedAxis = null;
      modalTrack.classList.add('dragging');
    }
    function onDragMove(x, y) {
      if (!dragging) return;
      const dx = x - dragStartX;
      const dy = y - dragStartY;
      if (!lockedAxis) {
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
          lockedAxis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        }
      }
      if (lockedAxis === 'y') return;
      dragDeltaX = dx;
      const pct = -currentSlide * 100 + (dx / gallery.clientWidth) * 100;
      modalTrack.style.transform = 'translateX(' + pct + '%)';
    }
    function onDragEnd() {
      if (!dragging) return;
      dragging = false;
      modalTrack.classList.remove('dragging');
      if (lockedAxis !== 'y') {
        const threshold = gallery.clientWidth * 0.18;
        if (dragDeltaX < -threshold) goToSlide(currentSlide + 1);
        else if (dragDeltaX > threshold) goToSlide(currentSlide - 1);
        else goToSlide(currentSlide);
      } else {
        goToSlide(currentSlide);
      }
    }

    gallery.addEventListener('touchstart', (e) => {
      onDragStart(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    gallery.addEventListener('touchmove', (e) => {
      onDragMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    gallery.addEventListener('touchend', onDragEnd);
    gallery.addEventListener('touchcancel', onDragEnd);

    // Mouse drag (desktop)
    gallery.addEventListener('mousedown', (e) => {
      e.preventDefault();
      onDragStart(e.clientX, e.clientY);
      const move = (ev) => onDragMove(ev.clientX, ev.clientY);
      const up = () => {
        onDragEnd();
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseup', up);
      };
      window.addEventListener('mousemove', move);
      window.addEventListener('mouseup', up);
    });

    // ── KURBAN BAYRAMI GERİ SAYIM ──
    (function() {
      const target = new Date('2026-05-27T06:00:00+03:00').getTime();
      const cdDays = document.getElementById('cdDays');
      const cdHours = document.getElementById('cdHours');
      const cdMins = document.getElementById('cdMins');
      const cdSecs = document.getElementById('cdSecs');
      const grid = document.getElementById('countdownGrid');

      function pad(n) { return n < 10 ? '0' + n : n; }

      function tick() {
        const now = Date.now();
        const diff = target - now;
        if (diff <= 0) {
          grid.innerHTML = '<div class="countdown-done" style="grid-column:1/-1"><span class="countdown-done-text">🌙 Kurban Bayramınız Mübarek Olsun! 🌙</span></div>';
          return;
        }
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        cdDays.textContent = d;
        cdHours.textContent = pad(h);
        cdMins.textContent = pad(m);
        cdSecs.textContent = pad(s);
        requestAnimationFrame(() => setTimeout(tick, 1000 - (Date.now() % 1000)));
      }
      tick();
    })();

    // ── SSS AKORDEON ──
    document.querySelectorAll('.faq-question').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var item = btn.parentElement;
        var wasOpen = item.classList.contains('open');
        // Diğerlerini kapat
        document.querySelectorAll('.faq-item.open').forEach(function(el) {
          el.classList.remove('open');
        });
        // Tıklananı aç/kapat
        if (!wasOpen) item.classList.add('open');
      });
    });
