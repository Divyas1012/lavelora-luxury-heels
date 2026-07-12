// LAVÉLORA - SPA Router
const Router = {
  routes: {
    home: 'renderHome',
    shop: 'renderShop',
    product: 'renderProductDetails',
    orders: 'renderOrders',
    about: 'renderAbout',
    contact: 'renderContact'
  },

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    // Initial page load
    this.handleRoute();
  },

  handleRoute() {
    const { route, params } = this.parseHash();
    const renderMethodName = this.routes[route] || 'renderHome';

    // Highlight active link in header
    this.updateActiveNavLink(route);

    // Close any open overlays/drawers when changing routes
    this.closeOverlays();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Transition effect
    const appContainer = document.getElementById('app-view');
    if (!appContainer) return;

    appContainer.classList.add('fade-out');

    setTimeout(() => {
      // Execute render method from UI module
      if (typeof UI !== 'undefined' && typeof UI[renderMethodName] === 'function') {
        UI[renderMethodName](params);
      } else {
        console.error(`UI render method not found: ${renderMethodName}`);
      }

      appContainer.classList.remove('fade-out');
      appContainer.classList.add('fade-in');
      
      // Re-trigger Lucide Icons rendering for dynamic elements
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }

      setTimeout(() => {
        appContainer.classList.remove('fade-in');
      }, 300);
    }, 300);
  },

  parseHash() {
    const hash = window.location.hash.slice(1) || 'home';
    const parts = hash.split('?');
    const route = parts[0];
    const params = {};

    if (parts[1]) {
      const paramParts = parts[1].split('&');
      paramParts.forEach(part => {
        const [key, value] = part.split('=');
        params[decodeURIComponent(key)] = decodeURIComponent(value || '');
      });
    }

    return { route, params };
  },

  updateActiveNavLink(currentRoute) {
    // Desktop links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      const hash = link.getAttribute('href').slice(1);
      if (hash === currentRoute || (currentRoute === '' && hash === 'home')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Mobile links
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      const hash = link.getAttribute('href').slice(1);
      if (hash === currentRoute || (currentRoute === '' && hash === 'home')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  },

  closeOverlays() {
    // Close Mobile Drawer
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileDrawer && mobileDrawer.classList.contains('open')) {
      mobileDrawer.classList.remove('open');
      if (mobileBtn) {
        const menuIcon = mobileBtn.querySelector('.menu-open-icon');
        const closeIcon = mobileBtn.querySelector('.menu-close-icon');
        if (menuIcon) menuIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
      }
    }

    // Close Search Panel
    const searchPanel = document.getElementById('search-panel');
    if (searchPanel && searchPanel.classList.contains('open')) {
      searchPanel.classList.remove('open');
    }

    // Close Quickview modal if open
    const quickviewModal = document.getElementById('quickview-modal');
    if (quickviewModal && quickviewModal.classList.contains('open')) {
      quickviewModal.classList.remove('open');
    }

    // Note: Shopping cart drawer should stay closed unless explicitly opened,
    // but navigating to orders should close the drawer.
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    if (cartDrawer && cartDrawer.classList.contains('open')) {
      cartDrawer.classList.remove('open');
      if (cartOverlay) cartOverlay.classList.remove('open');
    }
  },

  // Helper to change path programmatically
  navigateTo(route, params = {}) {
    let hash = `#${route}`;
    const query = Object.entries(params)
      .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
      .join('&');
    
    if (query) {
      hash += `?${query}`;
    }
    window.location.hash = hash;
  }
};
