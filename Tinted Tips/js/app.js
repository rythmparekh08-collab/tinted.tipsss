// Tinted Tipss - Robust Interactive Application Logic
// Handcrafted with love by Krupa Solanki | Mumbai, India

(function() {
  // Safe storage helper with memory fallback (handles file:// restrictions and incognito)
  const memoryStore = {};
  const safeStorage = {
    getItem(key) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          return window.localStorage.getItem(key);
        }
      } catch (err) {
        console.warn('LocalStorage read restricted, using memory store:', err);
      }
      return memoryStore[key] || null;
    },
    setItem(key, value) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(key, value);
          return;
        }
      } catch (err) {
        console.warn('LocalStorage write restricted, using memory store:', err);
      }
      memoryStore[key] = value;
    }
  };

  const PRODUCTS = (typeof window !== 'undefined' && window.PRODUCTS) ? window.PRODUCTS : [];
  const IN_STUDIO_SERVICES = (typeof window !== 'undefined' && window.IN_STUDIO_SERVICES) ? window.IN_STUDIO_SERVICES : [];
  const INSTA_LOOKBOOK = (typeof window !== 'undefined' && window.INSTA_LOOKBOOK) ? window.INSTA_LOOKBOOK : [];
  const CLIENT_REVIEWS = (typeof window !== 'undefined' && window.CLIENT_REVIEWS) ? window.CLIENT_REVIEWS : [];
  const FAQS = (typeof window !== 'undefined' && window.FAQS) ? window.FAQS : [];

  class TintedTipssApp {
    constructor() {
      try {
        const storedCart = safeStorage.getItem('tinted_tipss_cart');
        this.cart = storedCart ? JSON.parse(storedCart) : [];
      } catch (e) {
        this.cart = [];
      }

      try {
        const storedSizes = safeStorage.getItem('tinted_tipss_sizes');
        this.userSizes = storedSizes ? JSON.parse(storedSizes) : null;
      } catch (e) {
        this.userSizes = null;
      }

      this.selectedCategory = 'all';
      this.activeQuickProduct = null;
      this.activeLookbookItem = null;
      this.uploadedImages = [];
      this.freeShippingThreshold = 1000;

      this.init();
    }

    init() {
      try { this.renderProducts(); } catch (err) { console.error('Error rendering products:', err); }
      try { this.renderServices(); } catch (err) { console.error('Error rendering services:', err); }
      try { this.renderLookbook(); } catch (err) { console.error('Error rendering lookbook:', err); }
      try { this.renderReviews(); } catch (err) { console.error('Error rendering reviews:', err); }
      try { this.renderFaqs(); } catch (err) { console.error('Error rendering faqs:', err); }
      try { this.updateCartUI(); } catch (err) { console.error('Error updating cart UI:', err); }
      try { this.setupEventListeners(); } catch (err) { console.error('Error setting event listeners:', err); }
      try { this.initSizingCalculator(); } catch (err) { console.error('Error initializing sizing calc:', err); }
      try { this.setupDatePickers(); } catch (err) { console.error('Error setting date pickers:', err); }
    }

    // Bundle Pricing Calculation:
    // 1 Pair = ₹250
    // 2 Pairs = ₹450
    // 3 Pairs = ₹700
    calculateBundlePrice(totalQuantity) {
      if (totalQuantity <= 0) return { standardTotal: 0, finalTotal: 0, discount: 0, label: '' };
      
      const standardTotal = totalQuantity * 250;
      let finalTotal = 0;
      let label = '';

      if (totalQuantity === 1) {
        finalTotal = 250;
        label = 'Single Pair (₹250)';
      } else if (totalQuantity === 2) {
        finalTotal = 450;
        label = '2 Pairs Combo (₹450 - Save ₹50!) 🎀';
      } else if (totalQuantity === 3) {
        finalTotal = 700;
        label = '3 Pairs Value Bundle (₹700 - Save ₹50!) ✨';
      } else {
        const setsOfThree = Math.floor(totalQuantity / 3);
        const remainder = totalQuantity % 3;
        finalTotal = (setsOfThree * 700) + (remainder === 2 ? 450 : remainder * 250);
        label = `${setsOfThree > 0 ? setsOfThree + 'x 3-Bundle ' : ''}${remainder > 0 ? '+ ' + remainder + ' set(s)' : ''}`;
      }

      const discount = standardTotal - finalTotal;
      return { standardTotal, finalTotal, discount, label };
    }

    /* ==========================================================================
       PRODUCTS & SHOPPING CATALOG
       ========================================================================== */
    renderProducts() {
      const grid = document.getElementById('products-grid');
      if (!grid) return;

      const filtered = this.selectedCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === this.selectedCategory);

      if (!filtered.length) {
        grid.innerHTML = '<p style="text-align:center; grid-column:1/-1; padding:2rem; color:var(--muted-text);">No nail sets found in this category.</p>';
        return;
      }

      grid.innerHTML = filtered.map(p => {
        const isCustomSaved = this.userSizes ? 'Custom (' + this.userSizes.label + ')' : 'Custom';
        return `
          <div class="product-card" data-id="${p.id}">
            <div class="product-image-wrap">
              <span class="product-badge">${p.badge}</span>
              <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='assets/images/presson-box-red-bows.jpg';" />
              <button class="quick-view-trigger" data-action="quick-view" data-id="${p.id}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                Quick View
              </button>
            </div>
            <div class="product-body">
              <div class="product-rating-row">
                <span class="product-stars">★★★★★</span>
                <span>${p.rating.toFixed(1)} (${p.reviewCount})</span>
              </div>
              <h3 class="product-title">${p.name}</h3>
              <p class="product-desc-excerpt">${p.description}</p>

              <!-- Special Bundle Badge -->
              <div style="background:var(--blush-100); border:1px dashed var(--blush-300); border-radius:6px; padding:0.35rem 0.6rem; font-size:0.75rem; color:var(--cherry-800); font-weight:700; margin-bottom:0.75rem; text-align:center;">
                🎀 1 for ₹250 • 2 for ₹450 • 3 for ₹700!
              </div>

              <div class="product-customizer-box">
                <div class="customizer-row">
                  <span class="customizer-label">Shape:</span>
                  <select class="customizer-select shape-select" data-id="${p.id}">
                    ${p.shapes.map(s => `<option value="${s}" ${s === p.defaultShape ? 'selected' : ''}>${s}</option>`).join('')}
                  </select>
                </div>
                <div class="customizer-row">
                  <span class="customizer-label">Length:</span>
                  <select class="customizer-select length-select" data-id="${p.id}">
                    ${p.lengths.map(l => `<option value="${l}" ${l === p.defaultLength ? 'selected' : ''}>${l}</option>`).join('')}
                  </select>
                </div>
                <div class="customizer-row">
                  <span class="customizer-label">Size:</span>
                  <select class="customizer-select size-select" data-id="${p.id}">
                    <option value="XS">XS (Petite 14-8mm)</option>
                    <option value="S">S (Small 15-8mm)</option>
                    <option value="M" selected>M (Standard 16-9mm)</option>
                    <option value="L">L (Wide 18-10mm)</option>
                    <option value="Custom">${isCustomSaved}</option>
                  </select>
                </div>
              </div>

              <div class="product-footer-row">
                <div class="product-price-box">
                  <span class="price-current">₹250</span>
                  <span class="price-original">₹499</span>
                </div>
                <button class="btn-add-bag" data-action="add-to-bag" data-id="${p.id}">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    /* ==========================================================================
       SERVICES & LOOKBOOK
       ========================================================================== */
    renderServices() {
      const container = document.getElementById('services-grid');
      if (!container) return;

      container.innerHTML = IN_STUDIO_SERVICES.map(s => `
        <div class="service-menu-item">
          <div class="service-header">
            <h4 class="service-title">${s.title}</h4>
            <span class="service-price">${s.price}</span>
          </div>
          <div class="service-meta-row">
            <span>⏱ ${s.duration}</span>
            <span>📍 Kandivali West Atelier</span>
            ${s.popular ? '<span style="background:var(--blush-200); padding:2px 8px; border-radius:99px; color:var(--cherry-800)">Most Requested</span>' : ''}
          </div>
          <p class="service-desc">${s.description}</p>
          <button class="btn-book-service" data-action="book-service" data-title="${s.title}">
            Book This Service
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      `).join('');
    }

    renderLookbook() {
      const container = document.getElementById('lookbook-grid');
      if (!container) return;

      const rotations = [-2.5, 3, -1.8, 2.2, -3.2, 1.5];

      container.innerHTML = INSTA_LOOKBOOK.map((item, idx) => {
        const rot = rotations[idx % rotations.length];
        return `
          <div class="insta-polaroid" style="transform: rotate(${rot}deg);" data-action="view-lookbook" data-id="${item.id}">
            <div class="washi-tape ${idx % 2 === 0 ? 'washi-tape-gold' : ''}"></div>
            <img class="insta-polaroid-img" src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.onerror=null; this.src='assets/images/swatch-red-bow-french.jpg';" />
            <div class="insta-polaroid-footer">
              <div>
                <div class="insta-caption-text">${item.title}</div>
                <div class="insta-client-tag">${item.client}</div>
              </div>
              <div class="insta-likes">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#e84c6b" stroke="#e84c6b" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                ${item.likes}
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    renderReviews() {
      const container = document.getElementById('reviews-grid');
      if (!container) return;

      container.innerHTML = CLIENT_REVIEWS.map(r => `
        <div class="review-card">
          <span class="review-quote-mark">“</span>
          <div class="review-stars">★★★★★</div>
          <h4 class="review-headline">${r.title}</h4>
          <p class="review-comment">${r.comment}</p>
          <div class="review-author-row">
            <div class="review-avatar">${r.name.charAt(0)}</div>
            <div>
              <div class="author-name">${r.name}</div>
              <div class="author-location">📍 ${r.location} • <span style="color:var(--muted-text)">${r.setName}</span></div>
            </div>
          </div>
        </div>
      `).join('');
    }

    renderFaqs() {
      const container = document.getElementById('faq-accordion-list');
      if (!container) return;

      container.innerHTML = FAQS.map((faq, index) => `
        <div class="faq-item ${index === 0 ? 'active' : ''}">
          <div class="faq-header" data-action="toggle-faq">
            <h4 class="faq-question">${faq.question}</h4>
            <span class="faq-toggle-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </span>
          </div>
          <div class="faq-content" style="${index === 0 ? 'max-height: 200px;' : ''}">
            <p class="faq-answer-text">${faq.answer}</p>
          </div>
        </div>
      `).join('');
    }

    /* ==========================================================================
       SHOPPING CART WITH BUNDLE DEALS (1 for 250, 2 for 450, 3 for 700)
       ========================================================================== */
    addToCart(productId, shape, length, size, quantity = 1) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return;

      const itemKey = `${productId}-${shape}-${length}-${size}`;
      const existingIndex = this.cart.findIndex(item => item.key === itemKey);

      if (existingIndex > -1) {
        this.cart[existingIndex].quantity += quantity;
      } else {
        this.cart.push({
          key: itemKey,
          id: product.id,
          name: product.name,
          price: 250,
          image: product.image,
          shape,
          length,
          size,
          quantity
        });
      }

      this.saveCart();
      this.updateCartUI();
      this.openCart();
      this.showToast(`Added ${product.name} to bag! 🎀`);
      this.triggerConfetti();
    }

    updateQuantity(key, delta) {
      const item = this.cart.find(i => i.key === key);
      if (!item) return;

      item.quantity += delta;
      if (item.quantity <= 0) {
        this.cart = this.cart.filter(i => i.key !== key);
      }

      this.saveCart();
      this.updateCartUI();
    }

    removeFromCart(key) {
      this.cart = this.cart.filter(i => i.key !== key);
      this.saveCart();
      this.updateCartUI();
      this.showToast("Item removed from bag");
    }

    saveCart() {
      safeStorage.setItem('tinted_tipss_cart', JSON.stringify(this.cart));
    }

    updateCartUI() {
      const countBadge = document.getElementById('cart-badge');
      const itemsContainer = document.getElementById('cart-items-container');
      const subtotalEl = document.getElementById('cart-subtotal');
      const totalEl = document.getElementById('cart-total');
      const shippingEl = document.getElementById('cart-shipping');
      const meterText = document.getElementById('cart-meter-text');
      const meterBar = document.getElementById('cart-meter-fill');
      const checkoutWaBtn = document.getElementById('btn-checkout-wa');

      const totalQuantity = this.cart.reduce((sum, item) => sum + item.quantity, 0);
      if (countBadge) countBadge.textContent = totalQuantity;

      // Apply 1 for 250, 2 for 450, 3 for 700 bundle formula
      const bundle = this.calculateBundlePrice(totalQuantity);
      const isFreeShipping = bundle.finalTotal >= this.freeShippingThreshold || bundle.finalTotal === 0;
      const shippingCost = isFreeShipping ? 0 : 80;
      const total = bundle.finalTotal + shippingCost;

      if (subtotalEl) {
        if (bundle.discount > 0) {
          subtotalEl.innerHTML = `<span style="text-decoration:line-through; color:#a08890; font-size:0.85rem; margin-right:6px;">₹${bundle.standardTotal}</span>₹${bundle.finalTotal.toLocaleString('en-IN')}`;
        } else {
          subtotalEl.textContent = `₹${bundle.finalTotal.toLocaleString('en-IN')}`;
        }
      }

      if (shippingEl) shippingEl.textContent = isFreeShipping ? (bundle.finalTotal === 0 ? '₹0' : 'FREE ✨') : '₹80';
      if (totalEl) totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;

      // Upsell / Progress Notice for Bundles
      if (meterText && meterBar) {
        if (totalQuantity === 0) {
          meterText.innerHTML = `🎀 <strong>Special Offer:</strong> 1 pair for ₹250 | 2 for ₹450 | 3 for ₹700!`;
          meterBar.style.width = '0%';
        } else if (totalQuantity === 1) {
          meterText.innerHTML = `💡 Add <strong>1 more pair</strong> to get 2 for <strong>₹450</strong> (Save ₹50!) 🎀`;
          meterBar.style.width = '33%';
        } else if (totalQuantity === 2) {
          meterText.innerHTML = `✨ Add <strong>1 more pair</strong> to get 3 for <strong>₹700</strong> (Save ₹50 more!) 🌸`;
          meterBar.style.width = '66%';
        } else {
          meterText.innerHTML = `🎉 <strong>Bundle Applied:</strong> ${bundle.label}! (You saved ₹${bundle.discount}) ✨`;
          meterBar.style.width = '100%';
        }
      }

      if (!itemsContainer) return;

      if (this.cart.length === 0) {
        itemsContainer.innerHTML = `
          <div class="cart-empty-state">
            <div class="empty-icon-circle">🛍️</div>
            <h4 style="font-family:var(--font-serif); margin-bottom:0.5rem;">Your bag is empty</h4>
            <p style="font-size:0.88rem; color:var(--muted-text); margin-bottom:1.5rem;">Ready to grab our 1 for ₹250 / 2 for ₹450 / 3 for ₹700 deal?</p>
            <button class="btn-primary-coquette" style="padding:0.75rem 1.5rem; font-size:0.9rem;" onclick="document.getElementById('cart-drawer-overlay').classList.remove('open')">
              Explore Collections
            </button>
          </div>
        `;
        if (checkoutWaBtn) checkoutWaBtn.style.display = 'none';
      } else {
        itemsContainer.innerHTML = this.cart.map(item => `
          <div class="cart-item-row" data-key="${item.key}">
            <img class="cart-item-thumb" src="${item.image}" alt="${item.name}" />
            <div class="cart-item-details">
              <h5 class="cart-item-title">${item.name}</h5>
              <div class="cart-item-specs">
                Shape: <strong>${item.shape}</strong> | Length: <strong>${item.length}</strong> | Size: <strong>${item.size}</strong>
              </div>
              <div class="cart-item-ctrl">
                <div class="qty-stepper">
                  <button class="qty-btn" data-action="qty-minus" data-key="${item.key}">−</button>
                  <span class="qty-val">${item.quantity}</span>
                  <button class="qty-btn" data-action="qty-plus" data-key="${item.key}">+</button>
                </div>
                <span class="cart-item-price">₹${item.price * item.quantity}</span>
                <button style="background:none; border:none; color:#a08890; cursor:pointer;" data-action="remove-item" data-key="${item.key}">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
              </div>
            </div>
          </div>
        `).join('');

        if (checkoutWaBtn) {
          checkoutWaBtn.style.display = 'inline-flex';
          const lines = this.cart.map(i => `• ${i.name} (${i.shape}, ${i.length}, Size: ${i.size}) x${i.quantity}`).join('%0A');
          const waMsg = `Hi Krupa! 🎀 I'd like to place an order from Tinted Tipss:%0A%0A${lines}%0A%0APairs Count: ${totalQuantity}%0ABundle Offer: ${encodeURIComponent(bundle.label)}%0ATotal Amount: ₹${total}%0A%0APlease confirm UPI details! ✨`;
          checkoutWaBtn.href = `https://wa.me/918097306523?text=${waMsg}`;

          // Also record order into admin store for Krupa's portal
          this.recordCustomerOrder(totalQuantity, bundle.finalTotal, lines);
        }
      }
    }

    recordCustomerOrder(quantity, amount, lines) {
      try {
        const existingOrders = JSON.parse(safeStorage.getItem('tinted_tipss_orders') || '[]');
        // Don't duplicate if already latest
        safeStorage.setItem('tinted_tipss_latest_cart_summary', JSON.stringify({
          quantity,
          amount,
          items: lines,
          date: new Date().toLocaleDateString()
        }));
      } catch (e) {}
    }

    openCart() {
      const overlay = document.getElementById('cart-drawer-overlay');
      if (overlay) overlay.classList.add('open');
    }

    closeCart() {
      const overlay = document.getElementById('cart-drawer-overlay');
      if (overlay) overlay.classList.remove('open');
    }

    /* ==========================================================================
       INTERACTIVE SIZING CALCULATOR
       ========================================================================== */
    initSizingCalculator() {
      const calcBtn = document.getElementById('btn-calculate-size');
      const saveSizeBtn = document.getElementById('btn-save-user-size');
      if (!calcBtn) return;

      calcBtn.addEventListener('click', () => {
        const thumb = parseFloat(document.getElementById('mm-thumb').value) || 0;
        const index = parseFloat(document.getElementById('mm-index').value) || 0;
        const middle = parseFloat(document.getElementById('mm-middle').value) || 0;
        const ring = parseFloat(document.getElementById('mm-ring').value) || 0;
        const pinky = parseFloat(document.getElementById('mm-pinky').value) || 0;

        if (!thumb || !index || !middle || !ring || !pinky) {
          this.showToast('Please enter mm measurements for all 5 fingers! 📏');
          return;
        }

        let detectedSize = "Custom Fit";
        let detailText = `Custom Sizes: T:${thumb}mm, I:${index}mm, M:${middle}mm, R:${ring}mm, P:${pinky}mm`;

        if (thumb <= 14.5 && index <= 11.5 && pinky <= 8.5) {
          detectedSize = "XS (Extra Small)";
          detailText = "Standard Size XS (Tip Sizes: 3, 6, 5, 7, 9) is your closest match!";
        } else if (thumb <= 15.5 && index <= 12.5 && pinky <= 8.5) {
          detectedSize = "S (Small)";
          detailText = "Standard Size S (Tip Sizes: 2, 5, 4, 6, 9) matches your nail beds!";
        } else if (thumb <= 16.5 && index <= 12.5 && pinky <= 9.5) {
          detectedSize = "M (Medium / Standard)";
          detailText = "Standard Size M (Tip Sizes: 1, 5, 4, 6, 8) fits ~70% of our clients!";
        } else if (thumb >= 17) {
          detectedSize = "L (Large)";
          detailText = "Standard Size L (Tip Sizes: 0, 4, 3, 5, 7) will fit comfortably!";
        }

        const resultBadge = document.getElementById('calc-detected-size');
        const resultDesc = document.getElementById('calc-detected-desc');
        if (resultBadge) resultBadge.textContent = detectedSize;
        if (resultDesc) resultDesc.textContent = detailText;

        this.currentDetectedSize = {
          label: detectedSize,
          mm: [thumb, index, middle, ring, pinky],
          detail: detailText
        };

        if (saveSizeBtn) saveSizeBtn.style.display = 'inline-flex';
        this.showToast(`Calculation complete: ${detectedSize} ✨`);
      });

      if (saveSizeBtn) {
        saveSizeBtn.addEventListener('click', () => {
          if (!this.currentDetectedSize) return;
          this.userSizes = this.currentDetectedSize;
          safeStorage.setItem('tinted_tipss_sizes', JSON.stringify(this.userSizes));
          this.showToast('Nail sizes saved to your profile! 💅');
          this.renderProducts();
        });
      }
    }

    /* ==========================================================================
       MODALS: QUICK VIEW & LOOKBOOK LIGHTBOX
       ========================================================================== */
    openQuickView(productId) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return;

      this.activeQuickProduct = product;
      const modal = document.getElementById('quick-view-modal');
      const container = document.getElementById('quick-view-body');
      if (!modal || !container) return;

      container.innerHTML = `
        <div class="quick-view-grid">
          <div>
            <img class="modal-product-img" src="${product.image}" alt="${product.name}" />
          </div>
          <div class="modal-product-info">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
              <span class="product-badge" style="position:static;">${product.badge}</span>
              <span style="font-size:0.85rem; font-weight:700; color:var(--rose-gold-dark);">★ ${product.rating.toFixed(1)} (${product.reviewCount} reviews)</span>
            </div>
            <h2 style="font-family:var(--font-serif); font-size:1.85rem; color:var(--dark-text); margin-bottom:0.5rem;">${product.name}</h2>
            <div style="display:flex; align-items:baseline; gap:0.75rem; margin-bottom:0.75rem;">
              <span style="font-size:1.75rem; font-weight:700; color:var(--cherry-800);">₹250</span>
              <span style="text-decoration:line-through; color:#a08890;">₹499</span>
            </div>

            <!-- Bundle Offer Callout -->
            <div style="background:var(--blush-100); border:1px dashed var(--cherry-700); border-radius:8px; padding:0.6rem 0.85rem; font-size:0.82rem; color:var(--cherry-800); font-weight:700; margin-bottom:1.25rem;">
              🎀 Bundle Offer: 1 pair for ₹250 | 2 for ₹450 | 3 for ₹700!
            </div>

            <p style="font-size:0.92rem; color:var(--muted-text); line-height:1.6; margin-bottom:1.5rem;">${product.description}</p>

            <div style="background:var(--nude-50); border:1px solid var(--nude-200); border-radius:10px; padding:1.25rem; margin-bottom:1.5rem;">
              <div style="margin-bottom:0.85rem; display:flex; justify-content:space-between; align-items:center;">
                <label style="font-weight:700; font-size:0.85rem;">Select Shape:</label>
                <select id="modal-shape-select" style="padding:0.35rem 0.75rem; border-radius:6px; border:1px solid var(--blush-300); font-weight:600;">
                  ${product.shapes.map(s => `<option value="${s}">${s}</option>`).join('')}
                </select>
              </div>
              <div style="margin-bottom:0.85rem; display:flex; justify-content:space-between; align-items:center;">
                <label style="font-weight:700; font-size:0.85rem;">Select Length:</label>
                <select id="modal-length-select" style="padding:0.35rem 0.75rem; border-radius:6px; border:1px solid var(--blush-300); font-weight:600;">
                  ${product.lengths.map(l => `<option value="${l}">${l}</option>`).join('')}
                </select>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <label style="font-weight:700; font-size:0.85rem;">Nail Size:</label>
                <select id="modal-size-select" style="padding:0.35rem 0.75rem; border-radius:6px; border:1px solid var(--blush-300); font-weight:600;">
                  <option value="XS">XS (Extra Small 14-8mm)</option>
                  <option value="S">S (Small 15-8mm)</option>
                  <option value="M" selected>M (Medium 16-9mm)</option>
                  <option value="L">L (Large 18-10mm)</option>
                  <option value="Custom">Custom mm Sizing</option>
                </select>
              </div>
            </div>

            <div style="margin-bottom:1.5rem;">
              <h5 style="font-size:0.82rem; font-weight:700; text-transform:uppercase; color:var(--rose-gold-dark); letter-spacing:1px; margin-bottom:0.5rem;">Free Application Kit Included:</h5>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.4rem; font-size:0.8rem; color:var(--muted-text);">
                <span>✨ 24x Waterproof Jelly Tabs</span>
                <span>✨ 1x Salon Strong Nail Glue</span>
                <span>✨ 1x Pink Mini Buffer</span>
                <span>✨ 1x Wooden Cuticle Pusher</span>
                <span>✨ 2x Alcohol Cleansing Wipes</span>
                <span>✨ Detailed Instruction Card</span>
              </div>
            </div>

            <button id="modal-btn-add" class="btn-primary-coquette" style="width:100%;">
              Add to Bag • ₹250
            </button>
          </div>
        </div>
      `;

      document.getElementById('modal-btn-add').addEventListener('click', () => {
        const shape = document.getElementById('modal-shape-select').value;
        const length = document.getElementById('modal-length-select').value;
        const size = document.getElementById('modal-size-select').value;
        this.addToCart(product.id, shape, length, size);
        this.closeModal('quick-view-modal');
      });

      modal.classList.add('open');
    }

    openLookbook(itemId) {
      const item = INSTA_LOOKBOOK.find(i => i.id === itemId);
      if (!item) return;

      const modal = document.getElementById('lookbook-modal');
      const container = document.getElementById('lookbook-modal-body');
      if (!modal || !container) return;

      container.innerHTML = `
        <div class="quick-view-grid">
          <div>
            <img class="modal-product-img" src="${item.image}" alt="${item.title}" />
          </div>
          <div class="modal-product-info">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
              <span style="font-size:0.85rem; font-weight:700; color:var(--cherry-700);">Client Spotlight</span>
              <span class="insta-likes" style="font-size:0.95rem;">❤️ ${item.likes} likes on Instagram</span>
            </div>
            <h2 style="font-family:var(--font-cursive-accent); font-size:2.4rem; color:var(--cherry-800); margin-bottom:0.5rem;">${item.title}</h2>
            <p style="font-size:0.9rem; color:var(--rose-gold-dark); font-weight:600; margin-bottom:1rem;">Created for: ${item.client}</p>
            <p style="font-size:0.95rem; color:var(--muted-text); line-height:1.7; margin-bottom:1.5rem;">${item.description}</p>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:2rem;">
              ${item.tags.map(t => `<span style="background:var(--blush-100); color:var(--cherry-800); font-size:0.8rem; font-weight:600; padding:4px 10px; border-radius:99px;">${t}</span>`).join('')}
            </div>
            <button class="btn-primary-coquette" style="width:100%;" onclick="window.app.prefillCustomOrder('${item.title}')">
              Order This Custom Set (1 for ₹250 / 2 for ₹450) 💅
            </button>
          </div>
        </div>
      `;

      modal.classList.add('open');
    }

    closeModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.remove('open');
    }

    /* ==========================================================================
       BOOKING & INQUIRY FLOW WITH ADMIN PERSISTENCE
       ========================================================================== */
    setupDatePickers() {
      const dateInput = document.getElementById('booking-date');
      if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
      }
    }

    prefillBookingService(serviceTitle) {
      const bookingSection = document.getElementById('booking');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
      const studioTab = document.querySelector('[data-booking-tab="studio"]');
      if (studioTab) studioTab.click();

      const serviceSelect = document.getElementById('booking-service');
      if (serviceSelect) {
        for (let i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].text.includes(serviceTitle)) {
            serviceSelect.selectedIndex = i;
            break;
          }
        }
      }
      this.showToast(`Selected "${serviceTitle}" for booking! 🌸`);
    }

    prefillCustomOrder(setName) {
      this.closeModal('lookbook-modal');
      const bookingSection = document.getElementById('booking');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
      const customTab = document.querySelector('[data-booking-tab="custom"]');
      if (customTab) customTab.click();

      const notes = document.getElementById('booking-notes');
      if (notes) {
        notes.value = `I'd love to recreate the set: "${setName}"!`;
      }
      this.showToast(`Prefilled "${setName}" into custom order form! ✨`);
    }

    handleImageUpload(e) {
      const files = e.target.files;
      const previewContainer = document.getElementById('upload-preview-container');
      if (!files || !files.length || !previewContainer) return;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file.type.startsWith('image/')) continue;

        const reader = new FileReader();
        reader.onload = (event) => {
          this.uploadedImages.push(file.name);
          const img = document.createElement('img');
          img.src = event.target.result;
          img.className = 'preview-thumbnail';
          img.title = file.name;
          previewContainer.appendChild(img);
        };
        reader.readAsDataURL(file);
      }

      this.showToast('Inspo photo loaded successfully! 📸');
    }

    generateBookingWhatsApp() {
      const activeTab = document.querySelector('.booking-tab.active')?.dataset.bookingTab || 'studio';
      const name = document.getElementById('booking-name')?.value.trim();
      const phone = document.getElementById('booking-phone')?.value.trim();
      const date = document.getElementById('booking-date')?.value;
      const time = document.getElementById('booking-time')?.value;
      const service = document.getElementById('booking-service')?.value;
      const shape = document.getElementById('booking-shape')?.value;
      const length = document.getElementById('booking-length')?.value;
      const size = document.getElementById('booking-size')?.value;
      const notes = document.getElementById('booking-notes')?.value.trim();

      if (!name || !phone) {
        this.showToast('Please enter your Name and WhatsApp phone number! ✍️');
        return;
      }

      // Record this booking into Admin storage
      try {
        const existingAppts = JSON.parse(safeStorage.getItem('tinted_tipss_appointments') || '[]');
        const newAppt = {
          id: 'APT-' + Math.floor(1000 + Math.random() * 9000),
          clientName: name,
          phone: phone,
          type: activeTab === 'studio' ? 'In-Studio' : 'Custom Press-On',
          service: activeTab === 'studio' ? service : 'Custom Handcrafted Press-On Set',
          date: date || 'Flexible',
          time: time || 'Afternoon',
          shape: shape,
          length: length,
          size: size,
          notes: notes || 'None',
          status: 'Pending Confirmation',
          createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
        };
        existingAppts.unshift(newAppt);
        safeStorage.setItem('tinted_tipss_appointments', JSON.stringify(existingAppts));

        // Also add or update registered customer
        const existingCustomers = JSON.parse(safeStorage.getItem('tinted_tipss_customers') || '[]');
        const custIdx = existingCustomers.findIndex(c => c.phone === phone);
        if (custIdx > -1) {
          existingCustomers[custIdx].appointmentsCount = (existingCustomers[custIdx].appointmentsCount || 0) + 1;
          existingCustomers[custIdx].lastActive = newAppt.createdAt;
        } else {
          existingCustomers.unshift({
            id: 'CUST-' + Math.floor(100 + Math.random() * 900),
            name: name,
            phone: phone,
            location: 'Mumbai',
            sizing: size,
            appointmentsCount: 1,
            ordersCount: 0,
            joinedDate: newAppt.createdAt
          });
        }
        safeStorage.setItem('tinted_tipss_customers', JSON.stringify(existingCustomers));
      } catch (err) {
        console.warn('Could not record into admin storage:', err);
      }

      let message = '';
      if (activeTab === 'studio') {
        message = `Hi Krupa! 🌸 I would like to book an appointment with Tinted Tipss:%0A%0A`
          + `👤 Name: ${encodeURIComponent(name)}%0A`
          + `📞 Phone: ${encodeURIComponent(phone)}%0A`
          + `💅 Service: ${encodeURIComponent(service)}%0A`
          + `📅 Date: ${encodeURIComponent(date || 'Flexible')}%0A`
          + `⏰ Slot: ${encodeURIComponent(time || 'Afternoon')}%0A`
          + `✨ Shape & Length: ${encodeURIComponent(shape)}, ${encodeURIComponent(length)}%0A`
          + `📝 Notes: ${encodeURIComponent(notes || 'None')}%0A%0A`
          + `(Please let me know if this slot is available!)`;
      } else {
        message = `Hi Krupa! ✨ I would like to order a Custom Handcrafted Press-On Set from Tinted Tipss:%0A%0A`
          + `👤 Name: ${encodeURIComponent(name)}%0A`
          + `📞 Phone: ${encodeURIComponent(phone)}%0A`
          + `💅 Nail Shape: ${encodeURIComponent(shape)}%0A`
          + `📏 Length: ${encodeURIComponent(length)}%0A`
          + `📐 Size: ${encodeURIComponent(size)}%0A`
          + `📝 Concept: ${encodeURIComponent(notes || 'Reference inspo')}%0A%0A`
          + `(Sending my reference picture right now!)`;
      }

      const waUrl = `https://wa.me/918097306523?text=${message}`;
      window.open(waUrl, '_blank');
      this.showToast('Appointment recorded & opening WhatsApp! 💌');
    }

    /* ==========================================================================
       EVENT LISTENERS & GLUE
       ========================================================================== */
    setupEventListeners() {
      // Category Filter Buttons
      document.querySelectorAll('.filter-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          document.querySelectorAll('.filter-tab-btn').forEach(b => b.classList.remove('active'));
          e.currentTarget.classList.add('active');
          this.selectedCategory = e.currentTarget.dataset.category;
          this.renderProducts();
        });
      });

      // Global Delegate for clicks
      document.addEventListener('click', (e) => {
        if (e.target.closest('#cart-trigger-btn')) {
          this.openCart();
          return;
        }
        if (e.target.closest('#cart-close-btn') || e.target.id === 'cart-drawer-overlay') {
          this.closeCart();
          return;
        }

        const addBtn = e.target.closest('[data-action="add-to-bag"]');
        if (addBtn) {
          const id = addBtn.dataset.id;
          const card = addBtn.closest('.product-card');
          const shape = card ? card.querySelector('.shape-select')?.value || 'Almond' : 'Almond';
          const length = card ? card.querySelector('.length-select')?.value || 'Medium' : 'Medium';
          const size = card ? card.querySelector('.size-select')?.value || 'M' : 'M';
          this.addToCart(id, shape, length, size);
          return;
        }

        const quickBtn = e.target.closest('[data-action="quick-view"]');
        if (quickBtn) {
          this.openQuickView(quickBtn.dataset.id);
          return;
        }

        const lookBtn = e.target.closest('[data-action="view-lookbook"]');
        if (lookBtn) {
          this.openLookbook(lookBtn.dataset.id);
          return;
        }

        const serviceBtn = e.target.closest('[data-action="book-service"]');
        if (serviceBtn) {
          this.prefillBookingService(serviceBtn.dataset.title);
          return;
        }

        const plusBtn = e.target.closest('[data-action="qty-plus"]');
        if (plusBtn) {
          this.updateQuantity(plusBtn.dataset.key, 1);
          return;
        }
        const minusBtn = e.target.closest('[data-action="qty-minus"]');
        if (minusBtn) {
          this.updateQuantity(minusBtn.dataset.key, -1);
          return;
        }
        const remBtn = e.target.closest('[data-action="remove-item"]');
        if (remBtn) {
          this.removeFromCart(remBtn.dataset.key);
          return;
        }

        if (e.target.closest('[data-action="close-modal"]')) {
          const modal = e.target.closest('.modal-overlay');
          if (modal) modal.classList.remove('open');
          return;
        }
        if (e.target.classList.contains('modal-overlay')) {
          e.target.classList.remove('open');
          return;
        }

        const faqHeader = e.target.closest('[data-action="toggle-faq"]');
        if (faqHeader) {
          const item = faqHeader.closest('.faq-item');
          if (!item) return;
          const wasActive = item.classList.contains('active');
          document.querySelectorAll('.faq-item').forEach(i => {
            i.classList.remove('active');
            const c = i.querySelector('.faq-content');
            if (c) c.style.maxHeight = null;
          });

          if (!wasActive) {
            item.classList.add('active');
            const content = item.querySelector('.faq-content');
            if (content) content.style.maxHeight = content.scrollHeight + 'px';
          }
          return;
        }

        const bTab = e.target.closest('.booking-tab');
        if (bTab) {
          document.querySelectorAll('.booking-tab').forEach(t => t.classList.remove('active'));
          bTab.classList.add('active');
          const tabType = bTab.dataset.bookingTab;
          const studioRows = document.querySelectorAll('.studio-only');
          const customRows = document.querySelectorAll('.custom-only');

          if (tabType === 'studio') {
            studioRows.forEach(r => r.style.display = 'block');
            customRows.forEach(r => r.style.display = 'none');
            const btnText = document.getElementById('booking-submit-btn-text');
            if (btnText) btnText.textContent = 'Confirm Studio Booking on WhatsApp 🌸';
          } else {
            studioRows.forEach(r => r.style.display = 'none');
            customRows.forEach(r => r.style.display = 'block');
            const btnText = document.getElementById('booking-submit-btn-text');
            if (btnText) btnText.textContent = 'Send Custom Press-On Order to Krupa ✨';
          }
          return;
        }

        const shapePill = e.target.closest('.shape-pill-card');
        if (shapePill) {
          document.querySelectorAll('.shape-pill-card').forEach(s => s.classList.remove('active'));
          shapePill.classList.add('active');
          const shapeName = shapePill.dataset.shape;
          const bookingShape = document.getElementById('booking-shape');
          if (bookingShape) bookingShape.value = shapeName;
          this.showToast(`Selected "${shapeName}" silhouette! 💅`);
          return;
        }
      });

      const fileInput = document.getElementById('inspo-file-input');
      if (fileInput) {
        fileInput.addEventListener('change', (e) => this.handleImageUpload(e));
      }

      const waBookingBtn = document.getElementById('btn-submit-booking');
      if (waBookingBtn) {
        waBookingBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.generateBookingWhatsApp();
        });
      }

      const mobileBtn = document.getElementById('mobile-menu-btn');
      const mobileDrawer = document.getElementById('mobile-nav-drawer');
      const mobileClose = document.getElementById('mobile-nav-close');
      if (mobileBtn && mobileDrawer) {
        mobileBtn.addEventListener('click', () => mobileDrawer.classList.add('open'));
      }
      if (mobileClose && mobileDrawer) {
        mobileClose.addEventListener('click', () => mobileDrawer.classList.remove('open'));
      }
      document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => mobileDrawer?.classList.remove('open'));
      });
    }

    showToast(message) {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      toast.className = 'toast-pill';
      toast.innerHTML = `
        <span>🎀</span>
        <span>${message}</span>
      `;

      container.appendChild(toast);
      requestAnimationFrame(() => toast.classList.add('show'));

      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
      }, 3200);
    }

    triggerConfetti() {
      try {
        if (typeof confetti === 'function') {
          confetti({
            particleCount: 40,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#fad1d8', '#f7aab7', '#e4d3fa', '#c59b6d', '#fff']
          });
        }
      } catch (err) {}
    }
  }

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      window.app = new TintedTipssApp();
    });
  } else {
    window.app = new TintedTipssApp();
  }
})();
