/**
 * Vastram by Deva - Main Application Logic (Upgraded Version)
 * Powering SPA Routing, Catalog grids, Multi-Image Carousels & Thumbnails,
 * Multi-File upload resizing, Instagram Lookbook grid, and WhatsApp checkout.
 */

// STATE MANAGEMENT
const state = {
  products: [],
  cart: JSON.parse(localStorage.getItem('vastram_cart')) || [],
  whatsappNumber: '918978630473',
  adminPassword: 'deva123',
  adminActive: sessionStorage.getItem('vastram_admin_active') === 'true',
  selectedCategory: 'All',
  searchQuery: '',
  priceSort: 'default',
  tempImagesData: [], // Array to hold multiple Base64 strings for product uploads
  tempVideoData: '',  // Base64 string for product video upload
  activeMediaMode: 'image' // 'image' or 'video' in details modal
};

// FORMATTERS
const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
});

// DOM ELEMENT REFERENCES
const elements = {
  // Navigation
  headerLogo: document.getElementById('header-logo'),
  navHome: document.getElementById('nav-home'),
  navCollection: document.getElementById('nav-collection'),
  navAbout: document.getElementById('nav-about'),
  navAdminLink: document.getElementById('nav-admin-link'),
  adminIndicator: document.getElementById('admin-indicator'),
  mobileToggle: document.getElementById('mobile-toggle'),
  navigationMenu: document.getElementById('navigation-menu'),
  brandHomeLink: document.getElementById('brand-home-link'),
  
  // Views
  storefrontView: document.getElementById('storefront-view'),
  adminPanel: document.getElementById('admin-panel'),

  // Storefront Catalog
  sareeSearch: document.getElementById('saree-search'),
  categoryFilters: document.getElementById('category-filters-container'),
  priceSort: document.getElementById('price-sort'),
  catalogGrid: document.getElementById('catalog-grid'),

  // Detail Modal
  detailModal: document.getElementById('product-detail-modal'),
  btnCloseDetail: document.getElementById('btn-close-detail'),
  modalDetailImg: document.getElementById('modal-detail-img'),
  modalDetailVid: document.getElementById('modal-detail-vid'),
  modalDetailThumbnailsList: document.getElementById('modal-detail-thumbnails-list'),
  modalDetailToggleContainer: document.getElementById('modal-detail-media-toggle-container'),
  btnTogglePhoto: document.getElementById('btn-toggle-photo'),
  btnToggleVideo: document.getElementById('btn-toggle-video'),
  modalDetailCategory: document.getElementById('modal-detail-category'),
  modalDetailName: document.getElementById('modal-detail-name'),
  modalDetailPrice: document.getElementById('modal-detail-price'),
  modalDetailFabric: document.getElementById('modal-detail-fabric'),
  modalDetailCare: document.getElementById('modal-detail-care'),
  modalDetailDesc: document.getElementById('modal-detail-desc'),
  modalBtnAddToCart: document.getElementById('modal-btn-add-to-cart'),
  modalBtnWhatsappBuy: document.getElementById('modal-btn-whatsapp-buy'),
  modalBtnInstaView: document.getElementById('modal-btn-insta-view'),

  // Cart Modal
  cartModal: document.getElementById('cart-modal'),
  cartTrigger: document.getElementById('cart-trigger'),
  cartBadgeCount: document.getElementById('cart-badge-count'),
  btnCloseCart: document.getElementById('btn-close-cart'),
  cartItemsContainer: document.getElementById('cart-items-container'),
  cartSummaryTotalQty: document.getElementById('cart-summary-total-qty'),
  cartSummaryTotalPrice: document.getElementById('cart-summary-total-price'),
  checkoutShippingForm: document.getElementById('checkout-shipping-form'),
  cartDefaultActionsRow: document.getElementById('cart-default-actions-row'),
  btnCartContinueShopping: document.getElementById('btn-cart-continue-shopping'),
  btnCartProceedCheckout: document.getElementById('btn-cart-proceed-checkout'),
  checkoutName: document.getElementById('checkout-name'),
  checkoutPhone: document.getElementById('checkout-phone'),
  checkoutAddress: document.getElementById('checkout-address'),

  // Admin Auth Modal
  adminAuthModal: document.getElementById('admin-auth-modal'),
  btnCloseAuth: document.getElementById('btn-close-auth'),
  adminPasscodeForm: document.getElementById('admin-passcode-form'),
  adminPasscodeInput: document.getElementById('admin-passcode-input'),
  footerAdminTrigger: document.getElementById('footer-admin-trigger'),

  // Admin Dashboard Workspace
  adminLogoutBtn: document.getElementById('admin-logout-btn'),
  statTotalProducts: document.getElementById('stat-total-products'),
  statTotalCategories: document.getElementById('stat-total-categories'),
  sareeManagementForm: document.getElementById('saree-management-form'),
  editSareeId: document.getElementById('edit-saree-id'),
  formActionTitle: document.getElementById('form-action-title'),
  formResetBtn: document.getElementById('form-reset-btn'),
  formSareeName: document.getElementById('form-saree-name'),
  formSareePrice: document.getElementById('form-saree-price'),
  formSareeCategory: document.getElementById('form-saree-category'),
  formSareeFabric: document.getElementById('form-saree-fabric'),
  formSareeCare: document.getElementById('form-saree-care'),
  formSareeDesc: document.getElementById('form-saree-desc'),
  formSareeInsta: document.getElementById('form-saree-insta'),
  uploadImageFileInput: document.getElementById('upload-image-file'),
  imageUploadPreviewGrid: document.getElementById('image-upload-preview-grid'),
  uploadVideoFileInput: document.getElementById('upload-video-file'),
  videoUploadPreviewBox: document.getElementById('video-upload-preview-box'),
  videoUploadPreviewVid: document.getElementById('video-upload-preview-vid'),
  btnRemovePreviewVid: document.getElementById('btn-remove-preview-vid'),
  formSubmitBtn: document.getElementById('form-submit-btn'),
  
  // Settings
  storeSettingsForm: document.getElementById('store-settings-form'),
  settingsWhatsappPhone: document.getElementById('settings-whatsapp-phone'),
  settingsAdminPass: document.getElementById('settings-admin-pass'),
  btnResetCatalogDefaults: document.getElementById('btn-reset-catalog-defaults'),
  adminProductsTableBody: document.getElementById('admin-products-table-body'),
  footerWhatsappDisplay: document.getElementById('footer-whatsapp-display'),
  whatsappFloatingWidget: document.getElementById('whatsapp-floating-widget'),

  // Toast System
  toastContainer: document.getElementById('toast-notifications-container')
};

