/**
 * Vastram by Deva - IndexedDB Database Layer (Upgraded Version)
 * Persists catalogs with multiple high-definition photos (images array) and videos.
 * Supports direct Instagram post URL links for each saree product item.
 */

const DB_VERSION = 6; // Incremented to version 6 to roll out the robust, non-destructive seeding layer!

let dbInstance = null;

// Seed Products loaded with unique images and active Instagram styling links
const DEFAULT_PRODUCTS = [
  {
    id: 'seed-1',
    name: 'Imperial Crimson Banarasi Silk Saree',
    price: 8499,
    category: 'Banarasi Silk',
    description: 'A masterpiece of traditional craftsmanship. This royal crimson Banarasi saree is meticulously woven with pure gold zari threads in a timeless floral jaal motif. Crafted from the finest mulberry silk, it drapes like absolute royalty.',
    fabric: 'Pure Katan Mulberry Silk',
    care: 'Dry clean only. Store wrapped in soft muslin cloth.',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=800'
    ],
    video: '',
    instagramUrl: 'https://www.instagram.com/' // Direct links to styling posts
  },
  {
    id: 'seed-2',
    name: 'Meadow Gold Kanjeevaram Silk Saree',
    price: 9999,
    category: 'Kanjeevaram',
    description: 'Bask in the glory of South Indian heritage with this mustard gold Kanjeevaram saree. Features a contrasting temple border in rich vermillion red with intricate peacock and coin motifs in pure gold embroidery.',
    fabric: 'Handloom Kanchipuram Silk',
    care: 'Dry clean only. Iron on low heat on reverse side.',
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800'
    ],
    video: '',
    instagramUrl: 'https://www.instagram.com/'
  },
  {
    id: 'seed-3',
    name: 'Ethereal Pearl Organza Saree',
    price: 4599,
    category: 'Organza',
    description: 'Soft, light, and modern. This elegant pearl white organza saree features hand-painted pastel pink floral motifs finished with a sparkling scalloped lace border in champagne gold.',
    fabric: 'Premium Glass Organza',
    care: 'Gentle hand wash or dry clean. Do not wring.',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800'
    ],
    video: '',
    instagramUrl: 'https://www.instagram.com/'
  },
  {
    id: 'seed-4',
    name: 'Royal Emerald Chanderi Saree',
    price: 5299,
    category: 'Chanderi',
    description: 'A classic blend of elegance and comfort. Woven with cotton-silk fibers, this dark emerald green Chanderi saree boasts delicate silver buttis across the body and a traditional geometric zari border.',
    fabric: 'Chanderi Silk-Cotton Blend',
    care: 'Dry clean recommended. Hand wash separately with mild detergent.',
    images: [
      'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800'
    ],
    video: '',
    instagramUrl: 'https://www.instagram.com/'
  }
];

const DEFAULT_SETTINGS = {
  adminPassword: 'deva123',
  whatsappNumber: '918978630473',
  storeName: 'Vastram by Deva',
  currencySymbol: '₹'
};

/**
 * Seeds default products and settings only if they do not already exist in the database.
 * This preserves custom products added by the admin when new code is deployed.
 */
function seedDatabaseIfEmpty(db) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['products', 'settings'], 'readwrite');
    const productsStore = transaction.objectStore('products');
    const settingsStore = transaction.objectStore('settings');

    // 1. Seed settings if not already present
    Object.keys(DEFAULT_SETTINGS).forEach(key => {
      const getReq = settingsStore.get(key);
      getReq.onsuccess = () => {
        if (getReq.result === undefined) {
          settingsStore.put({ key: key, value: DEFAULT_SETTINGS[key] });
        }
      };
    });

    // 2. Seed default products only if the catalog is empty
    const countReq = productsStore.count();
    countReq.onsuccess = () => {
      if (countReq.result === 0) {
        console.log('Store database is empty. Seeding default collections...');
        DEFAULT_PRODUCTS.forEach(product => {
          productsStore.put(product);
        });
      }
    };

    transaction.oncomplete = () => {
      resolve();
    };

    transaction.onerror = (event) => {
      console.error('Transaction error during seeding:', event.target.error);
      reject(event.target.error);
    };
  });
}

