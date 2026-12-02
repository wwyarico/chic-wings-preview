/* CHIC WINGS — Pure Product Mega-Menus + Separated About / Factories / Certificates Navigation */
(function () {
  const STORAGE = {
    lang: 'cw_lang_v1',
    cart: 'cw_cart_v1',
    user: 'cw_user_v1',
    wishlist: 'cw_wish_v1',
    orders: 'cw_orders_v1'
  };

  const memStore = {};
  const safeStore = {
    get(key) {
      try { return window.localStorage.getItem(key); }
      catch { return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : null; }
    },
    set(key, val) {
      memStore[key] = String(val);
      try { window.localStorage.setItem(key, String(val)); } catch {}
    },
    remove(key) {
      delete memStore[key];
      try { window.localStorage.removeItem(key); } catch {}
    }
  };

  const I18N = {
    en: {
      home: 'Home',
      allProducts: 'All Styles',
      lingerie: 'Lingerie',
      underwear: 'Underwear',
      bondedShape: 'Bonded & Shapewear',
      sleepwear: 'Sleepwear',
      activeSwim: 'Swim & Active',
      about: 'About',
      factories: 'Factories',
      certificates: 'Certificates',
      journal: 'Journal',
      contact: 'Contact',
      tradeEnquiries: 'Trade Enquiries',
      search: 'Search',
      searchPlaceholder: 'Search by style name, SKU (e.g. CW-3310LUS) or category...',
      account: 'Account',
      signIn: 'Sign In',
      bag: 'Bag',
      sampleBag: 'Sample Bag',
      emptyBag: 'Your sample bag is currently empty.',
      browseCatalog: 'Explore Collection',
      subtotal: 'Sample Subtotal',
      shippingNote: 'Final sample prices and freight are subject to quotation.',
      viewBag: 'View Full Bag',
      checkout: 'Proceed to Checkout',
      remove: 'Remove',
      quickAdd: 'Quick Add Sample',
      addedToBag: 'Added to your sample bag',
      moqLabel: 'MOQ',
      footerAbout: 'Intimate apparel development & OEM/ODM manufacturing across Xiamen, Hunan and Chattogram since 2002.',
      footerCatalog: 'Catalog',
      footerCompany: 'Company',
      footerService: 'Buyer Services',
      footerAboutUs: 'About Chic Wings',
      footerFactories: 'Our 3 Factories',
      footerCerts: 'Certificates Gallery',
      footerSourcing: 'Sourcing Guide',
      footerAccount: 'Buyer Account',
      footerCart: 'Sample Bag',
      footerCheckout: 'Checkout & Payment',
      footerRights: 'XiaMen Chic Wings Innovation Co.ltd · All rights reserved.'
    },
    zh: {
      home: '首页',
      allProducts: '全部款式',
      lingerie: '时尚内衣',
      underwear: '日常内裤',
      bondedShape: '贴合与塑身',
      sleepwear: '睡衣家居',
      activeSwim: '泳装与运动',
      about: '关于我们',
      factories: '三大工厂',
      certificates: '资质证书',
      journal: '品牌日志',
      contact: '联系询盘',
      tradeEnquiries: '贸易询盘',
      search: '搜索',
      searchPlaceholder: '搜索款式名称、款号（如 CW-3310LUS）或品类...',
      account: '我的账户',
      signIn: '登录 / 注册',
      bag: '购物袋',
      sampleBag: '样衣购物袋',
      emptyBag: '您的样衣购物袋目前为空。',
      browseCatalog: '浏览产品中心',
      subtotal: '样衣小计',
      shippingNote: '最终样衣价格及国际运费由业务团队确认。',
      viewBag: '查看购物袋',
      checkout: '前往结算支付',
      remove: '移除',
      quickAdd: '快速加入样衣袋',
      addedToBag: '已加入样衣购物袋',
      moqLabel: '起订量',
      footerAbout: '始于 2002 年，专注内衣与贴身服饰研发及 OEM/ODM 制造，布局厦门、湖南与孟加拉三大厂区。',
      footerCatalog: '产品目录',
      footerCompany: '公司与制造',
      footerService: '买家服务',
      footerAboutUs: '关于华翼轻纺',
      footerFactories: '三大生产基地',
      footerCerts: '国际资质证书',
      footerSourcing: '采购与打样指南',
      footerAccount: '会员登录 / 账户',
      footerCart: '样衣购物袋',
      footerCheckout: '结算与支付',
      footerRights: 'XiaMen Chic Wings Innovation Co.ltd 版权所有'
    }
  };

  // Local previews may isolate storage per file. Use the language in the link
  // when present, then the saved preference for visits without an explicit language.
  const linkedLang = new URLSearchParams(location.search).get('lang');
  let language = linkedLang === 'zh' || linkedLang === 'en'
    ? linkedLang : safeStore.get(STORAGE.lang) === 'zh' ? 'zh' : 'en';
  if (linkedLang === language) safeStore.set(STORAGE.lang, language);
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';

  function getLang() { return language; }

  function pageURL(href) {
    const url = new URL(href, location.href);
    url.searchParams.set('lang', language);
    if (url.pathname.endsWith('/chantelle.html')) url.searchParams.set('v', 'english-cover');
    return url.href;
  }

  function carryLinkLanguage(event) {
    const link = event.target.closest?.('a[href]');
    if (!link || link.hasAttribute('download')) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    const url = new URL(href, location.href);
    if (url.protocol === location.protocol && url.pathname.endsWith('.html') &&
        new URL('.', url).href === new URL('.', location.href).href) {
      link.href = pageURL(href);
    }
  }
  for (const event of ['click', 'auxclick', 'contextmenu', 'dragstart']) {
    document.addEventListener(event, carryLinkLanguage, true);
  }

  function setLang(lang) {
    language = lang === 'zh' ? 'zh' : 'en';
    safeStore.set(STORAGE.lang, language);
    const url = pageURL(location.href);
    try { history.replaceState(history.state, '', url); }
    catch {
      // Some browsers restrict same-document query changes on file: URLs.
      location.replace(url);
      return;
    }
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    applyPageI18n();
    renderShell();
    try { window.dispatchEvent(new CustomEvent('cw:langchange', { detail: { lang: getLang() } })); } catch {}
  }
  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function getCart() {
    try { return JSON.parse(safeStore.get(STORAGE.cart) || '[]'); } catch { return []; }
  }
  function saveCart(items) {
    safeStore.set(STORAGE.cart, JSON.stringify(items));
    updateCartUI();
    try { window.dispatchEvent(new CustomEvent('cw:cartchange', { detail: { items } })); } catch {}
  }
  function addToCart(productId, options) {
    if (!window.CW_DATA) return;
    const prod = window.CW_DATA.products.find(p => p.id === productId);
    if (!prod) return;
    const opts = options || {};
    const color = opts.color || (prod.colors[0] ? prod.colors[0].nameEn : 'Default');
    const size = opts.size || (prod.sizes[1] || prod.sizes[0] || 'M');
    const qty = Math.max(1, parseInt(opts.qty || 1, 10));
    const cart = getCart();
    const key = `${productId}__${color}__${size}`;
    const existing = cart.find(i => i.key === key);
    if (existing) existing.qty += qty;
    else cart.push({ key, productId, color, size, qty });
    saveCart(cart);
    toast(t('addedToBag'));
    if (opts.openDrawer !== false) openCartDrawer();
  }
  function updateCartQty(key, delta) {
    let cart = getCart();
    const item = cart.find(i => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.key !== key);
    saveCart(cart);
  }
  function removeCartItem(key) {
    saveCart(getCart().filter(i => i.key !== key));
  }

  function getUser() {
    try { return JSON.parse(safeStore.get(STORAGE.user) || 'null'); } catch { return null; }
  }
  function setUser(u) {
    if (u) safeStore.set(STORAGE.user, JSON.stringify(u));
    else safeStore.remove(STORAGE.user);
    renderShell();
  }
  function getWishlist() {
    try { return JSON.parse(safeStore.get(STORAGE.wishlist) || '[]'); } catch { return []; }
  }
  function toggleWishlist(productId) {
    let list = getWishlist();
    if (list.includes(productId)) list = list.filter(id => id !== productId);
    else list.push(productId);
    safeStore.set(STORAGE.wishlist, JSON.stringify(list));
    return list.includes(productId);
  }
  function getOrders() {
    try { return JSON.parse(safeStore.get(STORAGE.orders) || '[]'); } catch { return []; }
  }
  function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    safeStore.set(STORAGE.orders, JSON.stringify(orders));
  }

  function toast(msg) {
    let el = document.getElementById('cw-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cw-toast';
      el.className = 'cw-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function productCardHTML(p) {
    const lang = getLang();
    const name = lang === 'zh' ? p.nameZh : p.nameEn;
    const shortDesc = lang === 'zh' ? p.shortZh : p.shortEn;
    const mainImg = p.images[0];
    const altImg = p.images[1] || '';
    const swatches = (p.colors || []).slice(0, 4).map(c =>
      `<span class="swatch-dot" style="background:${c.hex}" title="${lang === 'zh' ? c.nameZh : c.nameEn}"></span>`
    ).join('');
    return `
      <figure class="product-card" data-id="${p.id}">
        <div class="card-photo">
          <a class="card-link" href="product.html?id=${p.id}" aria-label="${name}">
            <span class="card-sku">${p.sku}</span>
            <img class="main-img ${altImg ? 'has-alt' : ''}" src="${mainImg}" alt="${name}" loading="lazy">
            ${altImg ? `<img class="alt-img" src="${altImg}" alt="" loading="lazy">` : ''}
          </a>
          <button type="button" class="card-quick-add" data-quick-add="${p.id}">${t('quickAdd')} · $${p.samplePrice}</button>
        </div>
        <figcaption>
          <div class="card-title-row">
            <h3><a class="card-link" href="product.html?id=${p.id}">${name}</a></h3>
            <span class="card-price">$${p.samplePrice}</span>
          </div>
          <p>${shortDesc}</p>
          <div class="card-meta">
            <div class="swatch-row">${swatches}</div>
            <span class="moq-pill">${t('moqLabel')} ${p.moqChina.toLocaleString()}+</span>
          </div>
        </figcaption>
      </figure>
    `;
  }

  function applyPageI18n() {
    const lang = getLang();
    document.querySelectorAll('[data-en][data-zh]').forEach(el => {
      // Older cached homepages included translations on the English cover lines.
      if (el.matches('.hero-copy > h1, .hero-copy > .tag')) {
        el.lang = 'en';
        el.translate = false;
      }
      const val = el.getAttribute(lang === 'zh' && el.translate ? 'data-zh' : 'data-en');
      if (el.hasAttribute('data-html')) el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll('[data-placeholder-en][data-placeholder-zh]').forEach(el => {
      el.placeholder = lang === 'zh' ? el.getAttribute('data-placeholder-zh') : el.getAttribute('data-placeholder-en');
    });
  }

  function openBackdrop() {
    const bd = document.getElementById('cw-backdrop');
    if (bd) bd.classList.add('open');
  }
  function closeAllOverlays() {
    ['cw-backdrop', 'cw-cart-drawer', 'cw-mobile-drawer', 'cw-search-overlay', 'cw-mega-menu'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('open');
    });
    document.querySelectorAll('.main-nav [data-mega]').forEach(a => a.classList.remove('mega-active'));
  }
  function openCartDrawer() {
    closeAllOverlays();
    updateCartUI();
    openBackdrop();
    const dr = document.getElementById('cw-cart-drawer');
    if (dr) dr.classList.add('open');
  }

  function updateCartUI() {
    const cart = getCart();
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const badge = document.getElementById('cw-bag-badge');
    if (badge) {
      badge.textContent = totalQty;
      badge.classList.toggle('empty', totalQty === 0);
    }
    const body = document.getElementById('cw-cart-body');
    const foot = document.getElementById('cw-cart-foot');
    if (!body || !foot || !window.CW_DATA) return;
    if (cart.length === 0) {
      body.innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--ink-muted)"><p style="margin-bottom:18px">${t('emptyBag')}</p><a class="btn-secondary" href="catalog.html">${t('browseCatalog')}</a></div>`;
      foot.innerHTML = '';
      return;
    }
    const lang = getLang();
    let subtotal = 0;
    body.innerHTML = cart.map(item => {
      const p = window.CW_DATA.products.find(x => x.id === item.productId);
      if (!p) return '';
      subtotal += p.samplePrice * item.qty;
      const name = lang === 'zh' ? p.nameZh : p.nameEn;
      return `
        <div class="cart-item">
          <div class="cart-item-img"><img src="${p.images[0]}" alt="${name}"></div>
          <div>
            <h4><a href="product.html?id=${p.id}" style="text-decoration:none">${name}</a></h4>
            <div class="cart-item-sub">${p.sku} · ${item.color} · ${item.size}</div>
            <div class="cart-item-controls">
              <div class="qty-box">
                <button type="button" data-qty-minus="${item.key}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-plus="${item.key}">+</button>
              </div>
              <div style="display:flex;align-items:center;gap:12px">
                <strong>$${p.samplePrice * item.qty}</strong>
                <button type="button" class="remove-btn" data-remove-key="${item.key}">${t('remove')}</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
    foot.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px">
        <span style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-muted)">${t('subtotal')}</span>
        <strong style="font-family:var(--serif);font-size:26px">$${subtotal}</strong>
      </div>
      <p style="font-size:12px;color:var(--ink-soft);margin-bottom:16px">${t('shippingNote')}</p>
      <div style="display:grid;gap:8px">
        <a class="btn-primary" href="checkout.html" style="width:100%">${t('checkout')}</a>
        <a class="btn-secondary" href="cart.html" style="width:100%">${t('viewBag')}</a>
      </div>
    `;
  }

  /* ─── Pure Product Mega-Menus (Zero Certificates, Zero Homepage Photos) ─── */
  function miniProductHTML(id) {
    const p = window.CW_DATA.products.find(x => x.id === id);
    if (!p) return '';
    const lang = getLang();
    return `
      <a class="mega-mini-card" href="product.html?id=${p.id}">
        <img src="${p.images[0]}" alt="">
        <div>
          <strong>${lang === 'zh' ? p.nameZh : p.nameEn}</strong>
          <span>${p.sku} · $${p.samplePrice}</span>
        </div>
      </a>
    `;
  }

  function getMegaPanelHTML(key) {
    const isZh = getLang() === 'zh';
    if (key === 'lingerie') {
      return `
        <div class="mega-panel mega-panel-pure">
          <div>
            <div class="mega-heading">${isZh ? '按款式浏览' : 'By Silhouette'}</div>
            <ul class="mega-links">
              <li><a href="catalog.html?category=lingerie&sub=bra">${isZh ? '文胸' : 'Bra'}</a></li>
              <li><a href="catalog.html?category=lingerie&sub=bralette">${isZh ? '无钢圈薄款文胸' : 'Bralette'}</a></li>
              <li><a href="catalog.html?category=lingerie&sub=jumpsuit">${isZh ? '蕾丝连体衣' : 'Jumpsuit'}</a></li>
              <li><a class="mega-all" href="catalog.html?category=lingerie">${isZh ? '查看全部时尚内衣 →' : 'View All Lingerie →'}</a></li>
            </ul>
          </div>
          <div>
            <div class="mega-heading">${isZh ? '时尚内衣款式' : 'Lingerie Styles'}</div>
            <div class="mega-products">
              ${miniProductHTML('garnet-lace-bodysuit')}
              ${miniProductHTML('leopard-lace-set')}
              ${miniProductHTML('noir-dot-triangle-set')}
            </div>
          </div>
        </div>
      `;
    }
    if (key === 'underwear') {
      return `
        <div class="mega-panel mega-panel-pure">
          <div>
            <div class="mega-heading">${isZh ? '按适用人群' : 'By Department'}</div>
            <ul class="mega-links">
              <li><a href="catalog.html?category=underwear&sub=mens-underwear">${isZh ? "男士内衣" : "Men's Underwear"}</a></li>
              <li><a href="catalog.html?category=underwear&sub=womens-underwear">${isZh ? "女士内衣" : "Women's Underwear"}</a></li>
              <li><a href="catalog.html?category=underwear&sub=kids-underwear">${isZh ? "童装内衣" : "Kids' Underwear"}</a></li>
              <li><a class="mega-all" href="catalog.html?category=underwear">${isZh ? '查看全部日常内裤 →' : 'View All Underwear →'}</a></li>
            </ul>
          </div>
          <div>
            <div class="mega-heading">${isZh ? '日常内裤款式' : 'Underwear Styles'}</div>
            <div class="mega-products">
              ${miniProductHTML('mens-modal-boxer-brief')}
              ${miniProductHTML('everyday-womens-brief')}
            </div>
          </div>
        </div>
      `;
    }
    if (key === 'bonded') {
      return `
        <div class="mega-panel mega-panel-pure">
          <div>
            <div class="mega-heading">${isZh ? '品类目录' : 'Categories'}</div>
            <ul class="mega-links">
              <li><a href="catalog.html?category=bonded">${isZh ? '无痕贴合' : 'Bonded Seamless'}</a></li>
              <li><a href="catalog.html?category=shapewear">${isZh ? '塑身美体' : 'Shapewear'}</a></li>
              <li><a class="mega-all" href="catalog.html">${isZh ? '浏览全部目录 →' : 'View Full Catalog →'}</a></li>
            </ul>
          </div>
          <div>
            <div class="mega-heading">${isZh ? '无痕与塑身款式' : 'Bonded & Shapewear Styles'}</div>
            <div class="mega-products">
              ${miniProductHTML('bonded-second-skin-brief')}
              ${miniProductHTML('sculpt-high-waist-shaper')}
            </div>
          </div>
        </div>
      `;
    }
    if (key === 'sleepwear') {
      return `
        <div class="mega-panel mega-panel-pure">
          <div>
            <div class="mega-heading">${isZh ? '睡衣与家居服' : 'Sleep & Lounge'}</div>
            <ul class="mega-links">
              <li><a href="catalog.html?category=sleepwear">${isZh ? '莫代尔蕾丝吊带' : 'Modal Lace Camisoles'}</a></li>
              <li><a href="catalog.html?category=sleepwear">${isZh ? '居家两件套睡衣' : 'Soft Loungewear Sets'}</a></li>
              <li><a class="mega-all" href="catalog.html?category=sleepwear">${isZh ? '查看全部睡衣系列 →' : 'View All Sleepwear →'}</a></li>
            </ul>
          </div>
          <div>
            <div class="mega-heading">${isZh ? '睡衣款式' : 'Sleepwear Style'}</div>
            <div class="mega-products">
              ${miniProductHTML('oatmeal-lace-camisole')}
            </div>
          </div>
        </div>
      `;
    }
    if (key === 'swim') {
      return `
        <div class="mega-panel mega-panel-pure">
          <div>
            <div class="mega-heading">${isZh ? '泳装与运动' : 'Swim & Active'}</div>
            <ul class="mega-links">
              <li><a href="catalog.html?category=swimwear">${isZh ? '度假泳装' : 'Swimwear'}</a></li>
              <li><a href="catalog.html?category=activewear">${isZh ? '运动内衣' : 'Activewear'}</a></li>
              <li><a class="mega-all" href="catalog.html?category=swimwear">${isZh ? '浏览泳装与运动系列 →' : 'Explore Swim & Active →'}</a></li>
            </ul>
          </div>
          <div>
            <div class="mega-heading">${isZh ? '泳装与运动款式' : 'Swim & Active Styles'}</div>
            <div class="mega-products">
              ${miniProductHTML('primrose-ring-set')}
              ${miniProductHTML('citron-criss-cross-sports-bra')}
            </div>
          </div>
        </div>
      `;
    }
    return '';
  }

  function renderShell() {
    if (!window.CW_DATA) return;
    const lang = getLang();
    const user = getUser();
    let page = 'chantelle.html';
    try { page = (location.pathname.split('/').pop() || 'chantelle.html').toLowerCase(); } catch {}
    if (page === 'index.html') page = 'chantelle.html';
    let searchStr = '';
    try { searchStr = location.search || ''; } catch {}
    const cats = window.CW_DATA.categories;

    const fromSite = document.referrer && new URL('.', document.referrer).href === new URL('.', location.href).href;
    const hasPrevious = Boolean(fromSite && history.length > 1);
    const parentPage = page === 'product.html' ? 'catalog.html' : page === 'checkout.html' ? 'cart.html'
      : page === 'blog.html' && new URLSearchParams(searchStr).has('post') ? 'blog.html' : 'chantelle.html';
    const backLabel = lang === 'zh' ? '返回' : 'Back';
    const headerMount = document.getElementById('cw-header');
    if (headerMount) {
      headerMount.innerHTML = `
        <header class="site-header">
          <div class="mast">
            <div class="mast-left">
              <button type="button" class="util-btn site-back" id="cw-back" aria-label="${backLabel}" ${!hasPrevious && page === 'chantelle.html' ? 'disabled' : ''}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="m12 5-7 7 7 7M5 12h15"/></svg>
                <span class="util-label">${backLabel}</span>
              </button>
              <button type="button" class="mobile-menu-btn" id="cw-mobile-open" aria-label="Menu">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
              </button>
              <a class="brand" href="chantelle.html" aria-label="CHIC WINGS Home">
                <img class="wing" src="assets/brand/wing.svg" alt="">
                <img class="wordmark" src="assets/chic-wings.png" alt="CHIC WINGS">
              </a>
            </div>
            <div class="mast-actions">
              <button type="button" class="util-btn" id="cw-search-open" aria-label="${t('search')}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
                <span class="util-label">${t('search')}</span>
              </button>
              <button type="button" class="util-btn lang-toggle" id="cw-lang-btn">${lang === 'en' ? '中文' : 'EN'}</button>
              <a class="util-btn" href="account.html">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-4 5-6 8-6s6.4 2 8 6"/></svg>
                <span class="util-label">${user ? user.name.split(' ')[0] : t('signIn')}</span>
              </a>
              <button type="button" class="util-btn" id="cw-bag-open" aria-label="${t('bag')}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>
                <span class="util-label">${t('bag')}</span>
                <span class="bag-badge empty" id="cw-bag-badge">0</span>
              </button>
            </div>
          </div>
          <nav class="main-nav" id="cw-main-nav" aria-label="Main navigation">
            <a href="chantelle.html" class="${page === 'chantelle.html' ? 'active' : ''}">${t('home')}</a>
            <a href="catalog.html?category=lingerie" data-mega="lingerie" class="${searchStr.includes('lingerie') ? 'active' : ''}">${t('lingerie')}</a>
            <a href="catalog.html?category=underwear" data-mega="underwear" class="${searchStr.includes('underwear') ? 'active' : ''}">${t('underwear')}</a>
            <a href="catalog.html?category=bonded" data-mega="bonded" class="${searchStr.includes('bonded') || searchStr.includes('shapewear') ? 'active' : ''}">${t('bondedShape')}</a>
            <a href="catalog.html?category=sleepwear" data-mega="sleepwear" class="${searchStr.includes('sleepwear') ? 'active' : ''}">${t('sleepwear')}</a>
            <a href="catalog.html?category=swimwear" data-mega="swim" class="${searchStr.includes('swimwear') || searchStr.includes('activewear') ? 'active' : ''}">${t('activeSwim')}</a>
            <span class="nav-divider" aria-hidden="true"></span>
            <a href="about.html" class="${page === 'about.html' ? 'active' : ''}">${t('about')}</a>
            <a href="factories.html" class="${page === 'factories.html' ? 'active' : ''}">${t('factories')}</a>
            <a href="certificates.html" class="${page === 'certificates.html' ? 'active' : ''}">${t('certificates')}</a>
            <a href="blog.html" class="${page === 'blog.html' ? 'active' : ''}">${t('journal')}</a>
            <a href="contact.html" class="nav-right-link ${page === 'contact.html' ? 'active' : ''}">${t('tradeEnquiries')}</a>
            <div class="mega-menu" id="cw-mega-menu"></div>
          </nav>
        </header>
      `;
    }

    const footerMount = document.getElementById('cw-footer');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer" id="trade">
          <div class="footer-grid">
            <div class="footer-brand">
              <a class="brand" href="chantelle.html">
                <img class="wing" src="assets/brand/wing.svg" alt="">
                <img class="wordmark" src="assets/chic-wings.png" alt="CHIC WINGS" style="width:152px">
              </a>
              <p>${t('footerAbout')}</p>
              <div style="margin-top:18px;display:grid;gap:6px;font-size:13.5px">
                <a href="mailto:zoe.chen@chic-wings.com">zoe.chen@chic-wings.com</a>
                <a href="https://wa.me/8613774668116" target="_blank" rel="noopener">WhatsApp +86 13774668116</a>
                <a href="https://www.linkedin.com/company/chic-wings-lingerie-fashion-accessories/home/" target="_blank" rel="noopener">LinkedIn · Chic Wings Intimate</a>
              </div>
            </div>
            <div class="footer-col">
              <h4>${t('footerCatalog')}</h4>
              <ul>
                ${cats.map(c => `<li><a href="catalog.html?category=${c.id}">${lang === 'zh' ? c.zh : c.en}</a></li>`).join('')}
              </ul>
            </div>
            <div class="footer-col">
              <h4>${t('footerCompany')}</h4>
              <ul>
                <li><a href="about.html">${t('footerAboutUs')}</a></li>
                <li><a href="factories.html">${t('footerFactories')}</a></li>
                <li><a href="certificates.html">${t('footerCerts')}</a></li>
                <li><a href="chantelle.html#sourcing">${t('footerSourcing')}</a></li>
                <li><a href="blog.html">${t('journal')}</a></li>
                <li><a href="contact.html">${t('contact')}</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>${t('footerService')}</h4>
              <ul>
                <li><a href="account.html">${t('footerAccount')}</a></li>
                <li><a href="cart.html">${t('footerCart')}</a></li>
                <li><a href="checkout.html">${t('footerCheckout')}</a></li>
                <li><a href="catalog.html">${t('allProducts')}</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>${t('footerRights')}</span>
            <span>Xiamen · Hunan · Chattogram (CEPZ)</span>
          </div>
        </footer>
      `;
    }

    if (!document.getElementById('cw-backdrop')) {
      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <div class="drawer-backdrop" id="cw-backdrop"></div>
        <aside class="drawer" id="cw-cart-drawer" aria-label="Sample Bag">
          <div class="drawer-head">
            <h3 id="cw-cart-title">${t('sampleBag')}</h3>
            <button type="button" class="icon-close" data-close-overlay aria-label="Close">×</button>
          </div>
          <div class="drawer-body" id="cw-cart-body"></div>
          <div class="drawer-foot" id="cw-cart-foot"></div>
        </aside>
        <aside class="drawer left" id="cw-mobile-drawer" aria-label="Mobile Navigation">
          <div class="drawer-head">
            <span class="brand"><img class="wing" src="assets/brand/wing.svg" alt=""><img class="wordmark" src="assets/chic-wings.png" alt="CHIC WINGS" style="width:128px"></span>
            <button type="button" class="icon-close" data-close-overlay aria-label="Close">×</button>
          </div>
          <div class="drawer-body" id="cw-mobile-nav-body"></div>
        </aside>
        <div class="search-bar-overlay" id="cw-search-overlay">
          <div class="search-input-row">
            <input type="search" id="cw-search-input" placeholder="${t('searchPlaceholder')}" autocomplete="off">
            <button type="button" class="icon-close" data-close-overlay aria-label="Close">×</button>
          </div>
          <div class="search-results" id="cw-search-results"></div>
        </div>
      `;
      document.body.appendChild(wrap);
    } else {
      const ct = document.getElementById('cw-cart-title');
      if (ct) ct.textContent = t('sampleBag');
      const si = document.getElementById('cw-search-input');
      if (si) si.placeholder = t('searchPlaceholder');
    }

    const mBody = document.getElementById('cw-mobile-nav-body');
    if (mBody) {
      mBody.innerHTML = `
        <button type="button" class="drawer-language" id="cw-mobile-lang">
          <span>${lang === 'en' ? 'Language' : '语言'}</span>
          <strong lang="${lang === 'en' ? 'zh-CN' : 'en'}">${lang === 'en' ? '中文' : 'English'}</strong>
        </button>
        <ul style="display:grid;gap:14px;font-size:16px">
          <li><a href="chantelle.html" style="font-family:var(--serif);font-size:24px;text-decoration:none">${t('home')}</a></li>
          <li><a href="catalog.html" style="font-family:var(--serif);font-size:22px;text-decoration:none">${t('allProducts')}</a></li>
          ${cats.map(c => `
            <li style="padding-left:10px">
              <a href="catalog.html?category=${c.id}" style="text-decoration:none;font-weight:500">${lang === 'zh' ? c.zh : c.en}</a>
              ${c.subs.length ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">${c.subs.map(s => `<a href="catalog.html?category=${c.id}&sub=${s.id}" style="font-size:12.5px;color:var(--ink-muted);text-decoration:none">${lang === 'zh' ? s.zh : s.en}</a>`).join(' · ')}</div>` : ''}
            </li>
          `).join('')}
          <li style="border-top:1px solid var(--line);padding-top:14px"><a href="about.html" style="text-decoration:none">${t('about')}</a></li>
          <li><a href="factories.html" style="text-decoration:none">${t('factories')}</a></li>
          <li><a href="certificates.html" style="text-decoration:none">${t('certificates')}</a></li>
          <li><a href="blog.html" style="text-decoration:none">${t('journal')}</a></li>
          <li><a href="contact.html" style="text-decoration:none">${t('tradeEnquiries')}</a></li>
          <li><a href="account.html" style="text-decoration:none">${t('account')}</a></li>
          <li><a href="cart.html" style="text-decoration:none">${t('sampleBag')}</a></li>
        </ul>
      `;
    }

    const back = document.getElementById('cw-back');
    if (back) back.onclick = () => {
      if (hasPrevious) history.back();
      else location.replace(pageURL(parentPage));
    };
    bindShellEvents();
    updateCartUI();
  }

  function bindShellEvents() {
    document.querySelectorAll('#cw-lang-btn, #cw-mobile-lang').forEach(button => {
      button.onclick = () => {
        setLang(getLang() === 'en' ? 'zh' : 'en');
        document.getElementById(button.id)?.focus({ preventScroll: true });
      };
    });
    const bagBtn = document.getElementById('cw-bag-open');
    if (bagBtn) bagBtn.onclick = openCartDrawer;
    const mobBtn = document.getElementById('cw-mobile-open');
    if (mobBtn) mobBtn.onclick = () => {
      closeAllOverlays();
      openBackdrop();
      const d = document.getElementById('cw-mobile-drawer');
      if (d) d.classList.add('open');
    };
    const searchBtn = document.getElementById('cw-search-open');
    if (searchBtn) searchBtn.onclick = () => {
      closeAllOverlays();
      openBackdrop();
      const overlay = document.getElementById('cw-search-overlay');
      if (overlay) overlay.classList.add('open');
      setTimeout(() => { const i = document.getElementById('cw-search-input'); if (i) i.focus(); }, 120);
    };

    const nav = document.getElementById('cw-main-nav');
    const megaMenu = document.getElementById('cw-mega-menu');
    if (nav && megaMenu) {
      let closeTimer = null;
      const openPanel = (key, linkEl) => {
        clearTimeout(closeTimer);
        megaMenu.innerHTML = getMegaPanelHTML(key);
        megaMenu.classList.add('open');
        nav.querySelectorAll('[data-mega]').forEach(a => a.classList.toggle('mega-active', a === linkEl));
      };
      const scheduleClose = () => {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => {
          megaMenu.classList.remove('open');
          nav.querySelectorAll('[data-mega]').forEach(a => a.classList.remove('mega-active'));
        }, 160);
      };

      nav.querySelectorAll('a').forEach(a => {
        const key = a.getAttribute('data-mega');
        if (key) {
          a.addEventListener('mouseenter', () => openPanel(key, a));
          a.addEventListener('focus', () => openPanel(key, a));
        } else {
          a.addEventListener('mouseenter', scheduleClose);
        }
      });
      nav.addEventListener('mouseleave', scheduleClose);
      megaMenu.addEventListener('mouseenter', () => clearTimeout(closeTimer));
      megaMenu.addEventListener('mouseleave', scheduleClose);
    }
  }

  document.addEventListener('click', (e) => {
    if (e.target.id === 'cw-backdrop' || e.target.closest('[data-close-overlay]')) {
      closeAllOverlays();
      return;
    }
    const quick = e.target.closest('[data-quick-add]');
    if (quick) {
      e.preventDefault();
      addToCart(quick.getAttribute('data-quick-add'));
      return;
    }
    const minus = e.target.closest('[data-qty-minus]');
    if (minus) { updateCartQty(minus.getAttribute('data-qty-minus'), -1); return; }
    const plus = e.target.closest('[data-qty-plus]');
    if (plus) { updateCartQty(plus.getAttribute('data-qty-plus'), 1); return; }
    const rem = e.target.closest('[data-remove-key]');
    if (rem) { removeCartItem(rem.getAttribute('data-remove-key')); return; }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id !== 'cw-search-input' || !window.CW_DATA) return;
    const q = e.target.value.trim().toLowerCase();
    const box = document.getElementById('cw-search-results');
    if (!box) return;
    if (!q) { box.innerHTML = ''; return; }
    const lang = getLang();
    const hits = window.CW_DATA.products.filter(p =>
      p.nameEn.toLowerCase().includes(q) ||
      p.nameZh.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.shortEn.toLowerCase().includes(q)
    ).slice(0, 6);
    if (!hits.length) {
      box.innerHTML = `<p style="color:var(--ink-soft);font-size:14px">${lang === 'zh' ? '未找到匹配款式' : 'No matching styles found.'}</p>`;
      return;
    }
    box.innerHTML = hits.map(p => `
      <a class="search-hit" href="product.html?id=${p.id}">
        <img src="${p.images[0]}" alt="">
        <div>
          <div style="font-family:var(--serif);font-size:17px">${lang === 'zh' ? p.nameZh : p.nameEn}</div>
          <div style="font-size:11.5px;color:var(--ink-soft)">${p.sku} · $${p.samplePrice}</div>
        </div>
      </a>
    `).join('');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  window.CW = {
    getLang, setLang, pageURL, t,
    getCart, saveCart, addToCart, updateCartQty, removeCartItem,
    getUser, setUser, getWishlist, toggleWishlist,
    getOrders, saveOrder, toast, productCardHTML, applyPageI18n, openCartDrawer
  };

  function boot() {
    document.documentElement.lang = getLang() === 'zh' ? 'zh-CN' : 'en';
    renderShell();
    applyPageI18n();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
