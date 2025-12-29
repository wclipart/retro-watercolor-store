// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', () => {
  // Initialize loading spinner
  initLoader();

  // Initialize custom cursor
  initCursor();

  // Initialize mobile menu
  initMobileMenu();

  // Initialize page animations
  initPageAnimations();

  // Initialize smooth scroll
  initSmoothScroll();

  // Initialize form validation
  initForms();

  // Initialize image gallery on product page
  initProductGallery();

  // Initialize filters on gallery page
  initFilters();

  // Initialize cart on cart page
  if (document.querySelector('.cart-page')) {
    cart.renderCart();
  }
});

// Loading Spinner
function initLoader() {
  const loader = document.querySelector('.loader-overlay');

  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');

      // Trigger page animation after loader hides
      const pageContent = document.querySelector('.page-content');
      if (pageContent) {
        pageContent.classList.add('loaded');
      }
    }, 1500);
  });
}

// Custom Paintbrush Cursor
function initCursor() {
  const cursor = document.querySelector('.cursor');

  if (!cursor) return;

  // Check if device supports hover (not touch)
  if (window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    // Add hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .product-card, .category-card, .filter-option');

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  } else {
    // Hide cursor on touch devices
    cursor.style.display = 'none';
  }
}

// Mobile Menu Toggle
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const menu = document.querySelector('.nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    toggle.classList.toggle('active');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('active');
      toggle.classList.remove('active');
    }
  });

  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      menu.classList.remove('active');
      toggle.classList.remove('active');
    }
  });
}

// Page Animations
function initPageAnimations() {
  const animatedElements = document.querySelectorAll('.card, .category-card, .product-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(el);
  });
}

// Smooth Scroll
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');

      if (targetId === '#') return;

      const target = document.querySelector(targetId);

      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Form Validation
function initForms() {
  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const data = Object.fromEntries(formData);

      // Simple validation
      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');

      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = '#FF6347';
        } else {
          field.style.borderColor = '';
        }
      });

      if (isValid) {
        // Show success message
        showFormSuccess(form);

        // Reset form
        form.reset();
      }
    });

    // Reset border color on input
    form.querySelectorAll('.form-input').forEach(input => {
      input.addEventListener('input', () => {
        input.style.borderColor = '';
      });
    });
  });
}

function showFormSuccess(form) {
  const successMessage = form.querySelector('.form-success');

  if (successMessage) {
    form.style.display = 'none';
    successMessage.classList.remove('hidden');

    // Reset after 5 seconds
    setTimeout(() => {
      form.style.display = 'block';
      successMessage.classList.add('hidden');
    }, 5000);
  }
}

// Product Gallery
function initProductGallery() {
  const mainImage = document.querySelector('.main-image img');
  const thumbnails = document.querySelectorAll('.thumbnail');

  if (!mainImage || thumbnails.length === 0) return;

  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      // Update main image
      const newSrc = thumb.querySelector('img').src;
      mainImage.src = newSrc;

      // Update active state
      thumbnails.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');

      // Add zoom animation
      mainImage.style.animation = 'none';
      mainImage.offsetHeight; // Trigger reflow
      mainImage.style.animation = 'zoomIn 0.3s ease';
    });
  });
}

// Gallery Filters
function initFilters() {
  const filterForm = document.querySelector('.filter-sidebar');
  const productGrid = document.querySelector('.product-grid');

  if (!filterForm || !productGrid) return;

  const checkboxes = filterForm.querySelectorAll('input[type="checkbox"]');
  const sortSelect = document.querySelector('.sort-select');

  // Filter products
  function filterProducts() {
    const selectedCategories = Array.from(checkboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value);

    const products = window.products || [];

    let filteredProducts = products;

    if (selectedCategories.length > 0) {
      filteredProducts = products.filter(p => selectedCategories.includes(p.category));
    }

    // Sort products
    if (sortSelect) {
      const sortValue = sortSelect.value;

      switch (sortValue) {
        case 'price-low':
          filteredProducts.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          filteredProducts.sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          filteredProducts.sort((a, b) => b.id - a.id);
          break;
        case 'name':
          filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
          break;
      }
    }

    renderFilteredProducts(filteredProducts);
  }

  // Render filtered products
  function renderFilteredProducts(filteredProducts) {
    const resultsCount = document.querySelector('.results-count');

    if (resultsCount) {
      resultsCount.textContent = `${filteredProducts.length} products found`;
    }

    if (filteredProducts.length === 0) {
      productGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
          <p style="font-size: 1.25rem; color: var(--color-text-muted);">No products found matching your filters.</p>
          <button class="btn btn-secondary" onclick="clearFilters()" style="margin-top: 1rem;">Clear Filters</button>
        </div>
      `;
      return;
    }

    productGrid.innerHTML = filteredProducts.map(product => `
      <div class="product-card" data-category="${product.category}">
        <a href="product.html?id=${product.id}">
          <div class="product-card-image">
            <img src="${product.images[0]}" alt="${product.title}" loading="lazy">
            ${product.badge ? `<span class="product-card-badge">${product.badge}</span>` : ''}
          </div>
          <div class="product-card-content">
            <p class="product-card-category">${product.category}</p>
            <h3 class="product-card-title">${product.title}</h3>
            <p class="product-card-price">$${product.price.toFixed(2)}</p>
            <div class="product-card-actions">
              <button class="btn btn-primary btn-sm" onclick="event.preventDefault(); cart.addItem(window.products.find(p => p.id === ${product.id}));">
                Add to Cart
              </button>
            </div>
          </div>
        </a>
      </div>
    `).join('');

    // Re-initialize animations for new elements
    initPageAnimations();
  }

  // Clear filters
  window.clearFilters = function() {
    checkboxes.forEach(cb => cb.checked = false);
    if (sortSelect) sortSelect.value = 'newest';
    filterProducts();
  };

  // Event listeners
  checkboxes.forEach(cb => {
    cb.addEventListener('change', filterProducts);
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', filterProducts);
  }

  // Initial filter
  filterProducts();
}

// Newsletter form
document.addEventListener('DOMContentLoaded', () => {
  const newsletterForm = document.querySelector('.newsletter-form');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = newsletterForm.querySelector('input[type="email"]').value;

      if (email) {
        cart.showNotification('Thanks for subscribing! 🎨');

        // Save to localStorage (demo)
        const subscribers = JSON.parse(localStorage.getItem('newsletter-subscribers') || '[]');
        subscribers.push({ email, date: new Date().toISOString() });
        localStorage.setItem('newsletter-subscribers', JSON.stringify(subscribers));

        newsletterForm.reset();
      }
    });
  }
});

// Add zoom animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes zoomIn {
    from { transform: scale(0.95); opacity: 0.5; }
    to { transform: scale(1); opacity: 1; }
  }
`;
document.head.appendChild(style);

// Make products available globally for onclick handlers
window.products = window.products || [];

// Load products from data.js
if (typeof products !== 'undefined') {
  window.products = products;
}
