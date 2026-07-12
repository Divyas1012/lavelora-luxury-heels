// LAVÉLORA - App Entry Point & Core Global Interactions
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Initialize Global UI Badges & Cart Drawer
  if (typeof UI !== 'undefined') {
    UI.updateCartDrawer();
    UI.updateWishlistBadges();
  }

  // 2. Initialize Routing
  if (typeof Router !== 'undefined') {
    Router.init();
  }

  // 3. Header Scroll Behavior (Sticky Transparent -> Solid White)
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 4. Dark/Light Theme Toggle Action
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      if (typeof State !== 'undefined') {
        State.toggleTheme();
      }
    });
  }

  // 5. Shopping Cart Drawer Toggle Actions
  const cartToggleBtn = document.getElementById('cart-toggle-btn');
  const cartCloseBtn = document.getElementById('cart-drawer-close');
  const cartOverlay = document.getElementById('cart-drawer-overlay');
  const cartDrawer = document.getElementById('cart-drawer');
  const continueShoppingBtn = document.getElementById('drawer-continue-shopping');

  const openCartDrawer = () => {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
  };

  const closeCartDrawer = () => {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
  };

  if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCartDrawer);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);
  if (continueShoppingBtn) continueShoppingBtn.addEventListener('click', closeCartDrawer);

  // 6. Mobile Navigation Drawer Toggle Actions
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      const menuIcon = mobileMenuBtn.querySelector('.menu-open-icon');
      const closeIcon = mobileMenuBtn.querySelector('.menu-close-icon');

      if (isOpen) {
        mobileDrawer.classList.remove('open');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      } else {
        mobileDrawer.classList.add('open');
        menuIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
      }
    });
  }

  // Bind click on mobile nav links to close drawer
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        mobileMenuBtn.click(); // Simulates close toggle
      }
    });
  });

  // 7. Global Search Overlay Panel Logic
  const searchToggleBtn = document.getElementById('search-toggle-btn');
  const searchCloseBtn = document.getElementById('search-close-btn');
  const searchPanel = document.getElementById('search-panel');
  const searchInput = document.getElementById('global-search-input');
  const suggestionsBox = document.getElementById('search-suggestions');

  if (searchToggleBtn && searchPanel) {
    searchToggleBtn.addEventListener('click', () => {
      searchPanel.classList.add('open');
      setTimeout(() => searchInput.focus(), 200); // Focus input after panel transition
    });
  }

  if (searchCloseBtn && searchPanel) {
    searchCloseBtn.addEventListener('click', () => {
      searchPanel.classList.remove('open');
      searchInput.value = '';
      suggestionsBox.classList.add('hidden');
    });
  }

  // Live search input filtering
  if (searchInput && suggestionsBox) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      
      if (!query) {
        suggestionsBox.classList.add('hidden');
        suggestionsBox.innerHTML = '';
        return;
      }

      // Filter products by query name, description, or category
      const matches = products.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      ).slice(0, 5); // Limit suggestions to top 5 matches

      if (matches.length === 0) {
        suggestionsBox.innerHTML = `<div style="padding:0.75rem; font-size:0.9rem; color:var(--text-muted);">No luxury heels match "${e.target.value}"</div>`;
      } else {
        suggestionsBox.innerHTML = matches.map(p => `
          <div class="suggestion-item" onclick="location.hash='#product?id=${p.id}'">
            <img src="${p.images[0]}" alt="${p.name}" class="suggestion-image">
            <div class="suggestion-info">
              <h5>${p.name}</h5>
              <p>${p.category} | $${p.price}</p>
            </div>
          </div>
        `).join('');
      }
      suggestionsBox.classList.remove('hidden');
    });
  }

  // 8. Quick View Modal Close handlers
  const quickviewClose = document.getElementById('quickview-close');
  const quickviewOverlay = document.getElementById('quickview-overlay');

  if (quickviewClose) quickviewClose.addEventListener('click', () => UI.closeQuickView());
  if (quickviewOverlay) quickviewOverlay.addEventListener('click', () => UI.closeQuickView());

  // 9. Footer Newsletter Form Binding
  const footerNewsletterForm = document.getElementById('footer-newsletter-form');
  if (footerNewsletterForm) {
    footerNewsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = footerNewsletterForm.querySelector('input');
      if (emailInput && typeof State !== 'undefined') {
        State.showToast(`Subscribed successfully: ${emailInput.value}`);
        footerNewsletterForm.reset();
      }
    });
  }

  // 10. Initial Lucide Icons Render
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});