// ================= TOAST SYSTEM UTILITIES =================
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = '<i class="fa-solid fa-circle-check"></i>';
  if (type === 'error') {
    icon = '<i class="fa-solid fa-circle-exclamation"></i>';
  } else if (type === 'info') {
    icon = '<i class="fa-solid fa-circle-info"></i>';
  }

  toast.innerHTML = `${icon} <span>${message}</span>`;
  elements.toastContainer.appendChild(toast);

  // Auto remove after 3.5s
  setTimeout(() => {
    toast.style.animation = 'toast-slide 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ================= ROUTING & SPA NAVIGATION =================
function initRouter() {
  const navItems = [elements.navHome, elements.navCollection, elements.navAbout];
  
  navItems.forEach(item => {
    if (!item) return;
    item.addEventListener('click', (e) => {
      if (elements.adminPanel.style.display === 'block') {
        showStorefront();
      }
      
      navItems.forEach(ni => ni && ni.classList.remove('active'));
      item.classList.add('active');
    });
  });

  elements.brandHomeLink.addEventListener('click', (e) => {
    e.preventDefault();
    showStorefront();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navItems.forEach(ni => ni && ni.classList.remove('active'));
    elements.navHome.classList.add('active');
  });

  elements.navAdminLink.addEventListener('click', (e) => {
    e.preventDefault();
    triggerAdminPanel();
  });

  elements.footerAdminTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    triggerAdminPanel();
  });

  updateAdminUIState();
}

