// Cart functionality
class Cart {
  constructor() {
    this.items = this.loadCart();
    this.updateCartCount();
  }

  loadCart() {
    const savedCart = localStorage.getItem('retro-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  }

  saveCart() {
    localStorage.setItem('retro-cart', JSON.stringify(this.items));
    this.updateCartCount();
  }

  addItem(product, quantity = 1) {
    const existingItem = this.items.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.images[0],
        category: product.category,
        quantity: quantity
      });
    }

    this.saveCart();
    this.showNotification(`${product.title} added to cart!`);
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.saveCart();
    this.renderCart();
  }

  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.id === productId);

    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        item.quantity = quantity;
        this.saveCart();
        this.renderCart();
      }
    }
  }

  getSubtotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getTax() {
    return this.getSubtotal() * 0.08; // 8% tax
  }

  getTotal() {
    return this.getSubtotal() + this.getTax();
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  updateCartCount() {
    const countElements = document.querySelectorAll('.cart-count');
    const count = this.getItemCount();

    countElements.forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  clearCart() {
    this.items = [];
    this.saveCart();
    this.renderCart();
  }

  showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: linear-gradient(135deg, var(--color-coral) 0%, var(--color-peach) 100%);
      color: white;
      padding: 16px 24px;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
      z-index: 10000;
      font-weight: 600;
      animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
    `;

    // Add animation keyframes if not exists
    if (!document.querySelector('#notification-styles')) {
      const style = document.createElement('style');
      style.id = 'notification-styles';
      style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
          to { opacity: 0; transform: translateY(20px); }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  renderCart() {
    const cartContainer = document.querySelector('.cart-items');
    const emptyCartContainer = document.querySelector('.empty-cart');
    const cartSummary = document.querySelector('.cart-summary');

    if (!cartContainer) return;

    if (this.items.length === 0) {
      cartContainer.innerHTML = `
        <div class="empty-cart">
          <div class="empty-cart-icon">🎨</div>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added any clipart yet!</p>
          <a href="gallery.html" class="btn btn-primary">Browse Gallery</a>
        </div>
      `;
      if (cartSummary) cartSummary.style.display = 'none';
      return;
    }

    if (cartSummary) cartSummary.style.display = 'block';

    cartContainer.innerHTML = this.items.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
        </div>
        <div class="cart-item-info">
          <h4 class="cart-item-title">${item.title}</h4>
          <p class="cart-item-category">${item.category}</p>
          <p class="cart-item-price">$${item.price.toFixed(2)}</p>
        </div>
        <div class="cart-item-actions">
          <div class="cart-item-quantity">
            <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
            <span class="quantity-value">${item.quantity}</span>
            <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
          </div>
          <button class="remove-btn" onclick="cart.removeItem(${item.id})">Remove</button>
        </div>
      </div>
    `).join('');

    // Update summary
    const subtotalEl = document.querySelector('.summary-subtotal .price');
    const taxEl = document.querySelector('.summary-tax .price');
    const totalEl = document.querySelector('.summary-total .price');

    if (subtotalEl) subtotalEl.textContent = `$${this.getSubtotal().toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${this.getTax().toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${this.getTotal().toFixed(2)}`;
  }
}

// Initialize cart
const cart = new Cart();

// Make cart available globally
window.cart = cart;