/**
 * Initializes the IndexedDB database.
 */
function initDB() {
  return new Promise((resolve, reject) => {
    if (dbInstance) {
      return resolve(dbInstance);
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = (event) => {
      console.error('IndexedDB error:', event.target.error);
      reject('Failed to open database: ' + event.target.error);
    };

    request.onsuccess = (event) => {
      dbInstance = event.target.result;
      seedDatabaseIfEmpty(dbInstance)
        .then(() => resolve(dbInstance))
        .catch(err => {
          console.error('Database seeding failed but database is open:', err);
          resolve(dbInstance);
        });
    };

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      
      if (!db.objectStoreNames.contains('products')) {
        db.createObjectStore('products', { keyPath: 'id' });
      }

      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
      // Note: We no longer clear or write default seeds inside onupgradeneeded.
      // This guarantees that structural database updates never wipe out custom sarees.
    };
  });
}

/**
 * Executes a transaction and performs database operations safely.
 */
async function getStore(storeName, mode = 'readonly') {
  const db = await initDB();
  const transaction = db.transaction(storeName, mode);
  return transaction.objectStore(storeName);
}

// DATABASE OPERATIONS

const VastramDB = {
  // PRODUCTS API

  /**
   * Retrieves all products from the catalog.
   */
  async getAllProducts() {
    const store = await getStore('products', 'readonly');
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => {
        const parsed = request.result.map(product => {
          if (product.image && !product.images) {
            product.images = [product.image];
          }
          if (!product.images || product.images.length === 0) {
            product.images = ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800'];
          }
          return product;
        });
        resolve(parsed);
      };
      request.onerror = () => reject(request.error);
    });
  },

  /**
   * Retrieves a single product by ID.
   */
  async getProduct(id) {
    const store = await getStore('products', 'readonly');
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      request.onsuccess = () => {
        const product = request.result;
        if (product) {
          if (product.image && !product.images) {
            product.images = [product.image];
          }
          if (!product.images || product.images.length === 0) {
            product.images = ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800'];
          }
        }
        resolve(product);
      };
      request.onerror = () => reject(request.error);
    });
  },

  /**
   * Inserts or updates a product.
   */
  async saveProduct(product) {
    const store = await getStore('products', 'readwrite');
    return new Promise((resolve, reject) => {
      if (!product.id) {
        product.id = 'prod-' + Date.now();
      }
      
      if (product.image) {
        delete product.image;
      }
      
      const request = store.put(product);
      request.onsuccess = () => resolve(product);
      request.onerror = () => reject(request.error);
    });
  },

  /**
   * Deletes a product from the database.
   */
  async deleteProduct(id) {
    const store = await getStore('products', 'readwrite');
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => resolve(true);
      request.onerror = () => reject(request.error);
    });
  },

  // SETTINGS API

  /**
   * Fetches a specific configuration setting.
   */
  async getSetting(key) {
    const store = await getStore('settings', 'readonly');
    return new Promise((resolve, reject) => {
      const request = store.get(key);
      request.onsuccess = () => {
        if (request.result) {
          resolve(request.result.value);
        } else {
          resolve(DEFAULT_SETTINGS[key] || null);
        }
      };
      request.onerror = () => reject(request.error);
    });
  },

  /**
   * Saves or updates a setting.
   */
  async saveSetting(key, value) {
    const store = await getStore('settings', 'readwrite');
    return new Promise((resolve, reject) => {
      const request = store.put({ key, value });
      request.onsuccess = () => resolve(true);
      request.onerror = () => reject(request.error);
    });
  },

  /**
   * Resets products back to seed defaults.
   */
  async resetProducts() {
    const store = await getStore('products', 'readwrite');
    return new Promise((resolve, reject) => {
      const clearRequest = store.clear();
      clearRequest.onsuccess = () => {
        let count = 0;
        DEFAULT_PRODUCTS.forEach(product => {
          store.put(product).onsuccess = () => {
            count++;
            if (count === DEFAULT_PRODUCTS.length) {
              resolve(true);
            }
          };
        });
      };
      clearRequest.onerror = () => reject(clearRequest.error);
    });
  }
};

// Initialize DB immediately
initDB().catch(err => console.error('Database pre-initialization failed:', err));