function showStorefront() {
  elements.storefrontView.style.display = 'block';
  elements.adminPanel.style.display = 'none';
  elements.navAdminLink.classList.remove('active');
  elements.navHome.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showAdminView() {
  elements.storefrontView.style.display = 'none';
  elements.adminPanel.style.display = 'block';
  elements.navHome.classList.remove('active');
  elements.navCollection.classList.remove('active');
  elements.navAbout.classList.remove('active');
  elements.navAdminLink.classList.add('active');
  
  renderAdminWorkspace();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function triggerAdminPanel() {
  if (state.adminActive) {
    showAdminView();
  } else {
    elements.adminPasscodeInput.value = '';
    elements.adminAuthModal.classList.add('active');
  }
}

function updateAdminUIState() {
  if (state.adminActive) {
    elements.adminIndicator.style.display = 'flex';
    elements.navAdminLink.innerHTML = '<i class="fa-solid fa-lock-open"></i> Console';
  } else {
    elements.adminIndicator.style.display = 'none';
    elements.navAdminLink.innerHTML = 'Admin Access';
  }
}

// ================= FILE UPLOADER & IMAGE RESIZER =================
function compressImage(file, maxDimension = 800, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
        resolve(compressedBase64);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

function convertVideoToBase64(file) {
  return new Promise((resolve, reject) => {
    const fileSizeInMB = file.size / (1024 * 1024);
    if (fileSizeInMB > 15) {
      showToast('Video size exceeds 15MB! Please select a shorter/lighter clip.', 'error');
      return reject('Video file too large');
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (err) => reject(err);
  });
}

// Renders the uploader thumbnails grid inside Admin form
function renderUploadPreviewsGrid() {
  elements.imageUploadPreviewGrid.innerHTML = '';
  
  if (state.tempImagesData.length === 0) {
    elements.imageUploadPreviewGrid.style.display = 'none';
    return;
  }

  elements.imageUploadPreviewGrid.style.display = 'grid';

  state.tempImagesData.forEach((base64, index) => {
    const card = document.createElement('div');
    card.className = 'admin-upload-thumb-card';
    card.innerHTML = `
      <img src="${base64}" alt="" class="admin-upload-thumb-img">
      <button type="button" class="admin-upload-thumb-delete" data-index="${index}" title="Remove Photo">&times;</button>
    `;

    card.querySelector('.admin-upload-thumb-delete').onclick = () => {
      state.tempImagesData.splice(index, 1);
      renderUploadPreviewsGrid();
      showToast('Image removed from listing array.', 'info');
    };

    elements.imageUploadPreviewGrid.appendChild(card);
  });
}

function initFileUploadListeners() {
  // Multi-Image Upload Listener
  elements.uploadImageFileInput.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    showToast(`Optimizing & formatting ${files.length} images...`, 'info');
    
    let processed = 0;
    for (let file of files) {
      try {
        const compressed = await compressImage(file, 900, 0.85);
        state.tempImagesData.push(compressed);
        processed++;
      } catch (err) {
        console.error(err);
        showToast(`Failed to parse file: ${file.name}`, 'error');
      }
    }

    elements.uploadImageFileInput.value = ''; // Reset input so same files can upload again
    renderUploadPreviewsGrid();
    showToast(`Successfully added ${processed} images to the listing.`, 'success');
  });

  // Video Upload Listener
  elements.uploadVideoFileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      showToast('Formatting video buffer...', 'info');
      state.tempVideoData = await convertVideoToBase64(file);
      
      elements.videoUploadPreviewVid.src = state.tempVideoData;
      elements.videoUploadPreviewBox.style.display = 'flex';
      showToast('Video ready for saving!', 'success');
    } catch (err) {
      console.error(err);
    }
  });

  elements.btnRemovePreviewVid.addEventListener('click', () => {
    state.tempVideoData = '';
    elements.uploadVideoFileInput.value = '';
    elements.videoUploadPreviewBox.style.display = 'none';
  });
}

// ================= CUSTOMER VIEW RENDERING =================
async function loadCatalogData() {
  try {
    state.products = await VastramDB.getAllProducts();
    state.whatsappNumber = await VastramDB.getSetting('whatsappNumber');
    state.adminPassword = await VastramDB.getSetting('adminPassword');
    
    elements.footerWhatsappDisplay.innerText = `+${state.whatsappNumber.replace(/(\d{2})(\d{5})(\d{5})/, '$1 $2-$3')}`;
    elements.whatsappFloatingWidget.href = `https://wa.me/${state.whatsappNumber}`;

    renderCategoryFilters();
    renderProductGrid();
  } catch (err) {
    console.error('Error loading catalog data:', err);
    showToast('Failed to load store catalog.', 'error');
  }
}

