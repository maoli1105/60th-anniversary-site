document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // Loading Screen
  // ==========================================
  const loadingScreen = document.getElementById('loading');
  if (loadingScreen) {
    const loadNum = loadingScreen.querySelector('.loading-num');
    if (loadNum) {
      let count = 0;
      const interval = setInterval(() => {
        count++;
        loadNum.textContent = count;
        if (count >= 60) clearInterval(interval);
      }, 30);
    }
    setTimeout(() => {
      loadingScreen.classList.add('is-hidden');
    }, 2400);
  }

  // ==========================================
  // Scroll Progress Bar
  // ==========================================
  const progressBar = document.querySelector('.scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / docHeight) * 100;
      progressBar.style.width = scrolled + '%';
    });
  }

  // ==========================================
  // Hero 60 Count-Up
  // ==========================================
  const heroNumber = document.querySelector('.hero-number');
  if (heroNumber) {
    const numEl = heroNumber.querySelector('.num');
    if (numEl) {
      let count = 0;
      const target = 60;
      const delay = 600;
      setTimeout(() => {
        const interval = setInterval(() => {
          count++;
          numEl.textContent = count;
          if (count >= target) clearInterval(interval);
        }, 25);
      }, delay);
    }
  }

  // ==========================================
  // ANNIVERSARY Letter-by-Letter
  // ==========================================
  const badge = document.querySelector('.hero-badge');
  if (badge) {
    const letters = badge.querySelectorAll('.badge-letter');
    letters.forEach((letter, i) => {
      letter.style.animationDelay = (0.3 + i * 0.06) + 's';
    });
  }

  // ==========================================
  // Corner Decoration Animation
  // ==========================================
  const corners = document.querySelectorAll('.hero-decoration .corner');
  setTimeout(() => {
    corners.forEach(c => c.classList.add('is-animated'));
  }, 200);

  // ==========================================
  // Scroll Animation Observer
  // ==========================================
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll(
    '.fade-in, .fade-in-left, .fade-in-right, .program-item, .greeting-card, .timeline-item, .section-divider'
  ).forEach((el, i) => {
    el.style.setProperty('--i', i % 8);
    observer.observe(el);
  });

  // ==========================================
  // Timeline Grow
  // ==========================================
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-growing');
        const items = entry.target.querySelectorAll('.timeline-item');
        items.forEach((item, i) => {
          setTimeout(() => {
            item.classList.add('is-visible');
          }, 300 + i * 250);
        });
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.timeline').forEach(tl => {
    tl.querySelectorAll('.timeline-item').forEach(item => {
      item.classList.remove('is-visible');
    });
    timelineObserver.observe(tl);
  });

  // ==========================================
  // Counter Animation (Stats)
  // ==========================================
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const duration = 1500;
        const steps = 60;
        const step = target / steps;
        let frame = 0;
        const timer = setInterval(() => {
          frame++;
          const progress = frame / steps;
          const eased = 1 - Math.pow(1 - progress, 3);
          current = Math.round(eased * target);
          if (frame >= steps) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = (target >= 1900 && target <= 2100 ? String(current) : current.toLocaleString()) + suffix;
        }, duration / steps);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number').forEach(c => counterObserver.observe(c));

  // ==========================================
  // Parallax on Scroll
  // ==========================================
  const parallaxSections = document.querySelectorAll('.section--program, .section--greeting');
  window.addEventListener('scroll', () => {
    parallaxSections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const speed = 0.05;
      const offset = rect.top * speed;
      section.style.transform = 'translateY(' + offset + 'px)';
    });
  });

  // ==========================================
  // Mobile Nav Toggle
  // ==========================================
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('is-open');
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => nav.classList.remove('is-open'));
    });
  }

  // ==========================================
  // History Tabs
  // ==========================================
  document.querySelectorAll('.history-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.history-tab').forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const target = tab.dataset.target;
      document.querySelectorAll('.timeline-panel').forEach(panel => {
        const isTarget = panel.id === target;
        panel.hidden = !isTarget;
        if (isTarget) {
          panel.classList.remove('is-growing');
          panel.querySelectorAll('.timeline-item').forEach(item => {
            item.classList.remove('is-visible');
          });
          setTimeout(() => {
            panel.classList.add('is-growing');
            panel.querySelectorAll('.timeline-item').forEach((item, i) => {
              setTimeout(() => item.classList.add('is-visible'), 300 + i * 250);
            });
          }, 50);
        }
      });
    });
  });

  // ==========================================
  // マルシェ（data/marche.json）
  // ==========================================
  const marcheGrid = document.getElementById('marche-grid');
  if (marcheGrid) {
    const mk = (tag, cls, text) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    };
    const pad = (n) => String(n).padStart(2, '0');
    const divClass = (d) => d.includes('青年') && d.includes('女性') ? 'both' : (d.includes('青年') ? 'youth' : 'women');

    // ---- モーダル ----
    const modal = document.getElementById('marche-modal');
    const mImg = document.getElementById('marche-modal-img');
    const mBg = document.getElementById('marche-modal-bg');
    const mPhoto = modal.querySelector('.marche-modal-photo');
    const openShop = (shop) => {
      mImg.src = shop.photo;
      mImg.alt = shop.name;
      mBg.style.backgroundImage = 'url(' + shop.photo + ')';
      mPhoto.classList.toggle('is-portrait', !!shop.portrait);
      document.getElementById('marche-modal-meta').textContent = pad(shop.no) + '　' + shop.shokokai + ' ' + shop.division;
      document.getElementById('marche-modal-name').textContent = shop.name;
      document.getElementById('marche-modal-main').textContent = shop.main;
      const ul = document.getElementById('marche-modal-items');
      ul.textContent = '';
      shop.items.forEach((it) => {
        const li = mk('li');
        li.appendChild(mk('span', 'marche-item-name', it.name));
        if (it.detail) li.appendChild(mk('span', 'marche-item-detail', it.detail));
        ul.appendChild(li);
      });
      document.getElementById('marche-modal-sub').style.display = shop.items.length ? '' : 'none';
      modal.querySelector('.greeting-modal').scrollTop = 0;
      document.body.style.overflow = 'hidden';
      modal.classList.add('is-active');
    };
    const closeShop = () => {
      modal.classList.remove('is-active');
      document.body.style.overflow = '';
    };
    modal.querySelector('.greeting-modal-close').addEventListener('click', closeShop);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeShop(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-active')) closeShop();
    });

    fetch('data/marche.json').then(r => r.json()).then((shops) => {
      document.getElementById('marche-count').textContent = shops.length;

      const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            cardObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      shops.forEach((shop, i) => {
        const card = mk('button', 'marche-card');
        card.type = 'button';
        card.style.setProperty('--i', i % 4);
        const photo = mk('span', 'marche-card-photo' + (shop.portrait ? ' is-portrait' : ''));
        if (shop.portrait) {
          const bg = mk('span', 'marche-card-bg');
          bg.style.backgroundImage = 'url(' + shop.photo + ')';
          photo.appendChild(bg);
        }
        const img = mk('img');
        img.src = shop.photo;
        img.alt = shop.name;
        img.loading = 'lazy';
        photo.appendChild(img);
        photo.appendChild(mk('span', 'marche-card-no', pad(shop.no)));
        card.appendChild(photo);
        const body = mk('span', 'marche-card-body');
        const meta = mk('span', 'marche-card-meta');
        meta.appendChild(mk('span', 'marche-tag marche-tag--' + divClass(shop.division), shop.division));
        meta.appendChild(mk('span', 'marche-card-area', shop.shokokai));
        body.appendChild(meta);
        body.appendChild(mk('span', 'marche-card-name', shop.name));
        body.appendChild(mk('span', 'marche-card-main', shop.main));
        card.appendChild(body);
        card.addEventListener('click', () => openShop(shop));
        marcheGrid.appendChild(card);
        cardObserver.observe(card);
      });

    });
  }

  // ==========================================
  // 表彰モーダル（data/awards.json）
  // ==========================================
  const awardModal = document.getElementById('award-modal');
  if (awardModal) {
    const body = document.getElementById('award-body');
    const nav = document.getElementById('award-nav');
    const search = document.getElementById('award-search');
    const select = document.getElementById('award-select');
    const header = awardModal.querySelector('.award-modal-header');
    const scroller = awardModal.querySelector('.award-modal');
    let loaded = false;
    const make = (tag, cls, text) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    };
    const jump = (sec) => {
      scroller.scrollTo({ top: sec.offsetTop - header.offsetHeight - 8, behavior: 'smooth' });
    };
    select.addEventListener('change', () => {
      const sec = document.getElementById(select.value);
      if (sec) jump(sec);
      select.blur();
    });
    const render = (awards) => {
      awards.forEach((a, i) => {
        const sec = make('section', 'award-group');
        sec.id = 'award-' + i;
        sec.appendChild(make('h4', 'award-group-title', a.name));
        a.categories.forEach((c) => {
          const block = make('div', 'award-category');
          if (c.name) {
            const h = make('p', 'award-category-title', c.name);
            h.appendChild(make('span', 'award-category-count', c.recipients.length + (c.name.startsWith('優良') ? '団体' : '名')));
            block.appendChild(h);
          }
          const ul = make('ul', 'award-list');
          c.recipients.forEach((r) => {
            const li = make('li', 'award-person');
            li.appendChild(make('span', 'award-person-name', r.name));
            if (r.org) li.appendChild(make('span', 'award-person-org', r.org));
            li.dataset.q = (r.name + r.org).replace(/\s/g, '');
            ul.appendChild(li);
          });
          block.appendChild(ul);
          sec.appendChild(block);
        });
        body.appendChild(sec);
        const link = make('button', 'award-nav-item', a.name.replace('広島県商工会', '県').replace('連合会長', '連会長'));
        link.type = 'button';
        link.addEventListener('click', () => jump(sec));
        nav.appendChild(link);
        const opt = make('option', '', a.name);
        opt.value = sec.id;
        select.appendChild(opt);
      });
      body.appendChild(make('p', 'award-empty', '該当する方が見つかりませんでした'));
    };
    search.addEventListener('input', () => {
      const q = search.value.replace(/\s/g, '');
      let hits = 0;
      body.querySelectorAll('.award-group').forEach((sec) => {
        let secHits = 0;
        sec.querySelectorAll('.award-category').forEach((cat) => {
          let catHits = 0;
          cat.querySelectorAll('.award-person').forEach((li) => {
            const on = !q || li.dataset.q.includes(q);
            li.style.display = on ? '' : 'none';
            if (on) catHits++;
          });
          cat.style.display = catHits ? '' : 'none';
          secHits += catHits;
        });
        sec.style.display = secHits ? '' : 'none';
        hits += secHits;
      });
      body.classList.toggle('is-empty', hits === 0);
      header.classList.toggle('is-searching', !!q);
    });
    let ready = null;
    const open = (e) => {
      if (!ready) ready = fetch('data/awards.json').then(r => r.json()).then(render);
      document.body.style.overflow = 'hidden';
      awardModal.classList.add('is-active');
      const target = e && e.currentTarget && e.currentTarget.dataset.target;
      ready.then(() => {
        if (search.value) { search.value = ''; search.dispatchEvent(new Event('input')); }
        const sec = target && document.getElementById(target);
        if (sec) jump(sec); else scroller.scrollTop = 0;
      });
    };
    const close = () => {
      awardModal.classList.remove('is-active');
      document.body.style.overflow = '';
    };
    document.querySelectorAll('[data-open="award-modal"]').forEach(b => b.addEventListener('click', open));
    awardModal.querySelector('.greeting-modal-close').addEventListener('click', close);
    awardModal.addEventListener('click', (e) => { if (e.target === awardModal) close(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && awardModal.classList.contains('is-active')) close();
    });
  }

  // ==========================================
  // 単会一覧（data/units.json から地協名簿順に生成）
  // ==========================================
  const groupsEl = document.getElementById('activity-groups');
  if (groupsEl) {
    const el = (tag, cls, text) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    };
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    Promise.all([
      fetch('data/units.json').then(r => r.json()),
      fetch('data/map.json').then(r => r.json())
    ]).then(([units, mapData]) => {
      const groups = [];
      units.forEach((u) => {
        let g = groups.find(x => x.key === u.chikyo);
        if (!g) { g = { key: u.chikyo, name: u.chikyoName, cards: [] }; groups.push(g); }
        let c = g.cards.find(x => x.name === u.shokokai);
        if (!c) { c = { name: u.shokokai, units: [] }; g.cards.push(c); }
        c.units.push(u);
      });

      const chipRow = document.getElementById('chikyo-filter');
      groups.forEach((g) => {
        const section = el('div', 'activity-group');
        section.dataset.chikyo = g.key;
        const title = el('h3', 'activity-group-title', g.name);
        title.appendChild(el('span', 'activity-group-count', g.cards.length + '単会'));
        section.appendChild(title);

        const grid = el('div', 'activity-grid');
        g.cards.forEach((c) => {
          const card = el('div', 'activity-card');
          card.dataset.shokokai = c.name;
          card.appendChild(el('h4', 'activity-card-name', c.name));
          const tiles = el('div', 'activity-tiles');
          c.units.forEach((u) => {
            const tile = el('a', 'activity-tile activity-tile--' + u.type);
            tile.href = 'unit.html?id=' + encodeURIComponent(u.id);
            if (u.thumb) {
              const img = el('img');
              img.src = u.thumb;
              img.alt = u.name;
              img.loading = 'lazy';
              tile.appendChild(img);
            }
            tile.appendChild(el('span', 'activity-tile-label', u.type === 'youth' ? '青年部' : '女性部'));
            tiles.appendChild(tile);
          });
          card.appendChild(tiles);
          grid.appendChild(card);
          cardObserver.observe(card);
        });
        section.appendChild(grid);
        groupsEl.appendChild(section);

        const chip = el('button', 'chikyo-chip', g.name.replace('地域協議会', ''));
        chip.type = 'button';
        chip.dataset.chikyo = g.key;
        chipRow.appendChild(chip);
      });

      // ---------- 地協マップ ----------
      const SVG_NS = 'http://www.w3.org/2000/svg';
      const ROMAN = { geinan: 'GEINAN', geihoku: 'GEIHOKU', chuo: 'CHUOH', binan: 'BINAN', bihoku: 'BIHOKU' };
      const HINT = '地図の地域を押すと、その地協に切り替わります';
      const mapPanel = document.getElementById('chikyo-map');
      const mapSvg = document.getElementById('chikyo-map-svg');
      const mapName = document.getElementById('chikyo-map-name');
      const mapRoman = document.getElementById('chikyo-map-roman');
      const mapUnits = document.getElementById('chikyo-map-units');
      const mapHint = document.getElementById('chikyo-map-hint');
      let current = null;

      mapSvg.setAttribute('viewBox', mapData.viewBox);
      mapHint.textContent = HINT;
      const land = document.createElementNS(SVG_NS, 'path');
      land.setAttribute('d', mapData.land);
      land.setAttribute('class', 'map-land');
      mapSvg.appendChild(land);
      const regions = {};
      mapData.regions.slice().sort((a, b) => a.cx - b.cx).forEach((r, i) => {
        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('d', r.d);
        path.setAttribute('class', 'map-region');
        path.style.setProperty('--i', i);
        path.dataset.chikyo = r.chikyo;
        path.dataset.unit = r.unit;
        mapSvg.appendChild(path);
        regions[r.unit + '商工会'] = path;
      });

      const goToCard = (name) => {
        const card = [...groupsEl.querySelectorAll('.activity-card')].find(c => c.dataset.shokokai === name);
        if (!card) return;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('is-flash');
        setTimeout(() => card.classList.remove('is-flash'), 1600);
      };
      const hover = (name, on) => {
        if (regions[name]) regions[name].classList.toggle('is-hover', on);
        mapHint.textContent = on ? name : HINT;
        mapHint.classList.toggle('is-unit', on);
      };

      const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
      const chikyoBtn = document.querySelector('.filter-btn[data-filter="chikyo"]');
      const show = (key) => {
        current = key;
        groupsEl.querySelectorAll('.activity-group').forEach((s) => {
          s.style.display = (!key || s.dataset.chikyo === key) ? '' : 'none';
        });
        chipRow.querySelectorAll('.chikyo-chip').forEach((c) => {
          c.classList.toggle('is-active', c.dataset.chikyo === key);
        });
        const g = groups.find(x => x.key === key);
        Object.values(regions).forEach(p => p.classList.remove('is-active'));
        mapUnits.textContent = '';
        mapName.textContent = g ? g.name : '';
        mapRoman.textContent = g ? ROMAN[g.key] : '';
        if (!g) return;
        [mapName, mapRoman].forEach((n) => { n.classList.remove('is-in'); void n.offsetWidth; n.classList.add('is-in'); });
        g.cards.forEach((c, j) => {
          const region = regions[c.name];
          if (region) {
            region.style.setProperty('--j', j);
            region.classList.add('is-active');
          }
          const li = el('li');
          const btn = el('button', 'chikyo-map-unit', c.name.replace('商工会', ''));
          btn.type = 'button';
          btn.style.setProperty('--j', j);
          btn.addEventListener('mouseenter', () => hover(c.name, true));
          btn.addEventListener('mouseleave', () => hover(c.name, false));
          btn.addEventListener('focus', () => hover(c.name, true));
          btn.addEventListener('blur', () => hover(c.name, false));
          btn.addEventListener('click', () => goToCard(c.name));
          li.appendChild(btn);
          mapUnits.appendChild(li);
        });
      };

      mapSvg.addEventListener('mouseover', (e) => {
        const r = e.target.closest('.map-region');
        if (r) hover(r.dataset.unit + '商工会', true);
      });
      mapSvg.addEventListener('mouseout', (e) => {
        const r = e.target.closest('.map-region');
        if (r) hover(r.dataset.unit + '商工会', false);
      });
      mapSvg.addEventListener('click', (e) => {
        const r = e.target.closest('.map-region');
        if (!r) return;
        if (r.dataset.chikyo !== current) show(r.dataset.chikyo);
        else goToCard(r.dataset.unit + '商工会');
      });

      allBtn.addEventListener('click', () => {
        allBtn.classList.add('is-active');
        chikyoBtn.classList.remove('is-active');
        chikyoBtn.setAttribute('aria-expanded', 'false');
        chipRow.classList.remove('is-open');
        mapPanel.classList.remove('is-open');
        show(null);
      });
      chikyoBtn.addEventListener('click', () => {
        chikyoBtn.classList.add('is-active');
        allBtn.classList.remove('is-active');
        chikyoBtn.setAttribute('aria-expanded', 'true');
        chipRow.classList.add('is-open');
        mapPanel.classList.add('is-open');
        mapSvg.classList.add('is-revealed');
        if (!current) show(groups[0].key);
      });
      chipRow.addEventListener('click', (e) => {
        const chip = e.target.closest('.chikyo-chip');
        if (chip) show(chip.dataset.chikyo);
      });
    });
  }

  // ==========================================
  // Members Chart Bar Animation
  // ==========================================
  const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bars = entry.target.querySelectorAll('.chart-bar');
        bars.forEach((bar, i) => {
          setTimeout(() => bar.classList.add('is-grown'), i * 120);
        });
        chartObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.chart-container:not([hidden])').forEach(c => chartObserver.observe(c));

  // ==========================================
  // Chart Tabs
  // ==========================================
  document.querySelectorAll('.chart-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const target = tab.dataset.chart;
      document.querySelectorAll('.chart-container').forEach(container => {
        const isTarget = container.id === 'chart-' + target;
        container.hidden = !isTarget;
        if (isTarget) {
          container.querySelectorAll('.chart-bar').forEach(bar => bar.classList.remove('is-grown'));
          setTimeout(() => {
            container.querySelectorAll('.chart-bar').forEach((bar, i) => {
              setTimeout(() => bar.classList.add('is-grown'), i * 120);
            });
          }, 50);
        }
      });
    });
  });

  // ==========================================
  // Photo Caption (tap toggle for mobile)
  // ==========================================
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice) {
    document.querySelectorAll('.unit-photo').forEach(photo => {
      photo.addEventListener('click', (e) => {
        // 他の開いているキャプションを閉じる
        document.querySelectorAll('.unit-photo.caption-active').forEach(p => {
          if (p !== photo) p.classList.remove('caption-active');
        });
        photo.classList.toggle('caption-active');
      });
    });

    // エリア外タップで閉じる
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.unit-photo')) {
        document.querySelectorAll('.unit-photo.caption-active').forEach(p => {
          p.classList.remove('caption-active');
        });
      }
    });
  }

  // ==========================================
  // Header Background on Scroll
  // ==========================================
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        header.style.background = 'rgba(27, 42, 74, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.15)';
      } else {
        header.style.background = 'rgba(27, 42, 74, 0.95)';
        header.style.boxShadow = 'none';
      }
    });
  }

  // ==========================================
  // 挨拶モーダル
  // ==========================================
  const modal = document.getElementById('greeting-modal');
  if (modal) {
    const modalBody = modal.querySelector('.greeting-modal-body');
    const modalName = modal.querySelector('.greeting-modal-name');
    const modalDiv = modal.querySelector('.greeting-modal-division');
    const modalClose = modal.querySelector('.greeting-modal-close');

    // 開く
    document.querySelectorAll('.greeting-link[data-modal]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const sourceId = link.dataset.modal;
        const source = document.getElementById(sourceId);
        if (!source) return;

        // カードから情報を取得
        const card = link.closest('.greeting-card');
        modalName.textContent = card.querySelector('.greeting-name').textContent;
        modalDiv.textContent = card.querySelector('.greeting-division').textContent;
        const photo = card.querySelector('.greeting-photo img');
        modal.querySelector('.greeting-modal-photo').innerHTML = photo ? photo.outerHTML : '写真';

        // モーダルにタイプクラスを設定
        modal.querySelector('.greeting-modal').className = 'greeting-modal';
        if (card.classList.contains('greeting-card--youth')) {
          modal.querySelector('.greeting-modal').classList.add('greeting-modal--youth');
        } else {
          modal.querySelector('.greeting-modal').classList.add('greeting-modal--women');
        }

        // 全文をコピー
        modalBody.innerHTML = source.innerHTML;

        document.body.style.overflow = 'hidden';
        modal.classList.add('is-active');
      });
    });

    // 閉じる
    function closeModal() {
      modal.classList.remove('is-active');
      document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-active')) closeModal();
    });
  }

});
