// LAVÉLORA - State Management
const State = {
  cart: [],
  wishlist: [],
  recentlyViewed: [],
  theme: 'light',
  coupon: null, // { code: 'LAVELORA10', discount: 0.10 }

  init() {
    this.cart = JSON.parse(localStorage.getItem('lavelora_cart')) || [];
    this.wishlist = JSON.parse(localStorage.getItem('lavelora_wishlist')) || [];
    this.recentlyViewed = JSON.parse(localStorage.getItem('lavelora_recently_viewed')) || [];
    this.theme = localStorage.getItem('lavelora_theme') || 'light';
    this.applyTheme();
  },

  // Theme Management
  toggleTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('lavelora_theme', this.theme);
    this.applyTheme();
    this.emit('theme-changed', this.theme);
  },

  applyTheme() {
    if (this.theme === 'dark') {
      document.documentElement.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
    }
  },

  // Cart Management
  addToCart(productId, size, color, quantity = 1) {
    const existing = this.cart.find(
      item => item.id === productId && item.size === size && item.color === color
    );
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.cart.push({ id: productId, size, color, quantity });
    }
    this.saveCart();
    this.emit('cart-changed', this.cart);
    this.showToast('Item added to shopping bag');
  },

  removeFromCart(productId, size, color) {
    this.cart = this.cart.filter(
      item => !(item.id === productId && item.size === size && item.color === color)
    );
    this.saveCart();
    this.emit('cart-changed', this.cart);
    this.showToast('Item removed from shopping bag');
  },

  updateQuantity(productId, size, color, quantity) {
    const item = this.cart.find(
      item => item.id === productId && item.size === size && item.color === color
    );
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
      this.emit('cart-changed', this.cart);
    }
  },

  clearCart() {
    this.cart = [];
    this.coupon = null;
    this.saveCart();
    this.emit('cart-changed', this.cart);
  },

  saveCart() {
    localStorage.setItem('lavelora_cart', JSON.stringify(this.cart));
  },

  getCartCount() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  },

  getCartSubtotal() {
    return this.cart.reduce((total, item) => {
      const product = products.find(p => p.id === item.id);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  },

  applyCoupon(code) {
    if (code.toUpperCase() === 'LAVELORA10') {
      this.coupon = { code: 'LAVELORA10', discount: 0.10 };
      this.showToast('Promo code applied: 10% Discount');
      this.emit('cart-changed', this.cart);
      return true;
    }
    this.showToast('Invalid promo code', 'error');
    return false;
  },

  removeCoupon() {
    this.coupon = null;
    this.emit('cart-changed', this.cart);
  },

  // Wishlist Management
  toggleWishlist(productId) {
    const index = this.wishlist.indexOf(productId);
    if (index > -1) {
      this.wishlist.splice(index, 1);
      this.showToast('Removed from wishlist');
    } else {
      this.wishlist.push(productId);
      this.showToast('Added to wishlist');
    }
    localStorage.setItem('lavelora_wishlist', JSON.stringify(this.wishlist));
    this.emit('wishlist-changed', this.wishlist);
  },

  isInWishlist(productId) {
    return this.wishlist.includes(productId);
  },

  // Recently Viewed
  addRecentlyViewed(productId) {
    this.recentlyViewed = this.recentlyViewed.filter(id => id !== productId);
    this.recentlyViewed.unshift(productId);
    if (this.recentlyViewed.length > 5) {
      this.recentlyViewed.pop();
    }
    localStorage.setItem('lavelora_recently_viewed', JSON.stringify(this.recentlyViewed));
    this.emit('recently-viewed-changed', this.recentlyViewed);
  },

  // Custom Event Emitter
  emit(eventName, detail) {
    const event = new CustomEvent(eventName, { detail });
    window.dispatchEvent(event);
  },

  // Notification Toast
  showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span class="toast-message">${message}</span>
      <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
};

// Initialize State
State.init();