function renderCategoryFilters() {
  const categories = ['All', ...new Set(state.products.map(p => p.category))];
  elements.categoryFilters.innerHTML = '';
  
  categories.forEach(category => {
    const button = document.createElement('button');
    button.className = `filter-btn ${state.selectedCategory === category ? 'active' : ''}`;
    button.innerText = category;
    
    button.addEventListener('click', () => {
      state.selectedCategory = category;
      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      renderProductGrid();
    });
    
    elements.categoryFilters.appendChild(button);
  });
}

function renderProductGrid() {
  let filtered = state.products.filter(product => {
    const matchesCategory = state.selectedCategory === 'All' || product.category === state.selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                          product.category.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                          (product.fabric && product.fabric.toLowerCase().includes(state.searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (state.priceSort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.priceSort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  }

  elements.catalogGrid.innerHTML = '';

  if (filtered.length === 0) {
    elements.catalogGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <i class="fa-solid fa-vest-patches" style="font-size: 3rem; margin-bottom: 15px; color: var(--border-gold);"></i>
        <h3>No sarees found matches your search parameters.</h3>
        <p>Try modifying your keyword query or select another category.</p>
      </div>
    `;
    return;
  }

  filtered.forEach((product, index) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.style.animationDelay = `${index * 0.05}s`;
    
    const formattedPrice = currencyFormatter.format(product.price);
    
    // Select first image from array as the primary listing icon
    const primaryImg = product.images[0] || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800';

    card.innerHTML = `
      <div class="product-media">
        ${index === 0 ? '<span class="product-badge">Exclusive</span>' : ''}
        <img src="${primaryImg}" alt="${product.name}" class="product-image" loading="lazy">
        <div class="product-actions-overlay">
          <button class="action-btn quick-view-trigger" data-id="${product.id}" title="Quick View Details">
            <i class="fa-solid fa-eye"></i>
          </button>
          <button class="action-btn quick-add-trigger" data-id="${product.id}" title="Add to Bag">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>
      <div class="product-content">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-meta-row">
          <span class="product-price">${formattedPrice}</span>
          <div style="display: flex; gap: 8px; align-items: center;">
            ${product.instagramUrl ? `
              <a href="${product.instagramUrl}" target="_blank" class="card-insta-link" title="View Instagram Post" onclick="event.stopPropagation();">
                <i class="fa-brands fa-instagram"></i>
              </a>
            ` : ''}
            <button class="product-buy-btn buy-now-trigger" data-id="${product.id}">Buy Now</button>
          </div>
        </div>
      </div>
    `;

    card.querySelector('.quick-view-trigger').addEventListener('click', (e) => {
      e.stopPropagation();
      openProductDetails(product.id);
    });

    card.querySelector('.quick-add-trigger').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(product.id);
    });

    card.querySelector('.buy-now-trigger').addEventListener('click', (e) => {
      e.stopPropagation();
      openProductDetails(product.id);
    });

    card.addEventListener('click', () => {
      openProductDetails(product.id);
    });

    elements.catalogGrid.appendChild(card);
  });
}

// Lookbook removed - Instagram links are handled directly on saree cards & details modals

// ================= PRODUCT DETAILS DIALOG =================
let activeDetailProduct = null;

function openProductDetails(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  activeDetailProduct = product;
  state.activeMediaMode = 'image';

  // Setup Details Metadata
  elements.modalDetailCategory.innerText = product.category;
  elements.modalDetailName.innerText = product.name;
  elements.modalDetailPrice.innerText = currencyFormatter.format(product.price);
  elements.modalDetailFabric.innerText = product.fabric || 'Pure Handloom Silk';
  elements.modalDetailCare.innerText = product.care || 'Dry Clean Only';
  elements.modalDetailDesc.innerText = product.description || 'Crafted with absolute fine detailing and premium handloom fibers.';

  // Main Image selection
  const defaultImg = product.images[0] || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800';
  elements.modalDetailImg.src = defaultImg;
  elements.modalDetailImg.alt = product.name;
  elements.modalDetailImg.style.display = 'block';

  // Slider Thumbnails rendering
  elements.modalDetailThumbnailsList.innerHTML = '';
  
  if (product.images && product.images.length > 1) {
    elements.modalDetailThumbnailsList.style.display = 'flex';
    
    product.images.forEach((imgSrc, index) => {
      const button = document.createElement('button');
      button.className = `detail-thumb-btn ${index === 0 ? 'active' : ''}`;
      button.innerHTML = `<img src="${imgSrc}" class="detail-thumb-img">`;
      
      button.onclick = () => {
        state.activeMediaMode = 'image';
        document.querySelectorAll('.detail-thumb-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Setup details sliders cross fade effect
        elements.modalDetailImg.style.opacity = '0';
        setTimeout(() => {
          elements.modalDetailImg.src = imgSrc;
          elements.modalDetailImg.style.opacity = '1';
        }, 150);

        elements.modalDetailImg.style.display = 'block';
        elements.modalDetailVid.style.display = 'none';
        elements.modalDetailVid.pause();
        
        // Match toggler tabs
        elements.btnTogglePhoto.classList.add('active');
        elements.btnToggleVideo.classList.remove('active');
      };
      
      elements.modalDetailThumbnailsList.appendChild(button);
    });
  } else {
    elements.modalDetailThumbnailsList.style.display = 'none';
  }

  // Video setup
  if (product.video) {
    elements.modalDetailVid.src = product.video;
    elements.modalDetailToggleContainer.style.display = 'flex';
    elements.btnTogglePhoto.classList.add('active');
    elements.btnToggleVideo.classList.remove('active');
    elements.modalDetailVid.style.display = 'none';
    elements.modalDetailVid.pause();
  } else {
    elements.modalDetailVid.src = '';
    elements.modalDetailToggleContainer.style.display = 'none';
    elements.modalDetailVid.style.display = 'none';
  }

  // Hook details actions
  elements.modalBtnAddToCart.onclick = () => {
    addToCart(product.id);
    elements.detailModal.classList.remove('active');
  };

  elements.modalBtnWhatsappBuy.onclick = () => {
    triggerWhatsAppQuickBuy(product);
  };

  if (product.instagramUrl) {
    elements.modalBtnInstaView.href = product.instagramUrl;
    elements.modalBtnInstaView.style.display = 'flex';
  } else {
    elements.modalBtnInstaView.style.display = 'none';
  }

  elements.detailModal.classList.add('active');
}

// Media toggle buttons in details modal
elements.btnTogglePhoto.addEventListener('click', () => {
  if (state.activeMediaMode === 'image') return;
  state.activeMediaMode = 'image';
  elements.btnTogglePhoto.classList.add('active');
  elements.btnToggleVideo.classList.remove('active');
  elements.modalDetailImg.style.display = 'block';
  elements.modalDetailVid.style.display = 'none';
  elements.modalDetailVid.pause();
});

elements.btnToggleVideo.addEventListener('click', () => {
  if (state.activeMediaMode === 'video') return;
  state.activeMediaMode = 'video';
  elements.btnToggleVideo.classList.add('active');
  elements.btnTogglePhoto.classList.remove('active');
  elements.modalDetailImg.style.display = 'none';
  elements.modalDetailVid.style.display = 'block';
  elements.modalDetailVid.play();
});

elements.btnCloseDetail.addEventListener('click', () => {
  elements.detailModal.classList.remove('active');
  elements.modalDetailVid.pause();
  activeDetailProduct = null;
});

function triggerWhatsAppQuickBuy(product) {
  const text = `🌟 *VASTRAM BY DEVA - QUICK INQUIRY* 🌟
--------------------------------------------
I would like to order this exquisite saree:

*Product Name:* ${product.name}
*Category:* ${product.category}
*Fabric:* ${product.fabric || 'Pure Handloom'}
*Price:* ${currencyFormatter.format(product.price)}

Can you please confirm availability and coordinate dispatch? Thank you!`;

  const waUrl = `https://wa.me/${state.whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank');
}

// ================= SHOPPING BAG SYSTEM =================
function saveCart() {
  localStorage.setItem('vastram_cart', JSON.stringify(state.cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  elements.cartBadgeCount.innerText = count;
  elements.cartSummaryTotalQty.innerText = count;
}

function addToCart(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const existing = state.cart.find(item => item.product.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ product, quantity: 1 });
  }

  saveCart();
  showToast(`Added "${product.name}" to your shopping bag.`, 'success');
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.product.id !== productId);
  saveCart();
  renderCartItems();
  showToast('Item removed from shopping bag.', 'info');
}

function updateQty(productId, delta) {
  const item = state.cart.find(i => i.product.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    renderCartItems();
  }
}

function renderCartItems() {
  elements.cartItemsContainer.innerHTML = '';
  
  if (state.cart.length === 0) {
    elements.cartItemsContainer.innerHTML = `
      <div class="cart-empty-msg">
        <i class="fa-solid fa-bag-shopping"></i>
        <p>Your shopping bag is empty.</p>
        <p style="font-size:0.8rem; margin-top:5px;">Explore our catalog to add divine sarees.</p>
      </div>
    `;
    elements.cartSummaryTotalPrice.innerText = currencyFormatter.format(0);
    elements.btnCartProceedCheckout.style.display = 'none';
    elements.checkoutShippingForm.style.display = 'none';
    elements.cartDefaultActionsRow.style.display = 'flex';
    return;
  }

  elements.btnCartProceedCheckout.style.display = 'block';

  let totalPrice = 0;
  state.cart.forEach(item => {
    const itemTotal = item.product.price * item.quantity;
    totalPrice += itemTotal;

    const row = document.createElement('div');
    row.className = 'cart-item';
    
    const primaryImg = item.product.images[0] || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800';

    row.innerHTML = `
      <img src="${primaryImg}" alt="${item.product.name}" class="cart-item-img">
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.product.name}</h4>
        <span class="cart-item-price">${currencyFormatter.format(item.product.price)}</span>
        <div class="cart-item-qty">
          <button class="qty-btn btn-qty-minus"><i class="fa-solid fa-minus"></i></button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn btn-qty-plus"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>
      <button class="cart-item-remove" aria-label="Remove item"><i class="fa-solid fa-trash-can"></i></button>
    `;

    row.querySelector('.btn-qty-minus').onclick = () => updateQty(item.product.id, -1);
    row.querySelector('.btn-qty-plus').onclick = () => updateQty(item.product.id, 1);
    row.querySelector('.cart-item-remove').onclick = () => removeFromCart(item.product.id);

    elements.cartItemsContainer.appendChild(row);
  });

  elements.cartSummaryTotalPrice.innerText = currencyFormatter.format(totalPrice);
}

// CART EVENTS
elements.cartTrigger.onclick = () => {
  renderCartItems();
  elements.cartModal.classList.add('active');
};

elements.btnCloseCart.onclick = () => {
  elements.cartModal.classList.remove('active');
};

elements.btnCartContinueShopping.onclick = () => {
  elements.cartModal.classList.remove('active');
};

elements.btnCartProceedCheckout.onclick = () => {
  elements.cartDefaultActionsRow.style.display = 'none';
  elements.checkoutShippingForm.style.display = 'flex';
  elements.checkoutShippingForm.scrollIntoView({ behavior: 'smooth' });
};

elements.checkoutShippingForm.onsubmit = (e) => {
  e.preventDefault();

  const name = elements.checkoutName.value;
  const phone = elements.checkoutPhone.value;
  const address = elements.checkoutAddress.value;

  if (state.cart.length === 0) return;

  let itemsText = '';
  let grandTotal = 0;
  state.cart.forEach((item, index) => {
    const itemCost = item.product.price * item.quantity;
    grandTotal += itemCost;
    itemsText += `${index + 1}. *${item.product.name}*\n    Qty: ${item.quantity} x ${currencyFormatter.format(item.product.price)} = ${currencyFormatter.format(itemCost)}\n`;
  });

  const messageText = `🌟 *NEW ORDER - VASTRAM BY DEVA* 🌟
--------------------------------------------
*Customer Details:*
• *Name:* ${name}
• *Contact:* ${phone}
• *Address:* ${address}

*Ordered Items:*
${itemsText}
--------------------------------------------
*Grand Total:* ${currencyFormatter.format(grandTotal)}
*(Free Insured Shipping Applied)*
--------------------------------------------
Please confirm availability and share bank details/UPI QR to process order. Thank you!`;

  state.cart = [];
  saveCart();
  
  elements.cartModal.classList.remove('active');
  elements.checkoutShippingForm.reset();
  elements.checkoutShippingForm.style.display = 'none';
  elements.cartDefaultActionsRow.style.display = 'flex';

  showToast('Order generated! Redirecting to WhatsApp...', 'success');

  const whatsappUrl = `https://wa.me/${state.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  setTimeout(() => {
    window.open(whatsappUrl, '_blank');
  }, 1000);
};

// ================= ADMIN SECURITY GATEWAY =================
elements.adminPasscodeForm.onsubmit = (e) => {
  e.preventDefault();

  const entered = elements.adminPasscodeInput.value;
  if (entered === state.adminPassword) {
    state.adminActive = true;
    sessionStorage.setItem('vastram_admin_active', 'true');
    elements.adminAuthModal.classList.remove('active');
    
    updateAdminUIState();
    showAdminView();
    showToast('Staff Access Granted. Welcome, Deva!', 'success');
  } else {
    showToast('Invalid passcode verification key.', 'error');
    elements.adminPasscodeInput.focus();
  }
};

elements.btnCloseAuth.onclick = () => {
  elements.adminAuthModal.classList.remove('active');
};

elements.adminLogoutBtn.onclick = () => {
  state.adminActive = false;
  sessionStorage.removeItem('vastram_admin_active');
  updateAdminUIState();
  showStorefront();
  showToast('Exited Admin Dashboard successfully.', 'info');
};

// ================= ADMIN DASHBOARD WORKSPACE =================
function renderAdminWorkspace() {
  const totalCount = state.products.length;
  const categories = [...new Set(state.products.map(p => p.category))];
  
  elements.statTotalProducts.innerText = totalCount;
  elements.statTotalCategories.innerText = categories.length;

  elements.adminProductsTableBody.innerHTML = '';

  if (state.products.length === 0) {
    elements.adminProductsTableBody.innerHTML = `
      <tr>
        <td colspan="3" style="text-align: center; color: var(--text-muted); padding: 30px;">
          No sarees listed currently. Add a new saree on the left!
        </td>
      </tr>
    `;
    return;
  }

  state.products.forEach(product => {
    const tr = document.createElement('tr');
    const firstImg = product.images[0] || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800';

    tr.innerHTML = `
      <td>
        <div class="table-product-cell">
          <img src="${firstImg}" alt="" class="table-product-img">
          <div class="table-product-info">
            <h5>${product.name}</h5>
            <span>${product.category}</span>
          </div>
        </div>
      </td>
      <td class="table-price">${currencyFormatter.format(product.price)}</td>
      <td>
        <div class="table-actions">
          <button class="table-act-btn edit" data-id="${product.id}" title="Edit Saree"><i class="fa-solid fa-pen"></i></button>
          <button class="table-act-btn delete" data-id="${product.id}" title="Delete Saree"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    `;

    tr.querySelector('.table-act-btn.edit').onclick = () => loadSareeToForm(product.id);
    tr.querySelector('.table-act-btn.delete').onclick = () => deleteSareeListing(product.id);

    elements.adminProductsTableBody.appendChild(tr);
  });

  elements.settingsWhatsappPhone.value = state.whatsappNumber;
  elements.settingsAdminPass.value = state.adminPassword;
}

// Edit Saree filler
function loadSareeToForm(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  elements.sareeManagementForm.scrollIntoView({ behavior: 'smooth' });

  elements.editSareeId.value = product.id;
  elements.formSareeName.value = product.name;
  elements.formSareePrice.value = product.price;
  elements.formSareeCategory.value = product.category;
  elements.formSareeFabric.value = product.fabric || '';
  elements.formSareeCare.value = product.care || '';
  elements.formSareeDesc.value = product.description || '';
  elements.formSareeInsta.value = product.instagramUrl || '';

  // Setup Multi-Image preview array
  state.tempImagesData = [...product.images];
  renderUploadPreviewsGrid();

  // Setup Video preview if exists
  if (product.video) {
    state.tempVideoData = product.video;
    elements.videoUploadPreviewVid.src = product.video;
    elements.videoUploadPreviewBox.style.display = 'flex';
  } else {
    state.tempVideoData = '';
    elements.videoUploadPreviewBox.style.display = 'none';
  }

  elements.formActionTitle.innerText = `Edit: ${product.name}`;
  elements.formSubmitBtn.innerText = 'Update Saree Details';
  elements.formResetBtn.style.display = 'block';
}

function resetSareeForm() {
  elements.sareeManagementForm.reset();
  elements.editSareeId.value = '';
  elements.formSareeInsta.value = '';
  
  state.tempImagesData = [];
  state.tempVideoData = '';
  elements.imageUploadPreviewGrid.innerHTML = '';
  elements.imageUploadPreviewGrid.style.display = 'none';
  elements.videoUploadPreviewBox.style.display = 'none';

  elements.formActionTitle.innerText = 'Add Premium Saree';
  elements.formSubmitBtn.innerText = 'Add Saree to Catalog';
  elements.formResetBtn.style.display = 'none';
}

elements.formResetBtn.onclick = () => {
  resetSareeForm();
  showToast('Edit cleared.', 'info');
};

elements.sareeManagementForm.onsubmit = async (e) => {
  e.preventDefault();

  const id = elements.editSareeId.value;
  const name = elements.formSareeName.value;
  const price = parseFloat(elements.formSareePrice.value);
  const category = elements.formSareeCategory.value;
  const fabric = elements.formSareeFabric.value;
  const care = elements.formSareeCare.value;
  const description = elements.formSareeDesc.value;
  const instagramUrl = elements.formSareeInsta.value.trim();

  if (state.tempImagesData.length === 0) {
    showToast('At least one saree photo is required for catalog listings!', 'error');
    return;
  }

  const payload = {
    id: id || undefined,
    name,
    price,
    category,
    fabric,
    care,
    description,
    images: state.tempImagesData,
    video: state.tempVideoData,
    instagramUrl: instagramUrl || undefined
  };

  try {
    showToast('Saving to database...', 'info');
    await VastramDB.saveProduct(payload);
    
    showToast(id ? 'Saree updated successfully!' : 'New saree added with multiple images!', 'success');
    resetSareeForm();
    
    await loadCatalogData();
    renderAdminWorkspace();
  } catch (err) {
    console.error(err);
    showToast('Failed to save product in local Database.', 'error');
  }
};

async function deleteSareeListing(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const confirmed = confirm(`Are you sure you want to permanently delete "${product.name}" from your catalog?`);
  if (!confirmed) return;

  try {
    await VastramDB.deleteProduct(productId);
    showToast('Product deleted from listings.', 'success');
    
    await loadCatalogData();
    renderAdminWorkspace();
  } catch (err) {
    console.error(err);
    showToast('Failed to delete listing.', 'error');
  }
}

// Edit configurations settings
elements.storeSettingsForm.onsubmit = async (e) => {
  e.preventDefault();

  const newPhone = elements.settingsWhatsappPhone.value.trim().replace(/\+/g, '');
  const newPass = elements.settingsAdminPass.value.trim();

  if (!/^\d+$/.test(newPhone)) {
    showToast('WhatsApp number must contain only numeric country digits (no spaces/symbols).', 'error');
    return;
  }

  try {
    await VastramDB.saveSetting('whatsappNumber', newPhone);
    await VastramDB.saveSetting('adminPassword', newPass);

    showToast('Configuration settings updated successfully!', 'success');
    
    await loadCatalogData();
    renderAdminWorkspace();
  } catch (err) {
    console.error(err);
    showToast('Failed to update system configurations.', 'error');
  }
};

elements.btnResetCatalogDefaults.onclick = async () => {
  const confirmed = confirm('Are you sure you want to restore the catalog back to factory seeds? This will delete all custom saree additions!');
  if (!confirmed) return;

  try {
    showToast('Re-seeding database...', 'info');
    await VastramDB.resetProducts();
    showToast('Factory seeds restored successfully!', 'success');
    
    await loadCatalogData();
    renderAdminWorkspace();
  } catch (err) {
    console.error(err);
    showToast('Failed to seed DB.', 'error');
  }
};

// ================= INITS & CONTROLS BINDINGS =================
elements.mobileToggle.onclick = () => {
  elements.navigationMenu.classList.toggle('active');
};

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    elements.navigationMenu.classList.remove('active');
  });
});

elements.sareeSearch.addEventListener('input', (e) => {
  state.searchQuery = e.target.value.trim();
  renderProductGrid();
});

elements.priceSort.addEventListener('change', (e) => {
  state.priceSort = e.target.value;
  renderProductGrid();
});

document.addEventListener('DOMContentLoaded', async () => {
  initRouter();
  initFileUploadListeners();
  
  await loadCatalogData();
  
  if (state.adminActive) {
    showAdminView();
  } else {
    showStorefront();
  }
  
  updateCartBadge();
});
