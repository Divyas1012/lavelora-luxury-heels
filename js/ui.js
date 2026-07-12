// LAVÉLORA - UI Rendering Engine & View Controllers
const UI = {
  // --- View: Home ---
  renderHome() {
    const appContainer = document.getElementById('app-view');
    
    // Get bestsellers from products list
    const bestSellers = products.filter(p => p.isBestseller);
    
    appContainer.innerHTML = `
      <!-- Hero Banner -->
      <section class="hero">
        <div class="hero-background">
          <img src="assets/hero_lavender_heels.jpg" alt="LAVÉLORA Luxury Heels" class="hero-img-fallback" onerror="this.src='https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1600'">
        </div>
        <div class="hero-overlay"></div>
        <div class="hero-container container">
          <div class="hero-content">
            <span class="hero-tagline">Luxury in Every Step</span>
            <h1>Walk in Luxury,<br>Shine with Confidence</h1>
            <p>Discover handcrafted luxury heels designed for women who embrace elegance, confidence, and timeless beauty. Made with Italian artistry and premium materials.</p>
            <div class="hero-actions">
              <a href="#shop" class="btn btn-primary">Shop Collection</a>
              <a href="#shop?category=Limited Edition" class="btn btn-secondary">Explore New Arrivals</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Collections -->
      <section class="section-padding container">
        <div class="section-header">
          <h2>Featured Collections</h2>
          <p>Hand-curated selections tailored for life's most unforgettable moments.</p>
        </div>
        <div class="collections-grid">
          <!-- Bridal Luxury -->
          <div class="collection-card" onclick="location.hash='#shop?category=Bridal Luxury'">
            <img src="https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=800" alt="Bridal Luxury" class="collection-img">
            <div class="collection-overlay">
              <h3 class="collection-title">Bridal Luxury</h3>
              <span class="collection-cta">Discover <i data-lucide="arrow-right"></i></span>
            </div>
          </div>
          
          <!-- Evening Glam -->
          <div class="collection-card" onclick="location.hash='#shop?category=Evening Glam'">
            <img src="https://images.unsplash.com/photo-1596702990243-7f28741362e4?q=80&w=800" alt="Evening Glam" class="collection-img">
            <div class="collection-overlay">
              <h3 class="collection-title">Evening Glam</h3>
              <span class="collection-cta">Discover <i data-lucide="arrow-right"></i></span>
            </div>
          </div>

          <!-- Designer Stilettos -->
          <div class="collection-card" onclick="location.hash='#shop?category=Designer Stilettos'">
            <img src="https://images.unsplash.com/photo-1581089781785-603411fa81e5?q=80&w=800" alt="Designer Stilettos" class="collection-img">
            <div class="collection-overlay">
              <h3 class="collection-title">Designer Stilettos</h3>
              <span class="collection-cta">Discover <i data-lucide="arrow-right"></i></span>
            </div>
          </div>

          <!-- Limited Edition -->
          <div class="collection-card" onclick="location.hash='#shop?category=Limited Edition'">
            <img src="https://images.unsplash.com/photo-1562273138-f46be4ebdf33?q=80&w=800" alt="Limited Edition" class="collection-img">
            <div class="collection-overlay">
              <h3 class="collection-title">Limited Edition</h3>
              <span class="collection-cta">Discover <i data-lucide="arrow-right"></i></span>
            </div>
          </div>
        </div>
      </section>

      <!-- Best Sellers -->
      <section class="section-padding container">
        <div class="section-header">
          <h2>Best Sellers</h2>
          <p>Our most iconic designs, loved by women of elegance worldwide.</p>
        </div>
        <div class="product-grid" id="bestsellers-grid">
          <!-- Populated by JavaScript -->
        </div>
        <div class="text-center" style="margin-top: 4rem;">
          <a href="#shop" class="btn btn-secondary">View All Products</a>
        </div>
      </section>

      <!-- Why Choose Us -->
      <section class="section-padding" style="background-color: var(--bg-secondary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
        <div class="container">
          <div class="section-header">
            <h2>Why Choose LAVÉLORA</h2>
            <p>Every pair tells a story of craftsmanship, innovation, and unparalleled luxury.</p>
          </div>
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon-wrapper"><i data-lucide="shield-check" style="width: 32px; height: 32px;"></i></div>
              <h3>Premium Leather</h3>
              <p>Sourced from the finest historic tanneries in Tuscany, ensuring longevity and a buttery-soft feel.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon-wrapper"><i data-lucide="award" style="width: 32px; height: 32px;"></i></div>
              <h3>Handmade Craftsmanship</h3>
              <p>Each shoe is carefully hand-stitched and shaped by third-generation Italian artisans in Florence.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon-wrapper"><i data-lucide="heart" style="width: 32px; height: 32px;"></i></div>
              <h3>Luxury Comfort</h3>
              <p>Featuring our patented multi-density memory-foam insoles that support the natural arch of your foot.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon-wrapper"><i data-lucide="truck" style="width: 32px; height: 32px;"></i></div>
              <h3>Worldwide Shipping</h3>
              <p>Enjoy complimentary, tracked express courier delivery and hassle-free global returns.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials -->
      <section class="section-padding container">
        <div class="section-header">
          <h2>Customer Testimonials</h2>
          <p>Real voices from our global fashion community.</p>
        </div>
        <div class="testimonials-slider">
          <div class="testimonial-card">
            <div class="testimonial-stars">
              <i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i>
            </div>
            <p class="testimonial-text">"The White Satin Bridal Heels were the highlight of my wedding look. They are literal masterpieces and so comfortable, I danced all night!"</p>
            <div class="testimonial-user">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120" alt="Sophia K." class="testimonial-avatar">
              <div class="testimonial-user-info">
                <h4>Sophia K.</h4>
                <p>New York, USA</p>
              </div>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="testimonial-stars">
              <i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i>
            </div>
            <p class="testimonial-text">"I am in love with the Lavender Crystal Heels. They look even more stunning in person. The luxury unboxing experience alone was worth it!"</p>
            <div class="testimonial-user">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120" alt="Victoria R." class="testimonial-avatar">
              <div class="testimonial-user-info">
                <h4>Victoria R.</h4>
                <p>London, UK</p>
              </div>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="testimonial-stars">
              <i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i>
            </div>
            <p class="testimonial-text">"LAVÉLORA is my absolute go-to for heels now. The custom orthopedic arches mean I can wear a 105mm stiletto without any typical pain."</p>
            <div class="testimonial-user">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120" alt="Emilia S." class="testimonial-avatar">
              <div class="testimonial-user-info">
                <h4>Emilia S.</h4>
                <p>Milan, Italy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Newsletter -->
      <section class="container" style="margin-bottom: 8rem;">
        <div class="newsletter">
          <div class="newsletter-content">
            <h2>Stay Inspired</h2>
            <p>Join our exclusive luxury fashion community and receive early access to new collections and exclusive offers.</p>
            <form id="home-newsletter-form" class="newsletter-form">
              <input type="email" placeholder="Enter your email address" required aria-label="Subscription email">
              <button type="submit" class="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    `;

    // Render the grid of bestsellers
    this.renderProductsList(bestSellers, 'bestsellers-grid');

    // Attach newsletter submission
    const form = document.getElementById('home-newsletter-form');
    if (form) {
      form.addEventListener('submit', (e) => this.handleNewsletterSubmit(e));
    }
  },

  // --- View: Shop Page ---
  renderShop(params = {}) {
    const appContainer = document.getElementById('app-view');
    
    // Default filter states
    const activeCategory = params.category || '';
    const isWishlistOnly = params.wishlist === 'true';
    
    appContainer.innerHTML = `
      <section class="section-padding container">
        <div class="section-header" style="margin-bottom: 3rem;">
          <h2>${isWishlistOnly ? 'My Wishlist' : 'LAVÉLORA Collections'}</h2>
          <p>${isWishlistOnly ? 'Your hand-picked favorites.' : 'Explore our range of handcrafted luxury heels.'}</p>
        </div>

        <div class="shop-layout">
          <!-- Filters Sidebar -->
          <aside class="filters-sidebar">
            <!-- Category Filter -->
            <div class="filter-section">
              <h4>Categories</h4>
              <div class="filter-list">
                <label class="filter-checkbox-label">
                  <input type="radio" name="category-filter" value="" class="filter-checkbox" ${!activeCategory ? 'checked' : ''}>
                  All Collections
                </label>
                <label class="filter-checkbox-label">
                  <input type="radio" name="category-filter" value="Bridal Luxury" class="filter-checkbox" ${activeCategory === 'Bridal Luxury' ? 'checked' : ''}>
                  Bridal Luxury
                </label>
                <label class="filter-checkbox-label">
                  <input type="radio" name="category-filter" value="Evening Glam" class="filter-checkbox" ${activeCategory === 'Evening Glam' ? 'checked' : ''}>
                  Evening Glam
                </label>
                <label class="filter-checkbox-label">
                  <input type="radio" name="category-filter" value="Designer Stilettos" class="filter-checkbox" ${activeCategory === 'Designer Stilettos' ? 'checked' : ''}>
                  Designer Stilettos
                </label>
                <label class="filter-checkbox-label">
                  <input type="radio" name="category-filter" value="Limited Edition" class="filter-checkbox" ${activeCategory === 'Limited Edition' ? 'checked' : ''}>
                  Limited Edition
                </label>
              </div>
            </div>

            <!-- Price Slider -->
            <div class="filter-section">
              <h4>Price Range</h4>
              <div class="price-range-slider">
                <input type="range" id="price-filter-slider" min="600" max="1500" step="50" value="1500">
                <div class="price-range-values">
                  <span>Min: $600</span>
                  <span id="price-filter-val">Max: $1500</span>
                </div>
              </div>
            </div>

            <!-- Color Filter -->
            <div class="filter-section">
              <h4>Colors</h4>
              <div class="color-options" id="color-filter-options">
                <div class="color-option" data-color="Lavender" style="background-color: #E2D5FA;" title="Lavender"></div>
                <div class="color-option" data-color="White" style="background-color: #FFFFFF; border: 1px solid var(--border-color);" title="White"></div>
                <div class="color-option" data-color="Silver" style="background-color: #E0E0E0;" title="Silver"></div>
                <div class="color-option" data-color="Gold" style="background-color: #F0D597;" title="Gold"></div>
                <div class="color-option" data-color="Violet" style="background-color: #6C3FB6;" title="Violet"></div>
                <div class="color-option" data-color="Black" style="background-color: #1A1A1A;" title="Black"></div>
              </div>
            </div>

            <!-- Size Filter -->
            <div class="filter-section">
              <h4>Sizes</h4>
              <div class="size-grid-filter" id="size-filter-options">
                <button class="size-btn-filter" data-size="36">36</button>
                <button class="size-btn-filter" data-size="37">37</button>
                <button class="size-btn-filter" data-size="38">38</button>
                <button class="size-btn-filter" data-size="39">39</button>
                <button class="size-btn-filter" data-size="40">40</button>
                <button class="size-btn-filter" data-size="41">41</button>
              </div>
            </div>

            <button class="btn btn-secondary btn-block" id="clear-filters-btn" style="margin-top: 1.5rem; padding: 0.75rem 1.5rem; font-size: 0.85rem;">Clear All Filters</button>
          </aside>

          <!-- Products Listing Area -->
          <div class="shop-main-content">
            <div class="shop-controls">
              <span class="shop-results-count" id="results-count-text">Showing all products</span>
              
              <div class="shop-sorting">
                <select id="sort-selector" aria-label="Sort products">
                  <option value="featured">Sort by: Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Average Rating</option>
                </select>
              </div>
            </div>

            <div class="product-grid" id="shop-products-grid">
              <!-- Dynamically rendered -->
            </div>
            
            <div id="no-products-msg" class="text-center hidden" style="margin: 4rem 0;">
              <i data-lucide="info" style="width: 48px; height: 48px; color: var(--text-muted); margin-bottom: 1rem;"></i>
              <p>No luxury heels match your selected filter criteria.</p>
            </div>
          </div>
        </div>
      </section>
    `;

    // Filter Logic States
    let currentFilters = {
      category: activeCategory,
      maxPrice: 1500,
      color: '',
      size: '',
      wishlist: isWishlistOnly,
      sort: 'featured'
    };

    // UI binding for filters
    const filterProducts = () => {
      let filtered = [...products];

      // Filter by wishlist
      if (currentFilters.wishlist) {
        filtered = filtered.filter(p => State.wishlist.includes(p.id));
      }

      // Filter by category
      if (currentFilters.category) {
        filtered = filtered.filter(p => p.category === currentFilters.category);
      }

      // Filter by price
      filtered = filtered.filter(p => p.price <= currentFilters.maxPrice);

      // Filter by color
      if (currentFilters.color) {
        filtered = filtered.filter(p => p.colors.some(c => c.toLowerCase().includes(currentFilters.color.toLowerCase())));
      }

      // Filter by size
      if (currentFilters.size) {
        filtered = filtered.filter(p => p.sizes.includes(parseInt(currentFilters.size)));
      }

      // Sorting
      if (currentFilters.sort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (currentFilters.sort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (currentFilters.sort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
      }

      // Render
      const grid = document.getElementById('shop-products-grid');
      const msg = document.getElementById('no-products-msg');
      const countText = document.getElementById('results-count-text');

      if (filtered.length === 0) {
        grid.classList.add('hidden');
        msg.classList.remove('hidden');
      } else {
        grid.classList.remove('hidden');
        msg.classList.add('hidden');
        this.renderProductsList(filtered, 'shop-products-grid');
      }

      countText.textContent = `Showing ${filtered.length} elegant heel${filtered.length === 1 ? '' : 's'}`;
    };

    // Event listeners
    // Category radio buttons
    const categoryRadios = document.querySelectorAll('input[name="category-filter"]');
    categoryRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        currentFilters.category = e.target.value;
        filterProducts();
      });
    });

    // Price slider
    const priceSlider = document.getElementById('price-filter-slider');
    const priceFilterVal = document.getElementById('price-filter-val');
    priceSlider.addEventListener('input', (e) => {
      currentFilters.maxPrice = parseInt(e.target.value);
      priceFilterVal.textContent = `Max: $${currentFilters.maxPrice}`;
      filterProducts();
    });

    // Colors
    const colorChips = document.querySelectorAll('#color-filter-options .color-option');
    colorChips.forEach(chip => {
      chip.addEventListener('click', () => {
        if (chip.classList.contains('active')) {
          chip.classList.remove('active');
          currentFilters.color = '';
        } else {
          colorChips.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          currentFilters.color = chip.dataset.color;
        }
        filterProducts();
      });
    });

    // Sizes
    const sizeBtns = document.querySelectorAll('#size-filter-options .size-btn-filter');
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('active')) {
          btn.classList.remove('active');
          currentFilters.size = '';
        } else {
          sizeBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentFilters.size = btn.dataset.size;
        }
        filterProducts();
      });
    });

    // Sorting
    const sortSelect = document.getElementById('sort-selector');
    sortSelect.addEventListener('change', (e) => {
      currentFilters.sort = e.target.value;
      filterProducts();
    });

    // Clear filters
    const clearBtn = document.getElementById('clear-filters-btn');
    clearBtn.addEventListener('click', () => {
      // reset forms
      priceSlider.value = 1500;
      priceFilterVal.textContent = 'Max: $1500';
      colorChips.forEach(c => c.classList.remove('active'));
      sizeBtns.forEach(b => b.classList.remove('active'));
      categoryRadios.forEach(radio => radio.value === '' ? radio.checked = true : radio.checked = false);

      currentFilters = {
        category: '',
        maxPrice: 1500,
        color: '',
        size: '',
        wishlist: false,
        sort: 'featured'
      };
      
      // Update radio check
      document.querySelector('input[name="category-filter"][value=""]').checked = true;
      filterProducts();
    });

    // Run initial filter
    filterProducts();
  },

  // --- View: Product Details Page ---
  renderProductDetails(params = {}) {
    const productId = parseInt(params.id) || 1;
    const product = products.find(p => p.id === productId);
    
    if (!product) {
      document.getElementById('app-view').innerHTML = `<div class="container section-padding text-center"><h2>Product not found.</h2><a href="#shop" class="btn btn-primary" style="margin-top:2rem;">Return to Shop</a></div>`;
      return;
    }

    // Add to recently viewed list
    State.addRecentlyViewed(product.id);

    const appContainer = document.getElementById('app-view');

    appContainer.innerHTML = `
      <section class="section-padding container">
        <div class="product-details-grid">
          <!-- Left: Gallery -->
          <div class="details-gallery">
            <div class="details-main-img-container" id="details-main-img-wrap">
              <img src="${product.images[0]}" alt="${product.name}" class="details-main-img" id="details-zoom-img">
            </div>
            
            <div class="details-thumbs">
              ${product.images.map((img, index) => `
                <div class="details-thumb ${index === 0 ? 'active' : ''}" data-img="${img}">
                  <img src="${img}" alt="${product.name} alternate view">
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Right: Info -->
          <div class="details-info">
            <div class="details-header">
              <span class="details-tagline">${product.tagline}</span>
              <h1 class="details-title">${product.name}</h1>
              <div class="details-meta-row">
                <span class="details-price">$${product.price}</span>
                <div class="details-rating">
                  <i data-lucide="star"></i>
                  <span>${product.rating} (${product.reviewsCount} reviews)</span>
                </div>
              </div>
            </div>

            <div class="details-body">
              <p class="details-description">${product.description}</p>
              
              <!-- Color Selector -->
              <div class="details-option-block">
                <span class="option-label">Available Color</span>
                <div class="color-chips-details" id="details-color-options">
                  ${product.colors.map((color, index) => `
                    <button class="color-chip-details ${index === 0 ? 'active' : ''}" data-val="${color}">${color}</button>
                  `).join('')}
                </div>
              </div>

              <!-- Size Selector -->
              <div class="details-option-block" style="margin-top: 1.5rem;">
                <span class="option-label">Select Size</span>
                <div class="size-chips-details" id="details-size-options">
                  ${product.sizes.map((size) => `
                    <button class="size-chip-details" data-val="${size}">${size}</button>
                  `).join('')}
                </div>
              </div>

              <!-- Quantity Selector & Actions -->
              <div class="quantity-checkout-row">
                <div class="quantity-control-details">
                  <button id="qty-minus-btn"><i data-lucide="minus" style="width: 16px; height: 16px;"></i></button>
                  <span id="qty-details-val">1</span>
                  <button id="qty-plus-btn"><i data-lucide="plus" style="width: 16px; height: 16px;"></i></button>
                </div>
              </div>

              <div class="details-actions">
                <button class="btn btn-primary" id="details-add-to-cart-btn"><i data-lucide="shopping-bag" style="margin-right:0.5rem; width:18px;"></i> Add to Cart</button>
                
                <div class="details-secondary-actions">
                  <button class="btn btn-secondary" id="details-buy-now-btn">Buy Now</button>
                  <button class="btn btn-secondary" id="details-wishlist-btn">
                    <i data-lucide="heart" style="margin-right:0.5rem; width:18px;" class="${State.isInWishlist(product.id) ? 'fill-current text-red-500' : ''}"></i> Wishlist
                  </button>
                </div>
              </div>
            </div>

            <!-- Accodion specifications -->
            <div class="details-accordion">
              <div class="accordion-item active">
                <button class="accordion-header">Handcrafted Details <i data-lucide="chevron-down"></i></button>
                <div class="accordion-content" style="height: auto; padding-bottom: 1.5rem;">
                  <ul>
                    <li><strong>Material:</strong> ${product.details.material}</li>
                    <li><strong>Heel Height:</strong> ${product.details.heelHeight}</li>
                    <li><strong>Origin:</strong> ${product.details.origin}</li>
                  </ul>
                </div>
              </div>
              
              <div class="accordion-item">
                <button class="accordion-header">Patented Fit & Sizing <i data-lucide="chevron-down"></i></button>
                <div class="accordion-content">
                  <p style="padding:0.5rem 0;">${product.details.fit}</p>
                </div>
              </div>

              <div class="accordion-item">
                <button class="accordion-header">LAVÉLORA Delivery & Returns <i data-lucide="chevron-down"></i></button>
                <div class="accordion-content">
                  <p style="padding:0.5rem 0;">Complimentary courier shipping on all orders. Return shipping is free of charge globally on unworn items returned in original packaging within 30 days.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- AI Product Recommendations Section -->
        <div style="margin-top: 8rem;">
          <div class="section-header" style="margin-bottom: 4rem;">
            <h2>AI recommendations for you</h2>
            <p>Based on your viewing history and stylistic matches.</p>
          </div>
          <div class="product-grid" id="ai-recs-grid">
            <!-- Dynamically loaded recommendations -->
          </div>
        </div>

        <!-- Customer reviews list -->
        <div style="margin-top: 8rem; border-top: 1px solid var(--border-color); padding-top: 6rem;">
          <h2 style="font-size: 2rem; margin-bottom: 3rem;">Customer Reviews</h2>
          <div style="display: flex; flex-direction: column; gap: 2rem;">
            ${product.reviews.length > 0 ? product.reviews.map(review => `
              <div class="testimonial-card" style="box-shadow:none; border-color:var(--border-color); padding:2rem;">
                <div class="testimonial-stars" style="margin-bottom:0.5rem;">
                  ${Array(review.rating).fill('<i data-lucide="star" style="width:14px; height:14px; fill:var(--star-color); color:var(--star-color)"></i>').join('')}
                </div>
                <p style="font-size:1rem; font-style:normal; line-height: 1.6;">"${review.comment}"</p>
                <p style="font-size:0.8rem; color:var(--text-muted); margin-top:1rem;">By <strong>${review.user}</strong> on ${review.date}</p>
              </div>
            `).join('') : `
              <p style="color:var(--text-secondary); text-align:center; padding: 2rem 0;">No reviews written for this product yet. Be the first to share your experience!</p>
            `}
          </div>
        </div>
      </section>
    `;

    // Gallery switching logic
    const mainImg = document.getElementById('details-zoom-img');
    const thumbs = document.querySelectorAll('.details-thumb');
    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        mainImg.src = thumb.dataset.img;
      });
    });

    // Image Zoom Logic
    const mainImgWrap = document.getElementById('details-main-img-wrap');
    mainImgWrap.addEventListener('mousemove', (e) => {
      const { left, top, width, height } = mainImgWrap.getBoundingClientRect();
      const x = ((e.clientX - left) / width) * 100;
      const y = ((e.clientY - top) / height) * 100;
      mainImg.style.transformOrigin = `${x}% ${y}%`;
      mainImg.style.transform = 'scale(2)';
    });

    mainImgWrap.addEventListener('mouseleave', () => {
      mainImg.style.transform = 'scale(1)';
    });

    // Active Options variables
    let selectedColor = product.colors[0];
    let selectedSize = '';
    let selectedQty = 1;

    // Color buttons toggle
    const colorBtns = document.querySelectorAll('#details-color-options .color-chip-details');
    colorBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        colorBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedColor = btn.dataset.val;
      });
    });

    // Size buttons toggle
    const sizeBtns = document.querySelectorAll('#details-size-options .size-chip-details');
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sizeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.dataset.val;
      });
    });

    // Quantity selectors logic
    const qtyMinus = document.getElementById('qty-minus-btn');
    const qtyPlus = document.getElementById('qty-plus-btn');
    const qtyVal = document.getElementById('qty-details-val');

    qtyMinus.addEventListener('click', () => {
      if (selectedQty > 1) {
        selectedQty--;
        qtyVal.textContent = selectedQty;
      }
    });

    qtyPlus.addEventListener('click', () => {
      selectedQty++;
      qtyVal.textContent = selectedQty;
    });

    // Add to cart click
    const addCartBtn = document.getElementById('details-add-to-cart-btn');
    addCartBtn.addEventListener('click', () => {
      if (!selectedSize) {
        State.showToast('Please select a size', 'error');
        return;
      }
      State.addToCart(product.id, parseInt(selectedSize), selectedColor, selectedQty);
    });

    // Buy now click
    const buyNowBtn = document.getElementById('details-buy-now-btn');
    buyNowBtn.addEventListener('click', () => {
      if (!selectedSize) {
        State.showToast('Please select a size', 'error');
        return;
      }
      State.addToCart(product.id, parseInt(selectedSize), selectedColor, selectedQty);
      // Wait for state change, navigate to cart
      setTimeout(() => {
        location.hash = '#orders';
      }, 100);
    });

    // Wishlist click
    const wishlistBtn = document.getElementById('details-wishlist-btn');
    wishlistBtn.addEventListener('click', () => {
      State.toggleWishlist(product.id);
      const icon = wishlistBtn.querySelector('i');
      if (State.isInWishlist(product.id)) {
        icon.classList.add('fill-current', 'text-red-500');
      } else {
        icon.classList.remove('fill-current', 'text-red-500');
      }
    });

    // Accordion interaction
    const accordions = document.querySelectorAll('.accordion-header');
    accordions.forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all
        document.querySelectorAll('.accordion-item').forEach(i => {
          i.classList.remove('active');
          i.querySelector('.accordion-content').style.height = '0';
        });

        if (!isActive) {
          item.classList.add('active');
          const content = item.querySelector('.accordion-content');
          content.style.height = 'auto';
        }
      });
    });

    // Load AI recommendations
    // Filter recommendations by same category or rate above 4.7
    const recs = products
      .filter(p => p.id !== product.id && (p.category === product.category || p.rating >= 4.8))
      .slice(0, 4);
    this.renderProductsList(recs, 'ai-recs-grid');
  },

  // --- View: Orders, Checkout & Cart ---
  renderOrders() {
    const appContainer = document.getElementById('app-view');
    
    // Check if cart is empty
    if (State.cart.length === 0) {
      appContainer.innerHTML = `
        <section class="section-padding container text-center">
          <div style="max-width:500px; margin: 0 auto;">
            <i data-lucide="shopping-bag" style="width: 80px; height: 80px; color: var(--text-muted); margin-bottom: 2rem;"></i>
            <h2 style="font-size:2.5rem; margin-bottom:1rem;">Your bag is empty</h2>
            <p style="color:var(--text-secondary); margin-bottom:3rem;">You haven't added any luxury heels to your shopping bag yet.</p>
            <a href="#shop" class="btn btn-primary">Discover the Collection</a>
          </div>
        </section>
      `;
      return;
    }

    const subtotal = State.getCartSubtotal();
    const discount = State.coupon ? subtotal * State.coupon.discount : 0;
    const shipping = subtotal > 1500 ? 0 : 45; // Free shipping over $1500
    const tax = (subtotal - discount) * 0.08; // 8% sales tax
    const total = subtotal - discount + shipping + tax;

    appContainer.innerHTML = `
      <section class="section-padding container">
        <div class="section-header" style="margin-bottom: 3rem;">
          <h2>Your Shopping Bag</h2>
          <p>Review your bag and complete your order.</p>
        </div>

        <div class="checkout-grid">
          <!-- Left: Checkout Billing details -->
          <div>
            <!-- Shopping bag items table list -->
            <div style="background-color: var(--bg-secondary); border-radius: var(--border-radius-lg); border: 1px solid var(--border-color); padding: 3rem; margin-bottom: 3rem;">
              <h3 style="font-size: 1.5rem; font-family:'Poppins', sans-serif; font-weight:600; margin-bottom:2rem;">Selected Items</h3>
              
              <div style="display:flex; flex-direction:column; gap:2rem;">
                ${State.cart.map(item => {
                  const product = products.find(p => p.id === item.id);
                  if (!product) return '';
                  return `
                    <div class="cart-item" style="border-bottom: 1px solid var(--border-color); padding-bottom: 1.5rem; margin-bottom: 0;">
                      <div class="cart-item-image">
                        <img src="${product.images[0]}" alt="${product.name}">
                      </div>
                      <div class="cart-item-details">
                        <div>
                          <h4 class="cart-item-title"><a href="#product?id=${product.id}">${product.name}</a></h4>
                          <p class="cart-item-variant">Size: ${item.size} | Color: ${item.color}</p>
                        </div>
                        <div class="cart-item-qty-price">
                          <div class="qty-selector">
                            <button class="qty-btn" onclick="State.updateQuantity(${product.id}, ${item.size}, '${item.color}', ${item.quantity - 1})"><i data-lucide="minus" style="width:14px; height:14px;"></i></button>
                            <span class="qty-value">${item.quantity}</span>
                            <button class="qty-btn" onclick="State.updateQuantity(${product.id}, ${item.size}, '${item.color}', ${item.quantity + 1})"><i data-lucide="plus" style="width:14px; height:14px;"></i></button>
                          </div>
                          <span class="cart-item-price">$${product.price * item.quantity}</span>
                        </div>
                        <button class="cart-item-remove" onclick="State.removeFromCart(${product.id}, ${item.size}, '${item.color}')">
                          <i data-lucide="trash-2" style="width:12px; height:12px;"></i> Remove
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Shipping address form -->
            <div class="checkout-card">
              <h3>Shipping Information</h3>
              <form id="checkout-shipping-form" class="checkout-form">
                <div class="form-row">
                  <div class="form-group">
                    <label for="checkout-name">Full Name</label>
                    <input type="text" id="checkout-name" required placeholder="Olivia Sterling">
                  </div>
                  <div class="form-group">
                    <label for="checkout-email">Email Address</label>
                    <input type="email" id="checkout-email" required placeholder="olivia@luxury.com">
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label for="checkout-phone">Phone Number</label>
                    <input type="tel" id="checkout-phone" required placeholder="+1 (555) 123-4567">
                  </div>
                  <div class="form-group">
                    <label for="checkout-country">Country</label>
                    <select id="checkout-country" required>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="France">France</option>
                      <option value="Italy">Italy</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                    </select>
                  </div>
                </div>
                <div class="form-group">
                  <label for="checkout-address">Delivery Address</label>
                  <input type="text" id="checkout-address" required placeholder="742 Fifth Avenue, Penthouse B">
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label for="checkout-city">City</label>
                    <input type="text" id="checkout-city" required placeholder="New York">
                  </div>
                  <div class="form-group">
                    <label for="checkout-state">State / Province</label>
                    <input type="text" id="checkout-state" required placeholder="NY">
                  </div>
                  <div class="form-group">
                    <label for="checkout-zip">ZIP / Postal Code</label>
                    <input type="text" id="checkout-zip" required placeholder="10019">
                  </div>
                </div>

                <h3 style="font-size: 1.5rem; font-family:'Poppins', sans-serif; font-weight:600; margin-top: 3rem; margin-bottom: 1.5rem;">Payment Method</h3>
                <div class="payment-grid">
                  <label class="payment-label-card">
                    <input type="radio" name="payment-method" value="Card" checked>
                    <i data-lucide="credit-card" style="width:24px; height:24px;"></i>
                    <span>Credit / Debit Card</span>
                  </label>
                  <label class="payment-label-card">
                    <input type="radio" name="payment-method" value="PayPal">
                    <i data-lucide="arrow-right-left" style="width:24px; height:24px;"></i>
                    <span>PayPal</span>
                  </label>
                  <label class="payment-label-card">
                    <input type="radio" name="payment-method" value="ApplePay">
                    <i data-lucide="smartphone" style="width:24px; height:24px;"></i>
                    <span>Apple / Google Pay</span>
                  </label>
                </div>
                
                <div id="credit-card-fields" style="margin-top: 1.5rem; border-top:1px solid var(--border-color); padding-top:1.5rem; display:flex; flex-direction:column; gap:1.25rem;">
                  <div class="form-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="••••  ••••  ••••  ••••" style="letter-spacing:2px;">
                  </div>
                  <div class="form-row">
                    <div class="form-group">
                      <label>Expiry Date</label>
                      <input type="text" placeholder="MM / YY">
                    </div>
                    <div class="form-group">
                      <label>CVV</label>
                      <input type="password" placeholder="•••">
                    </div>
                  </div>
                </div>

                <button type="submit" class="btn btn-primary btn-block" style="margin-top: 3rem; padding: 1.25rem 2rem;">Place Secure Order • $${total.toFixed(2)}</button>
              </form>
            </div>
          </div>

          <!-- Right: Summary Box -->
          <div class="order-summary-box">
            <h3>Order Summary</h3>
            
            <div class="summary-items-list">
              ${State.cart.map(item => {
                const product = products.find(p => p.id === item.id);
                if (!product) return '';
                return `
                  <div class="summary-item-row">
                    <span class="summary-item-name">${product.name} <span class="summary-item-qty">x${item.quantity}</span></span>
                    <span class="summary-item-val">$${product.price * item.quantity}</span>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Coupon Input -->
            <div class="coupon-box">
              <input type="text" id="coupon-input" placeholder="Promo Code" value="${State.coupon ? State.coupon.code : ''}" ${State.coupon ? 'disabled' : ''}>
              ${State.coupon ? `
                <button class="btn btn-secondary" onclick="State.removeCoupon()">Remove</button>
              ` : `
                <button class="btn btn-secondary" onclick="UI.handleApplyCoupon()">Apply</button>
              `}
            </div>

            <!-- Summary Breakdown -->
            <div class="summary-breakdown">
              <div class="breakdown-row">
                <span>Subtotal</span>
                <span>$${subtotal}</span>
              </div>
              
              ${State.coupon ? `
                <div class="breakdown-row discount">
                  <span>Promo Discount (10%)</span>
                  <span>-$${discount.toFixed(2)}</span>
                </div>
              ` : ''}
              
              <div class="breakdown-row">
                <span>Luxury Shipping</span>
                <span>${shipping === 0 ? 'Complimentary' : `$${shipping}`}</span>
              </div>
              <div class="breakdown-row">
                <span>Estimated Tax (8%)</span>
                <span>$${tax.toFixed(2)}</span>
              </div>
            </div>

            <div class="total-row">
              <span>Grand Total</span>
              <span>$${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </section>
    `;

    // Bind billing forms submit
    const checkoutForm = document.getElementById('checkout-shipping-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.renderOrderSuccess();
      });
    }

    // Toggle credit card fields based on payment selection
    const paymentRadios = document.querySelectorAll('input[name="payment-method"]');
    const ccFields = document.getElementById('credit-card-fields');
    paymentRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        if (e.target.value === 'Card') {
          ccFields.classList.remove('hidden');
        } else {
          ccFields.classList.add('hidden');
        }
      });
    });
  },

  handleApplyCoupon() {
    const input = document.getElementById('coupon-input');
    if (input) {
      State.applyCoupon(input.value);
    }
  },

  renderOrderSuccess() {
    const appContainer = document.getElementById('app-view');
    const orderNumber = Math.floor(100000 + Math.random() * 900000);
    
    appContainer.innerHTML = `
      <section class="section-padding container">
        <div class="order-success-panel">
          <div class="success-icon-container">
            <i data-lucide="check" style="width: 48px; height: 48px;"></i>
          </div>
          <h2>Thank You</h2>
          <p style="font-size: 1.1rem; color: var(--text-secondary);">Your luxury order has been placed successfully.</p>
          
          <div style="background-color: var(--bg-primary); border-radius: var(--border-radius-md); border:1px solid var(--border-color); padding: 1.5rem; margin-bottom: 2.5rem; text-align: left;">
            <p style="margin-bottom:0.5rem;"><strong>Order Number:</strong> #LV-${orderNumber}</p>
            <p style="margin-bottom:0.5rem;"><strong>Estimated Delivery:</strong> 3-5 Business Days (Complimentary Express)</p>
            <p>A shipping confirmation email with tracking details will be sent to you shortly.</p>
          </div>

          <a href="#shop" class="btn btn-primary">Continue Shopping</a>
        </div>
      </section>
    `;

    // Clear shopping cart
    State.clearCart();
    
    // Refresh icons
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  },

  // --- View: About Us ---
  renderAbout() {
    const appContainer = document.getElementById('app-view');
    
    appContainer.innerHTML = `
      <section class="section-padding container">
        <div class="about-hero" style="background-image: url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600')">
          <div class="about-hero-content">
            <h1>Our Legacy</h1>
            <p>Crafting timeless beauty, one step at a time.</p>
          </div>
        </div>

        <!-- Narrative -->
        <div class="narrative-row">
          <div class="narrative-content">
            <h2>The Story of LAVÉLORA</h2>
            <p>Founded in 2021 in the heart of Florence, Italy, LAVÉLORA was born from a singular vision: to create luxury high heels that combine striking fashion silhouettes with revolutionary orthopedic comfort.</p>
            <p>We believe that elegance should never require sacrifice. Our design lab in Tuscany spent three years researching biomechanics to construct our signature multi-density memory-foam insoles, which are seamlessly integrated into our ultra-slender stilettos.</p>
            <p>Today, every pair of LAVÉLORA heels is individually crafted by third-generation Italian shoemakers using responsibly sourced Tuscan leathers and hand-placed crystals, creating art for your feet.</p>
          </div>
          <div class="narrative-image">
            <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800" alt="Lavelora Studio Design">
          </div>
        </div>

        <!-- Mission Vision Values -->
        <div class="mission-vision-grid">
          <div class="mv-card">
            <i data-lucide="compass" class="mv-icon"></i>
            <h3>Our Mission</h3>
            <p>To empower women globally by designing elite footwear that blends high-fashion architectural silhouettes with unparalleled structural comfort.</p>
          </div>
          <div class="mv-card">
            <i data-lucide="eye" class="mv-icon"></i>
            <h3>Our Vision</h3>
            <p>To redefine luxury shoe design as an intersection of couture aesthetics, biomechanical wellness, and carbon-neutral, artisanal craftsmanship.</p>
          </div>
          <div class="mv-card">
            <i data-lucide="heart" class="mv-icon"></i>
            <h3>Our Values</h3>
            <p>Artisanal heritage, cruelty-free tanneries, continuous comfort innovation, and absolute pricing transparency in high fashion.</p>
          </div>
        </div>

        <!-- Company Timeline -->
        <div class="timeline-section">
          <div class="section-header">
            <h2>Our Timeline</h2>
            <p>A history of innovations, awards, and design milestones.</p>
          </div>

          <div class="timeline">
            <div class="timeline-item left">
              <div class="timeline-card">
                <div class="timeline-year">2021</div>
                <h4>The Foundation</h4>
                <p>LAVÉLORA is established in Florence, Italy, by designer Aurelia Vance and orthopedic engineer Dr. Enzo Rossi.</p>
              </div>
            </div>

            <div class="timeline-item right">
              <div class="timeline-card">
                <div class="timeline-year">2023</div>
                <h4>The First Collection</h4>
                <p>After 36 months of biomechanics research, the 'Comfort-Arch Stiletto' line launches, selling out its first run in hours.</p>
              </div>
            </div>

            <div class="timeline-item left">
              <div class="timeline-card">
                <div class="timeline-year">2024</div>
                <h4>Milan Couture Award</h4>
                <p>Awarded 'Most Innovative Luxury Footwear Brand' at the Milan Fashion Design Fair.</p>
              </div>
            </div>

            <div class="timeline-item right">
              <div class="timeline-card">
                <div class="timeline-year">2026</div>
                <h4>Global expansion</h4>
                <p>LAVÉLORA goes completely carbon neutral, launching flagship digital luxury stores in New York, Tokyo, and London.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  // --- View: Contact Us ---
  renderContact() {
    const appContainer = document.getElementById('app-view');
    
    appContainer.innerHTML = `
      <section class="section-padding container">
        <div class="section-header">
          <h2>Contact Us</h2>
          <p>We are delighted to assist you with style guidance, sizing consults, or order assistance.</p>
        </div>

        <div class="contact-grid">
          <!-- Left: Contact info and map -->
          <div class="contact-info-block">
            <div class="contact-info-card">
              <div class="contact-info-icon"><i data-lucide="map-pin"></i></div>
              <div class="contact-info-details">
                <h4>Atelier Address</h4>
                <p>Viale dei Colli, 14, 50125 Firenze FI, Italy</p>
                <p>Corporate Office: 742 Fifth Ave, New York, NY 10019</p>
              </div>
            </div>

            <div class="contact-info-card">
              <div class="contact-info-icon"><i data-lucide="phone"></i></div>
              <div class="contact-info-details">
                <h4>Telephone Support</h4>
                <p>+39 (055) 123-4567 (Italy Direct)</p>
                <p>+1 (800) 987-LVLR (Toll-Free USA)</p>
              </div>
            </div>

            <div class="contact-info-card">
              <div class="contact-info-icon"><i data-lucide="mail"></i></div>
              <div class="contact-info-details">
                <h4>Email Inquiries</h4>
                <p>concierge@lavelora.com (Customer Care)</p>
                <p>showroom@lavelora.com (Press & Wholesale)</p>
              </div>
            </div>

            <div class="contact-info-card">
              <div class="contact-info-icon"><i data-lucide="clock"></i></div>
              <div class="contact-info-details">
                <h4>Business Hours</h4>
                <p>Monday - Friday: 9:00 AM - 6:00 PM CET</p>
                <p>Saturday: 10:00 AM - 4:00 PM CET</p>
              </div>
            </div>

            <!-- Styled Map Mockup -->
            <div class="map-placeholder">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200" alt="Map Florence Italy" class="map-fallback-img">
              <div class="map-overlay-card">
                <h4>LAVÉLORA Atelier</h4>
                <p>Florence, Italy</p>
                <a href="https://maps.google.com" target="_blank" style="font-size: 0.75rem; color: var(--accent); text-transform: uppercase; font-weight:600; margin-top:0.5rem; display:block;">Get Directions</a>
              </div>
            </div>
          </div>

          <!-- Right: Message Form -->
          <div class="checkout-card">
            <h3>Send a Message</h3>
            <form id="contact-form" class="checkout-form">
              <div class="form-group">
                <label for="contact-name">Your Name</label>
                <input type="text" id="contact-name" required placeholder="Aurelia Dupont">
              </div>
              <div class="form-group">
                <label for="contact-email">Email Address</label>
                <input type="email" id="contact-email" required placeholder="aurelia@fashion.com">
              </div>
              <div class="form-group">
                <label for="contact-phone">Phone Number (Optional)</label>
                <input type="tel" id="contact-phone" placeholder="+33 6 1234 5678">
              </div>
              <div class="form-group">
                <label for="contact-subject">Subject</label>
                <input type="text" id="contact-subject" required placeholder="Sizing consultation request">
              </div>
              <div class="form-group">
                <label for="contact-message">Message</label>
                <textarea id="contact-message" required placeholder="Write your inquiry here..." style="background-color: var(--bg-primary); border:1px solid var(--border-color); border-radius:var(--border-radius-sm); padding:1rem; min-height: 150px; font-family: inherit; color: var(--text-primary); resize: none;"></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-block" style="margin-top:1.5rem;">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    `;

    // Bind form submit
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        State.showToast('Thank you! Our concierge will contact you within 24 hours.');
        contactForm.reset();
      });
    }
  },

  // --- Sub-Renderers & Utility DOM builders ---
  renderProductsList(productsList, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = productsList.map(product => this.renderProductCard(product)).join('');
  },

  renderProductCard(product) {
    const isWish = State.isInWishlist(product.id);
    const discountPct = product.originalPrice > product.price 
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
      : 0;

    return `
      <div class="product-card">
        ${product.isNew ? `<span class="product-badge">New</span>` : ''}
        ${discountPct > 0 ? `<span class="product-badge" style="background-color:var(--error); left:${product.isNew ? '75px' : '15px'}">-${discountPct}%</span>` : ''}
        
        <button class="wishlist-toggle ${isWish ? 'active' : ''}" onclick="State.toggleWishlist(${product.id}); this.classList.toggle('active')" aria-label="Add to wishlist">
          <i data-lucide="heart" class="${isWish ? 'fill-current' : ''}"></i>
        </button>

        <div class="product-image-container">
          <img src="${product.images[0]}" alt="${product.name}" class="product-image">
          <button class="product-quickview-btn" onclick="UI.openQuickView(${product.id})">Quick View</button>
        </div>

        <div class="product-info">
          <div class="product-meta">
            <span class="product-category">${product.category}</span>
            <div class="product-rating">
              <i data-lucide="star"></i>
              <span>${product.rating}</span>
            </div>
          </div>

          <h3 class="product-title"><a href="#product?id=${product.id}">${product.name}</a></h3>
          <p class="product-description">${product.description}</p>

          <div class="product-sizes-preview">
            <p class="sizes-label">Sizes</p>
            <div class="sizes-chips">
              ${product.sizes.map(size => `<span class="size-chip-sm">${size}</span>`).join('')}
            </div>
          </div>

          <div class="product-footer">
            <div class="product-price">
              <span>$${product.price}</span>
              ${discountPct > 0 ? `<span class="price-original">$${product.originalPrice}</span>` : ''}
            </div>
          </div>

          <div class="product-card-actions">
            <!-- Default select first size and add -->
            <button class="btn btn-secondary" onclick="State.addToCart(${product.id}, ${product.sizes[0]}, '${product.colors[0]}', 1)">Add to Bag</button>
            <a href="#product?id=${product.id}" class="btn btn-primary" style="color:#ffffff;">Buy Now</a>
          </div>
        </div>
      </div>
    `;
  },

  // Open Quick View Overlay Modal
  openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modalBody = document.getElementById('quickview-body');
    const modal = document.getElementById('quickview-modal');

    modalBody.innerHTML = `
      <div class="product-details-grid" style="gap:2.5rem; grid-template-columns: 1fr 1fr;">
        <div class="details-gallery">
          <div class="details-main-img-container" style="height: 400px; cursor:default;">
            <img src="${product.images[0]}" alt="${product.name}" class="details-main-img">
          </div>
        </div>
        
        <div class="details-info" style="justify-content:center;">
          <span class="details-tagline">${product.tagline}</span>
          <h2 style="font-size:2rem; margin-bottom:0.5rem; font-family:'Playfair Display', serif;">${product.name}</h2>
          <p style="font-weight:600; font-size:1.4rem; margin-bottom:1rem;">$${product.price}</p>
          <p style="color:var(--text-secondary); font-size:0.9rem; margin-bottom:1.5rem; line-height: 1.6;">${product.description}</p>
          
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <div class="product-sizes-preview">
              <p class="sizes-label">Available Sizes</p>
              <div class="sizes-chips">
                ${product.sizes.map(size => `<span class="size-chip-sm" style="font-size:0.85rem; padding: 0.25rem 0.65rem;">${size}</span>`).join('')}
              </div>
            </div>
            
            <div style="margin-top:1rem; display:flex; gap:1rem;">
              <a href="#product?id=${product.id}" class="btn btn-primary" onclick="UI.closeQuickView()" style="flex:1; padding:0.75rem 1.5rem; font-size:0.9rem;">View Full Details</a>
              <button class="btn btn-secondary" onclick="State.addToCart(${product.id}, ${product.sizes[0]}, '${product.colors[0]}', 1); UI.closeQuickView()" style="flex:1; padding:0.75rem 1.5rem; font-size:0.9rem;">Add to Bag</button>
            </div>
          </div>
        </div>
      </div>
    `;

    modal.classList.add('open');
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  },

  closeQuickView() {
    const modal = document.getElementById('quickview-modal');
    if (modal) {
      modal.classList.remove('open');
    }
  },

  // Redraw Items Inside Cart Drawer
  updateCartDrawer() {
    const cartItemsWrapper = document.getElementById('drawer-cart-items');
    const summaryBlock = document.getElementById('drawer-cart-summary');
    const qtyBadge = document.getElementById('cart-count');
    const drawerQtyVal = document.getElementById('drawer-cart-total-qty');
    const subtotalText = document.getElementById('drawer-subtotal-val');

    const totalQty = State.getCartCount();
    const subtotal = State.getCartSubtotal();

    // Badges update
    if (qtyBadge) qtyBadge.textContent = totalQty;
    if (drawerQtyVal) drawerQtyVal.textContent = totalQty;
    if (subtotalText) subtotalText.textContent = `$${subtotal.toFixed(2)}`;

    if (totalQty === 0) {
      if (summaryBlock) summaryBlock.classList.add('hidden');
      if (cartItemsWrapper) {
        cartItemsWrapper.innerHTML = `
          <div class="empty-cart-message">
            <i data-lucide="shopping-bag"></i>
            <p>Your shopping bag is empty</p>
            <a href="#shop" class="btn btn-primary" onclick="document.getElementById('cart-drawer-close').click()">Shop Our Heels</a>
          </div>
        `;
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
      return;
    }

    if (summaryBlock) summaryBlock.classList.remove('hidden');

    if (cartItemsWrapper) {
      cartItemsWrapper.innerHTML = State.cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return '';
        return `
          <div class="cart-item">
            <div class="cart-item-image">
              <img src="${product.images[0]}" alt="${product.name}">
            </div>
            <div class="cart-item-details">
              <div>
                <h4 class="cart-item-title"><a href="#product?id=${product.id}" onclick="document.getElementById('cart-drawer-close').click()">${product.name}</a></h4>
                <p class="cart-item-variant">Size: ${item.size} | Color: ${item.color}</p>
              </div>
              <div class="cart-item-qty-price">
                <div class="qty-selector">
                  <button class="qty-btn" onclick="State.updateQuantity(${product.id}, ${item.size}, '${item.color}', ${item.quantity - 1})"><i data-lucide="minus" style="width:12px; height:12px;"></i></button>
                  <span class="qty-value">${item.quantity}</span>
                  <button class="qty-btn" onclick="State.updateQuantity(${product.id}, ${item.size}, '${item.color}', ${item.quantity + 1})"><i data-lucide="plus" style="width:12px; height:12px;"></i></button>
                </div>
                <span class="cart-item-price">$${product.price * item.quantity}</span>
              </div>
              <button class="cart-item-remove" onclick="State.removeFromCart(${product.id}, ${item.size}, '${item.color}')">
                <i data-lucide="trash-2" style="width:12px; height:12px;"></i> Remove
              </button>
            </div>
          </div>
        `;
      }).join('');
      
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
  },

  updateWishlistBadges() {
    const wishlistBadge = document.getElementById('wishlist-count');
    if (wishlistBadge) {
      wishlistBadge.textContent = State.wishlist.length;
    }
  },

  handleNewsletterSubmit(e) {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (input) {
      State.showToast(`Thank you! ${input.value} is subscribed for early access.`);
      e.target.reset();
    }
  }
};

// Listen to State updates to sync Cart Drawer & Wishlist Badge
window.addEventListener('cart-changed', () => {
  UI.updateCartDrawer();
  
  // If we are currently in orders view, redraw it to sync quantities
  const hash = window.location.hash;
  if (hash.startsWith('#orders') && typeof Router !== 'undefined') {
    UI.renderOrders();
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
});

window.addEventListener('wishlist-changed', () => {
  UI.updateWishlistBadges();
  
  // If we are currently in shop filtered by wishlist, redraw
  const hash = window.location.hash;
  if (hash.includes('wishlist=true') && typeof Router !== 'undefined') {
    UI.renderShop({ wishlist: 'true' });
  }
});
