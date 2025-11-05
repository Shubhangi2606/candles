// Sample Products Data with Real Candle Images and Flavor Associations
const products = [
    {
        id: 1,
        name: "Lavender Dreams",
        description: "Soothing lavender scent perfect for relaxation and bedtime",
        price: 284,
        originalPrice: 399,
        image: "rose-home-decor-scented-candles-1-crafx02-crafx-original-imah4fkagdxjpvet.webp",
        flavor: "Lavender",
        category: "flowers",
        sizes: [
            { size: "Small", price: 199, originalPrice: 299 },
            { size: "Medium", price: 284, originalPrice: 399 },
            { size: "Large", price: 399, originalPrice: 549 }
        ],
        stock: 15,
        rating: 4.8,
        reviews: 24
    },
    {
        id: 2,
        name: "Vanilla Bliss",
        description: "Warm and comforting vanilla fragrance",
        price: 259,
        originalPrice: 369,
        image: "scented-candle-bouquet-sweedesi-911098.jpg",
        flavor: "Vanilla",
        category: "spices",
        sizes: [
            { size: "Small", price: 179, originalPrice: 269 },
            { size: "Medium", price: 259, originalPrice: 369 },
            { size: "Large", price: 359, originalPrice: 499 }
        ],
        stock: 20,
        rating: 4.9,
        reviews: 18
    },
    {
        id: 3,
        name: "Rose Garden",
        description: "Elegant rose fragrance that fills your space with romance",
        price: 324,
        originalPrice: 449,
        image: "RIZ08152.webp",
        flavor: "Rose",
        category: "flowers"
    },
    {
        id: 4,
        name: "Ocean Breeze",
        description: "Fresh and invigorating ocean scent",
        price: 299,
        originalPrice: 419,
        image: "twilight-sky-scented-candle-twilight-sky-scented-candle-42231119085824.webp",
        flavor: "Ocean Breeze",
        category: "fresh"
    },
    {
        id: 5,
        name: "Cinnamon Spice",
        description: "Warm and cozy cinnamon fragrance perfect for autumn",
        price: 269,
        originalPrice: 379,
        image: "CB_F23_FF_10_102_Ver_001_V2.jpeg",
        flavor: "Cinnamon",
        category: "spices"
    },
    {
        id: 6,
        name: "Jasmine Nights",
        description: "Exotic jasmine fragrance for a luxurious atmosphere",
        price: 349,
        originalPrice: 479,
        image: "bougie-3-meches.jpg",
        flavor: "Jasmine",
        category: "flowers"
    },
    {
        id: 7,
        name: "Citrus Fresh",
        description: "Energizing citrus blend to brighten your day",
        price: 284,
        originalPrice: 399,
        image: "GIDEA3009_02.webp",
        flavor: "Citrus",
        category: "fruits"
    },
    {
        id: 8,
        name: "Eucalyptus Mint",
        description: "Refreshing and calming eucalyptus with a hint of mint",
        price: 299,
        originalPrice: 419,
        image: "INAC8147LA_1.webp",
        flavor: "Eucalyptus",
        category: "fresh"
    },
    {
        id: 9,
        name: "Apple Cider",
        description: "Warm apple cider scent perfect for cozy evenings",
        price: 269,
        originalPrice: 379,
        image: "INAC8150CB_1.webp",
        flavor: "Apple",
        category: "fruits"
    },
    {
        id: 10,
        name: "Pine Forest",
        description: "Natural pine fragrance bringing the outdoors inside",
        price: 284,
        originalPrice: 399,
        image: "Willow_and_Finn_StudioJun25-0927_460x.webp",
        flavor: "Pine",
        category: "woody"
    },
    {
        id: 11,
        name: "Honey Suckle",
        description: "Sweet and floral honeysuckle fragrance",
        price: 299,
        originalPrice: 419,
        image: "candle-scents-sparkles-shine-scented-candle-sparkles-shine-scented-candle-42688871727360_1080x.webp",
        flavor: "Honeysuckle",
        category: "flowers"
    },
    {
        id: 12,
        name: "Strawberry Delight",
        description: "Sweet and juicy strawberry fragrance",
        price: 284,
        originalPrice: 399,
        image: "Scented-candle-in-Mitti-Kulhad-Set-of-2-3.webp",
        flavor: "Strawberry",
        category: "fruits"
    },
    {
        id: 13,
        name: "Peach Blossom",
        description: "Delicate peach fragrance with floral notes",
        price: 299,
        originalPrice: 419,
        image: "1_3d1e66cd-d93b-4249-9e8e-c26d342db6d1.webp",
        flavor: "Peach",
        category: "fruits"
    },
    {
        id: 14,
        name: "Mango Tango",
        description: "Tropical mango fragrance",
        price: 324,
        originalPrice: 449,
        image: "4_3d73a7ff-5946-4464-a6cc-414e0d83a185.webp",
        flavor: "Mango",
        category: "fruits"
    },
    {
        id: 15,
        name: "Sandalwood Serenity",
        description: "Earthy sandalwood fragrance for peace",
        price: 349,
        originalPrice: 479,
        image: "71HZFKQIbtL.webp",
        flavor: "Sandalwood",
        category: "woody"
    },
    {
        id: 16,
        name: "Cedar Wood",
        description: "Warm cedar wood fragrance",
        price: 284,
        originalPrice: 399,
        image: "71O_9p1Il0L.jpg",
        flavor: "Cedar",
        category: "woody"
    },
    {
        id: 17,
        name: "Lily of the Valley",
        description: "Fresh lily fragrance",
        price: 299,
        originalPrice: 419,
        image: "71umCKnKw3L._AC_UF894,1000_QL80_.jpg",
        flavor: "Lily",
        category: "flowers"
    },
    {
        id: 18,
        name: "Peony Petals",
        description: "Elegant peony fragrance",
        price: 324,
        originalPrice: 449,
        image: "81riNN+dlBL.jpg",
        flavor: "Peony",
        category: "flowers"
    },
    {
        id: 19,
        name: "Fresh Mint",
        description: "Cooling mint fragrance",
        price: 269,
        originalPrice: 379,
        image: "81v79cn3LsL._SL1500_.jpg",
        flavor: "Mint",
        category: "fresh"
    },
    {
        id: 20,
        name: "Fresh Cotton",
        description: "Clean and fresh cotton scent",
        price: 284,
        originalPrice: 399,
        image: "667e49f77cdad07f8844d210-mtlee-8-pcs-aesthetic-candles-geometric.jpg",
        flavor: "Fresh Cotton",
        category: "fresh"
    },
    {
        id: 21,
        name: "Clove Spice",
        description: "Warm clove fragrance",
        price: 299,
        originalPrice: 419,
        image: "-473Wx593H-466833505-multi-MODEL.avif",
        flavor: "Clove",
        category: "spices"
    },
    {
        id: 22,
        name: "Ginger Snap",
        description: "Spicy ginger fragrance",
        price: 284,
        originalPrice: 399,
        image: "0d325525-fde5-40ca-b910-a0698944fca6.png",
        flavor: "Ginger",
        category: "spices"
    },
    {
        id: 23,
        name: "Lemon Zest",
        description: "Fresh lemon fragrance",
        price: 269,
        originalPrice: 379,
        image: "26-Shape-Smokeless-Fragrant-Candle-Aesthetic-Scented-Candles-Decoration-Christmas-Handmade-DIY-Home-Room-Aroma-Decor-Accessories-acacuss-5633.webp",
        flavor: "Lemon",
        category: "fruits"
    },
    {
        id: 24,
        name: "Orange Blossom",
        description: "Sweet orange fragrance",
        price: 284,
        originalPrice: 399,
        image: "Tặng_nến_thơm_cho_bạn_trai_là_món_quà_tuyệt_vời_giúp_anh_ấy_thư_giãn_sau_một_ngày_dài_mệt_mỏi.webp",
        flavor: "Orange",
        category: "fruits"
    },
    {
        id: 25,
        name: "Heart Shape Mini Candles Set - Pink",
        description: "10 mini heart-shaped candles in pink - Perfect for gifting and decoration",
        price: 297,
        originalPrice: 499,
        image: "How-to-Use-Scented-Candles-Wick-Magic.jpg",
        flavor: "Heart Shape",
        category: "special"
    },
    {
        id: 26,
        name: "Heart Shape Mini Candles Set - Red",
        description: "10 mini heart-shaped candles in romantic red - Perfect for Valentine's Day",
        price: 297,
        originalPrice: 499,
        image: "81riNN+dlBL (1).jpg",
        flavor: "Heart Shape",
        category: "special"
    },
    {
        id: 27,
        name: "Heart Shape Mini Candles Set - White",
        description: "10 mini heart-shaped candles in elegant white - Perfect for weddings and special occasions",
        price: 297,
        originalPrice: 499,
        image: "floryn-decor-multiple-fragrance-lid-jar-candle-combo-of-3-multicolor-2-500x500.webp",
        flavor: "Heart Shape",
        category: "special"
    },
    {
        id: 28,
        name: "Heart Shape Mini Candles Set - Rose Gold",
        description: "10 mini heart-shaped candles in luxurious rose gold - Perfect for premium gifting",
        price: 297,
        originalPrice: 499,
        image: "pack-of-4-cherry-blossom-scented-candles-g-decor-45695.webp",
        flavor: "Heart Shape",
        category: "special"
    },
    {
        id: 29,
        name: "Bunny Shape Mini Candles Set",
        description: "10 mini bunny-shaped candles - Adorable and cute, perfect for Easter and gifting",
        price: 297,
        originalPrice: 499,
        image: "G56170_b208f769-ba7b-4669-8fdb-a123afb21a11.webp",
        flavor: "Bunny Shape",
        category: "special"
    },
    {
        id: 30,
        name: "Circle Shape Mini Candles Set",
        description: "10 mini circle-shaped candles - Classic round design, perfect for any occasion",
        price: 297,
        originalPrice: 499,
        image: "festive-mini-glow-small-jar-scented-candles-for-diwali-gifting-festive-mini-glow-small-jar-scented-c-ezu3ti.webp",
        flavor: "Circle Shape",
        category: "special"
    },
    {
        id: 31,
        name: "Square Shape Mini Candles Set",
        description: "10 mini square-shaped candles - Modern geometric design, elegant and stylish",
        price: 297,
        originalPrice: 499,
        image: "a-beautiful-luxurious-scented-candle-on-the-background-of-a-beautiful-room-decorated-for-christmas--1163818_1.webp",
        flavor: "Square Shape",
        category: "special"
    },
    {
        id: 32,
        name: "Triangle Shape Mini Candles Set",
        description: "10 mini triangle-shaped candles - Unique geometric design, modern and trendy",
        price: 297,
        originalPrice: 499,
        image: "Ekam-candles-and-home-fragrances-5.jpg",
        flavor: "Triangle Shape",
        category: "special"
    },
    {
        id: 33,
        name: "Star Shape Mini Candles Set",
        description: "10 mini star-shaped candles - Magical and twinkling, perfect for celebrations",
        price: 297,
        originalPrice: 499,
        image: "image_zoom.jpeg",
        flavor: "Star Shape",
        category: "special"
    }
];

// All Flavors Data
const allFlavors = [
    // Flowers
    { name: "Rose", emoji: "🌹", category: "flowers" },
    { name: "Lavender", emoji: "💜", category: "flowers" },
    { name: "Jasmine", emoji: "🌸", category: "flowers" },
    { name: "Lily", emoji: "🌺", category: "flowers" },
    { name: "Peony", emoji: "🌷", category: "flowers" },
    { name: "Gardenia", emoji: "🌼", category: "flowers" },
    { name: "Magnolia", emoji: "🌻", category: "flowers" },
    { name: "Cherry Blossom", emoji: "🌸", category: "flowers" },
    { name: "Honeysuckle", emoji: "🌺", category: "flowers" },
    { name: "Tulip", emoji: "🌷", category: "flowers" },
    { name: "Orchid", emoji: "🌺", category: "flowers" },
    { name: "Sunflower", emoji: "🌻", category: "flowers" },
    
    // Fruits
    { name: "Apple", emoji: "🍎", category: "fruits" },
    { name: "Citrus", emoji: "🍊", category: "fruits" },
    { name: "Strawberry", emoji: "🍓", category: "fruits" },
    { name: "Mango", emoji: "🥭", category: "fruits" },
    { name: "Peach", emoji: "🍑", category: "fruits" },
    { name: "Pineapple", emoji: "🍍", category: "fruits" },
    { name: "Watermelon", emoji: "🍉", category: "fruits" },
    { name: "Berry", emoji: "🫐", category: "fruits" },
    { name: "Coconut", emoji: "🥥", category: "fruits" },
    { name: "Lemon", emoji: "🍋", category: "fruits" },
    { name: "Orange", emoji: "🍊", category: "fruits" },
    { name: "Grape", emoji: "🍇", category: "fruits" },
    
    // Spices
    { name: "Cinnamon", emoji: "🍂", category: "spices" },
    { name: "Vanilla", emoji: "🤎", category: "spices" },
    { name: "Clove", emoji: "🌿", category: "spices" },
    { name: "Nutmeg", emoji: "🌰", category: "spices" },
    { name: "Cardamom", emoji: "🌿", category: "spices" },
    { name: "Ginger", emoji: "🟠", category: "spices" },
    { name: "Chai", emoji: "☕", category: "spices" },
    { name: "Pumpkin Spice", emoji: "🎃", category: "spices" },
    
    // Fresh & Clean
    { name: "Ocean Breeze", emoji: "🌊", category: "fresh" },
    { name: "Eucalyptus", emoji: "🌿", category: "fresh" },
    { name: "Mint", emoji: "🌱", category: "fresh" },
    { name: "Linen", emoji: "🧺", category: "fresh" },
    { name: "Rain", emoji: "🌧️", category: "fresh" },
    { name: "Fresh Cotton", emoji: "☁️", category: "fresh" },
    { name: "Sea Salt", emoji: "🧂", category: "fresh" },
    { name: "Bamboo", emoji: "🎋", category: "fresh" },
    
    // Special Shapes
    { name: "Heart Shape", emoji: "❤️", category: "special" },
    { name: "Bunny Shape", emoji: "🐰", category: "special" },
    { name: "Circle Shape", emoji: "⭕", category: "special" },
    { name: "Square Shape", emoji: "⬜", category: "special" },
    { name: "Triangle Shape", emoji: "🔺", category: "special" },
    { name: "Star Shape", emoji: "⭐", category: "special" }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('candlyyCart')) || [];

// Wishlist
let wishlist = JSON.parse(localStorage.getItem('candlyyWishlist')) || [];

// Recently Viewed Products
let recentlyViewed = JSON.parse(localStorage.getItem('candlyyRecentlyViewed')) || [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartIcon = document.getElementById('cartIcon');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const paymentSection = document.getElementById('paymentSection');
const paymentModal = document.getElementById('paymentModal');
const closePaymentForm = document.getElementById('closePaymentForm');
const paymentMethod = document.getElementById('paymentMethod');
const upiSection = document.getElementById('upiSection');
const paymentForm = document.getElementById('paymentForm');
const flavorsGrid = document.getElementById('flavorsGrid');
const flavorCategoryBtns = document.querySelectorAll('.flavor-category-btn');
const searchInput = document.getElementById('searchInput');
const wishlistIcon = document.getElementById('wishlistIcon');
const wishlistSidebar = document.getElementById('wishlistSidebar');
const closeWishlist = document.getElementById('closeWishlist');
const wishlistItems = document.getElementById('wishlistItems');
const wishlistCount = document.getElementById('wishlistCount');
const quickViewModal = document.getElementById('quickViewModal');
const closeQuickView = document.getElementById('closeQuickView');
const quickViewContent = document.getElementById('quickViewContent');
const newsletterPopup = document.getElementById('newsletterPopup');
const closeNewsletter = document.getElementById('closeNewsletter');


// Comparison Functions
function addToComparison(productId, event) {
    if (event) {
        event.stopPropagation();
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Check if already in comparison
    if (comparisonProducts.some(p => p.id === productId)) {
        removeFromComparison(productId);
        return;
    }
    
    // Check if max products reached
    if (comparisonProducts.length >= MAX_COMPARISON_PRODUCTS) {
        alert(`You can compare up to ${MAX_COMPARISON_PRODUCTS} products at a time. Please remove one first.`);
        return;
    }
    
    // Add to comparison
    comparisonProducts.push(product);
    updateComparisonUI();
    saveComparison();
    
    // Show notification
    showComparisonNotification(product.name, 'added');
}

function removeFromComparison(productId) {
    comparisonProducts = comparisonProducts.filter(p => p.id !== productId);
    updateComparisonUI();
    saveComparison();
    
    const product = products.find(p => p.id === productId);
    if (product) {
        showComparisonNotification(product.name, 'removed');
    }
}

function clearComparison() {
    comparisonProducts = [];
    updateComparisonUI();
    saveComparison();
}

function updateComparisonUI() {
    const comparisonBar = document.getElementById('comparisonBar');
    const comparisonBarItems = document.getElementById('comparisonBarItems');
    const comparisonCount = document.getElementById('comparisonCount');
    
    // Update count
    if (comparisonCount) {
        comparisonCount.textContent = comparisonProducts.length;
    }
    
    // Show/hide comparison bar
    if (comparisonBar) {
        if (comparisonProducts.length > 0) {
            comparisonBar.style.display = 'block';
        } else {
            comparisonBar.style.display = 'none';
        }
    }
    
    // Update comparison bar items
    if (comparisonBarItems) {
        comparisonBarItems.innerHTML = comparisonProducts.map(product => `
            <div class="comparison-bar-item">
                <img src="${product.image}" alt="${product.name}">
                <span class="comparison-item-name">${product.name}</span>
                <button class="comparison-item-remove" onclick="removeFromComparison(${product.id})" title="Remove">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }
    
    // Update compare buttons in product cards
    document.querySelectorAll('.compare-btn').forEach(btn => {
        const productId = parseInt(btn.getAttribute('onclick').match(/\d+/)[0]);
        if (comparisonProducts.some(p => p.id === productId)) {
            btn.classList.add('active');
            btn.title = 'Remove from Comparison';
        } else {
            btn.classList.remove('active');
            btn.title = 'Add to Comparison';
        }
    });
}

function openComparisonModal() {
    if (comparisonProducts.length < 2) {
        alert('Please select at least 2 products to compare.');
        return;
    }
    
    const comparisonModal = document.getElementById('comparisonModal');
    const comparisonTableContainer = document.getElementById('comparisonTableContainer');
    
    if (!comparisonModal || !comparisonTableContainer) return;
    
    // Generate comparison table
    comparisonTableContainer.innerHTML = generateComparisonTable();
    
    // Show modal
    comparisonModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeComparisonModal() {
    const comparisonModal = document.getElementById('comparisonModal');
    if (comparisonModal) {
        comparisonModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function generateComparisonTable() {
    if (comparisonProducts.length === 0) return '';
    
    // Get all features to compare
    const features = [
        { label: 'Product', key: 'name', type: 'text' },
        { label: 'Image', key: 'image', type: 'image' },
        { label: 'Price', key: 'price', type: 'price' },
        { label: 'Original Price', key: 'originalPrice', type: 'price' },
        { label: 'Description', key: 'description', type: 'text' },
        { label: 'Flavor', key: 'flavor', type: 'text' },
        { label: 'Category', key: 'category', type: 'text' },
        { label: 'Rating', key: 'rating', type: 'rating' },
        { label: 'Reviews', key: 'reviews', type: 'number' },
        { label: 'Stock', key: 'stock', type: 'stock' },
        { label: 'Sizes Available', key: 'sizes', type: 'sizes' }
    ];
    
    let tableHTML = `
        <div class="comparison-table-wrapper">
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th>Feature</th>
                        ${comparisonProducts.map(product => `<th><div class="comparison-header-product"><img src="${product.image}" alt="${product.name}"><span>${product.name}</span></div></th>`).join('')}
                    </tr>
                </thead>
                <tbody>
    `;
    
    features.forEach(feature => {
        tableHTML += '<tr>';
        tableHTML += `<td class="feature-label">${feature.label}</td>`;
        
        comparisonProducts.forEach(product => {
            tableHTML += '<td class="feature-value">';
            
            switch(feature.type) {
                case 'image':
                    tableHTML += `<img src="${product[feature.key] || product.image}" alt="${product.name}" class="comparison-product-image">`;
                    break;
                case 'price':
                    const price = product[feature.key];
                    if (price) {
                        tableHTML += `₹${price}`;
                    } else {
                        tableHTML += '<span class="not-available">-</span>';
                    }
                    break;
                case 'rating':
                    if (product[feature.key]) {
                        const rating = product[feature.key];
                        tableHTML += `
                            <div class="comparison-rating">
                                <div class="stars">
                                    ${Array(5).fill(0).map((_, i) => 
                                        `<i class="fas fa-star ${i < Math.floor(rating) ? 'filled' : i < rating ? 'half' : ''}"></i>`
                                    ).join('')}
                                </div>
                                <span>${rating}</span>
                            </div>
                        `;
                    } else {
                        tableHTML += '<span class="not-available">-</span>';
                    }
                    break;
                case 'stock':
                    const stock = product[feature.key];
                    const stockClass = stock > 10 ? 'in-stock' : stock > 0 ? 'low-stock' : 'out-of-stock';
                    const stockText = stock > 10 ? 'In Stock' : stock > 0 ? `Only ${stock} left` : 'Out of Stock';
                    tableHTML += `<span class="stock-status ${stockClass}">${stockText}</span>`;
                    break;
                case 'sizes':
                    if (product.sizes && product.sizes.length > 0) {
                        tableHTML += `<div class="comparison-sizes">${product.sizes.map(s => s.size).join(', ')}</div>`;
                    } else {
                        tableHTML += '<span class="not-available">-</span>';
                    }
                    break;
                case 'text':
                default:
                    const value = product[feature.key];
                    tableHTML += value ? `<span>${value}</span>` : '<span class="not-available">-</span>';
                    break;
            }
            
            tableHTML += '</td>';
        });
        
        tableHTML += '</tr>';
    });
    
    // Add action buttons row
    tableHTML += `
                    <tr class="action-row">
                        <td class="feature-label">Actions</td>
                        ${comparisonProducts.map(product => `
                            <td class="feature-value">
                                <button class="comparison-add-cart-btn" onclick="addToCart(${product.id}); closeComparisonModal();">
                                    <i class="fas fa-shopping-cart"></i> Add to Cart
                                </button>
                                <button class="comparison-quick-view-btn" onclick="showQuickView(${product.id}); closeComparisonModal();">
                                    <i class="fas fa-eye"></i> Quick View
                                </button>
                            </td>
                        `).join('')}
                    </tr>
                </tbody>
            </table>
        </div>
    `;
    
    return tableHTML;
}

function showComparisonNotification(productName, action) {
    const notification = document.createElement('div');
    notification.className = 'comparison-notification';
    notification.innerHTML = `
        <i class="fas fa-${action === 'added' ? 'check-circle' : 'times-circle'}"></i>
        <span>${productName} ${action === 'added' ? 'added to' : 'removed from'} comparison</span>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 100);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

function saveComparison() {
    localStorage.setItem('comparisonProducts', JSON.stringify(comparisonProducts.map(p => p.id)));
}

function loadComparison() {
    const saved = localStorage.getItem('comparisonProducts');
    if (saved) {
        const productIds = JSON.parse(saved);
        comparisonProducts = productIds.map(id => products.find(p => p.id === id)).filter(p => p);
        updateComparisonUI();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderFlavors();
    updateCartUI();
    initCarousel();
    initPaymentForm();
    initFlavorFilters();
    initSwipeIndicators();
    initPaymentOptions();
    initSearch();
    initWishlist();
    initQuickView();
    initFAQ();
    initNewsletter();
    initGiftWrapping();
    updateWishlistUI();
    renderRecentlyViewed();
    initScrollAnimations();
    initSocialProof();
    loadComparison();
    initOrderTracking();
    
    // Initialize FAQ again after a short delay to ensure DOM is fully ready
    setTimeout(() => {
        initFAQ();
    }, 500);
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Carousel Functionality
function initCarousel() {
    if (prevBtn && nextBtn && productsGrid) {
        prevBtn.addEventListener('click', () => {
            productsGrid.scrollBy({
                left: -300,
                behavior: 'smooth'
            });
        });
        
        nextBtn.addEventListener('click', () => {
            productsGrid.scrollBy({
                left: 300,
                behavior: 'smooth'
            });
        });
    }
}

// Initialize Swipe Indicators
function initSwipeIndicators() {
    // Flavors grid indicators
    const flavorsWrapper = document.querySelector('.flavors-scroll-wrapper');
    if (flavorsWrapper) {
        const flavorsGrid = document.getElementById('flavorsGrid');
        const flavorsLeftIndicator = flavorsWrapper.querySelector('.left-indicator');
        const flavorsRightIndicator = flavorsWrapper.querySelector('.right-indicator');
        
        if (flavorsLeftIndicator && flavorsRightIndicator && flavorsGrid) {
            flavorsLeftIndicator.addEventListener('click', () => {
                flavorsGrid.scrollBy({
                    left: -200,
                    behavior: 'smooth'
                });
            });
            
            flavorsRightIndicator.addEventListener('click', () => {
                flavorsGrid.scrollBy({
                    left: 200,
                    behavior: 'smooth'
                });
            });
        }
    }
    
    // Flavor products scroll indicators
    const flavorProductsWrapper = document.querySelector('.flavor-products-scroll-wrapper');
    if (flavorProductsWrapper) {
        const flavorProductsScroll = document.getElementById('flavorProductsScroll');
        const productsLeftIndicator = flavorProductsWrapper.querySelector('.left-indicator');
        const productsRightIndicator = flavorProductsWrapper.querySelector('.right-indicator');
        
        if (productsLeftIndicator && productsRightIndicator && flavorProductsScroll) {
            productsLeftIndicator.addEventListener('click', () => {
                flavorProductsScroll.scrollBy({
                    left: -300,
                    behavior: 'smooth'
                });
            });
            
            productsRightIndicator.addEventListener('click', () => {
                flavorProductsScroll.scrollBy({
                    left: 300,
                    behavior: 'smooth'
                });
            });
        }
    }
}

// Payment Form Functionality
function initPaymentForm() {
    // Open payment modal when clicking payment section
    if (paymentSection && paymentModal) {
        paymentSection.addEventListener('click', () => {
            paymentModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close payment modal
    if (closePaymentForm) {
        closePaymentForm.addEventListener('click', () => {
            paymentModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close modal when clicking outside
    if (paymentModal) {
        paymentModal.addEventListener('click', (e) => {
            if (e.target === paymentModal) {
                paymentModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Toggle UPI section based on payment method
    if (paymentMethod && upiSection) {
        paymentMethod.addEventListener('change', (e) => {
            if (e.target.value === 'upi') {
                upiSection.style.display = 'block';
            } else {
                upiSection.style.display = 'none';
            }
        });
    }
    
    // Card number formatting
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }
    
    // Expiry date formatting
    const expiryDate = document.getElementById('expiryDate');
    if (expiryDate) {
        expiryDate.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }
    
    // Payment form submission
    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const method = paymentMethod.value;
            if (method === 'upi') {
                alert('UPI payment instructions sent! Please complete the payment and share the transaction screenshot.');
            } else {
                alert('Thank you! Your payment information has been received. In a real website, this would process your payment.');
            }
            paymentModal.classList.remove('active');
            document.body.style.overflow = '';
            paymentForm.reset();
        });
    }
}

// Copy UPI ID functions
function copyUpiId() {
    const upiId = document.getElementById('upiId');
    if (upiId) {
        upiId.select();
        document.execCommand('copy');
        alert('UPI ID copied to clipboard!');
    }
}

function copyDirectUpiId() {
    const directUpiId = document.getElementById('directUpiId');
    if (directUpiId) {
        directUpiId.select();
        document.execCommand('copy');
        alert('UPI ID copied to clipboard!');
    }
}

// Render Products
function renderProducts() {
    renderProductsOriginal();
}

function renderProductsOriginal() {
    const productsGrid = document.getElementById('productsGrid');
    if (productsGrid) {
        productsGrid.innerHTML = products.map(product => {
            const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
            const isInWishlist = wishlist.some(item => item.id === product.id);
            const stockStatus = product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-of-stock';
            const stockText = product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of Stock';
            
            return `
            <div class="product-card" data-product-id="${product.id}">
                ${product.originalPrice ? `<div class="offer-badge">${discount}% OFF</div>` : ''}
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy" onclick="showQuickView(${product.id})">
                    <div class="product-actions">
                        <button class="quick-view-btn" onclick="showQuickView(${product.id})" title="Quick View">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id}, event)" title="${isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button class="compare-btn" onclick="addToComparison(${product.id}, event)" title="Add to Comparison">
                            <i class="fas fa-balance-scale"></i>
                        </button>
                    </div>
                    ${product.stock === 0 ? '<div class="out-of-stock-overlay">Out of Stock</div>' : ''}
                </div>
                <div class="product-info">
                    ${product.rating ? `
                    <div class="product-rating">
                        <div class="stars">
                            ${Array(5).fill(0).map((_, i) => 
                                `<i class="fas fa-star ${i < Math.floor(product.rating) ? 'filled' : i < product.rating ? 'half' : ''}"></i>`
                            ).join('')}
                        </div>
                        <span class="rating-text">${product.rating} (${product.reviews || 0} reviews)</span>
                    </div>
                    ` : ''}
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price-container">
                        ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                        <div class="product-price">₹${product.price}</div>
                    </div>
                    <div class="stock-status ${stockStatus}">
                        <i class="fas fa-${stockStatus === 'in-stock' ? 'check-circle' : stockStatus === 'low-stock' ? 'exclamation-circle' : 'times-circle'}"></i>
                        ${stockText}
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        `;
        }).join('');
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Show success animation
    showAddToCartAnimation();
    
    saveCart();
    updateCartUI();
    
    // Open cart sidebar
    cartSidebar.classList.add('active');
}

// Remove from Cart
function removeFromCart(productId, event) {
    // Prevent event propagation to avoid closing cart
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    
    // Cart stays open - user can manually close using the close button
    // Only auto-close if cart becomes completely empty (commented out)
    // if (cart.length === 0) {
    //     setTimeout(() => {
    //         cartSidebar.classList.remove('active');
    //     }, 300);
    // }
}

// Update Quantity
function updateQuantity(productId, change, event) {
    // Prevent event propagation to avoid closing cart
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId, event);
    } else {
        saveCart();
        updateCartUI();
    }
}

// Update Cart UI
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        const cartSubtotal = document.getElementById('cartSubtotal');
        if (cartSubtotal) cartSubtotal.textContent = '0';
        if (cartTotal) cartTotal.textContent = '0';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, #ffb6c1, #d8b4fe)';">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus-btn" onclick="updateQuantity(${item.id}, -1, event)" title="Decrease quantity">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn plus-btn" onclick="updateQuantity(${item.id}, 1, event)" title="Increase quantity">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id}, event)" title="Remove item">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
        
        // Update totals
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const giftWrap = document.getElementById('giftWrapping')?.checked ? 50 : 0;
        const total = subtotal + giftWrap;
        
        const cartSubtotal = document.getElementById('cartSubtotal');
        if (cartSubtotal) cartSubtotal.textContent = subtotal;
        if (cartTotal) cartTotal.textContent = total;
    }
}

// Set Quantity
function setQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    if (quantity <= 0) {
        removeFromCart(productId);
    } else {
        item.quantity = quantity;
        saveCart();
        updateCartUI();
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('candlyyCart', JSON.stringify(cart));
}

// Cart Sidebar Toggle
cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    cartSidebar.classList.toggle('active');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

// Close cart when clicking outside
document.addEventListener('click', (e) => {
    if (cartSidebar.classList.contains('active')) {
        // Don't close if clicking inside cart or on cart icon
        const isClickInsideCart = cartSidebar.contains(e.target);
        const isClickOnCartIcon = cartIcon.contains(e.target);
        const isClickOnQuantityBtn = e.target.closest('.quantity-btn') !== null;
        const isClickOnRemoveBtn = e.target.closest('.remove-item') !== null;
        const isClickOnCartItem = e.target.closest('.cart-item') !== null;
        
        // Only close if clicking completely outside the cart
        if (!isClickInsideCart && !isClickOnCartIcon && !isClickOnQuantityBtn && !isClickOnRemoveBtn && !isClickOnCartItem) {
            cartSidebar.classList.remove('active');
        }
    }
});

// Checkout
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Open payment modal to show payment options
    if (paymentModal) {
        paymentModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Update order summary in payment modal
        updatePaymentOrderSummary();
        
        // Reset payment form display
        const paymentFormWrapper = document.getElementById('paymentFormWrapper');
        if (paymentFormWrapper) {
            paymentFormWrapper.style.display = 'none';
        }
    }
});

// Update Order Summary in Payment Modal
function updatePaymentOrderSummary() {
    const paymentOrderSummary = document.getElementById('paymentOrderSummary');
    const paymentTotal = document.getElementById('paymentTotal');
    
    if (paymentOrderSummary && paymentTotal) {
        if (cart.length > 0) {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const giftWrap = document.getElementById('giftWrapping')?.checked ? 50 : 0;
            const total = subtotal + giftWrap;
            
            paymentOrderSummary.innerHTML = cart.map(item => `
                <div class="order-item">
                    <span>${item.name} x ${item.quantity}</span>
                    <span>₹${item.price * item.quantity}</span>
                </div>
            `).join('') + (giftWrap > 0 ? `
                <div class="order-item">
                    <span>Gift Wrapping</span>
                    <span>₹${giftWrap}</span>
                </div>
            ` : '');
            
            paymentTotal.textContent = total;
        } else {
            paymentOrderSummary.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            paymentTotal.textContent = '0';
        }
    }
}

// Initialize Payment Option Selection
function initPaymentOptions() {
    const paymentOptions = document.querySelectorAll('.payment-option-card');
    const paymentFormWrapper = document.getElementById('paymentFormWrapper');
    
    paymentOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all options
            paymentOptions.forEach(opt => opt.classList.remove('active'));
            // Add active class to clicked option
            option.classList.add('active');
            
            const paymentType = option.getAttribute('data-payment');
            
            // Hide all payment forms
            const allForms = document.querySelectorAll('.payment-form-content');
            allForms.forEach(form => form.style.display = 'none');
            
            // Show payment form wrapper
            if (paymentFormWrapper) {
                paymentFormWrapper.style.display = 'block';
            }
            
            // Show relevant form based on selection
            if (paymentType === 'card') {
                document.getElementById('cardPaymentForm').style.display = 'block';
            } else if (paymentType === 'upi') {
                document.getElementById('upiPaymentForm').style.display = 'block';
            } else if (paymentType === 'gpay') {
                document.getElementById('gpayInstructions').style.display = 'block';
            } else if (paymentType === 'phonepe') {
                document.getElementById('phonepeInstructions').style.display = 'block';
            }
        });
    });
}

// Show Add to Cart Animation
function showAddToCartAnimation() {
    const animation = document.createElement('div');
    animation.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #ff69b4, #d8b4fe);
        color: white;
        padding: 20px 40px;
        border-radius: 30px;
        font-size: 1.2rem;
        font-weight: bold;
        z-index: 3000;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        animation: fadeInOut 2s ease-in-out;
    `;
    animation.textContent = 'Added to Cart! ✓';
    document.body.appendChild(animation);
    
    setTimeout(() => {
        animation.remove();
    }, 2000);
}

// Add fadeInOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }
`;
document.head.appendChild(style);

// Form Submissions
document.querySelector('.contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    e.target.reset();
});

document.querySelector('.newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
    e.target.reset();
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.product-card, .aplus-card, .about-content, .flavor-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Render Flavors
function renderFlavors(category = 'all') {
    if (!flavorsGrid) return;
    
    // Filter flavors based on category
    let filteredFlavors;
    if (category === 'all') {
        filteredFlavors = allFlavors;
    } else {
        filteredFlavors = allFlavors.filter(flavor => {
            // Normalize category names for matching
            const flavorCategory = flavor.category.toLowerCase();
            const selectedCategory = category.toLowerCase();
            return flavorCategory === selectedCategory;
        });
    }
    
    // Debug: log filtered results
    console.log(`Rendering ${filteredFlavors.length} flavors for category: ${category}`);
    
    // Clear the grid before rendering
    flavorsGrid.innerHTML = '';
    
    // Render filtered flavors
    flavorsGrid.innerHTML = filteredFlavors.map(flavor => `
        <div class="flavor-item" data-category="${flavor.category}" data-flavor="${flavor.name}" onclick="showFlavorProducts('${flavor.name}')">
            <div class="flavor-emoji">${flavor.emoji}</div>
            <div class="flavor-name">${flavor.name}</div>
            <div class="flavor-category-tag">${flavor.category.charAt(0).toUpperCase() + flavor.category.slice(1)}</div>
        </div>
    `).join('');
    
    // Scroll to start of grid after filtering
    if (flavorsGrid.scrollLeft !== 0) {
        flavorsGrid.scrollTo({ left: 0, behavior: 'smooth' });
    }
}

// Show Products for Selected Flavor
function showFlavorProducts(flavorName) {
    // Filter products by flavor name
    const matchingProducts = products.filter(product => 
        product.flavor.toLowerCase().includes(flavorName.toLowerCase()) ||
        flavorName.toLowerCase().includes(product.flavor.toLowerCase())
    );
    
    // If no exact match, try to find similar flavors
    let filteredProducts = matchingProducts;
    if (filteredProducts.length === 0) {
        // Try partial matches
        filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(flavorName.toLowerCase()) ||
            product.description.toLowerCase().includes(flavorName.toLowerCase())
        );
    }
    
    // Show all matching products (up to 4-5 for horizontal scroll)
    const productsToShow = filteredProducts.slice(0, 5);
    
    if (productsToShow.length > 0) {
        // Get the selected flavor section elements
        const selectedSection = document.getElementById('selectedFlavorSection');
        const selectedTitle = document.getElementById('selectedFlavorTitle');
        const productsScroll = document.getElementById('flavorProductsScroll');
        
        if (selectedSection && selectedTitle && productsScroll) {
            // Update title
            selectedTitle.textContent = `${flavorName} Candles`;
            
            // Render products in horizontal scroll
            productsScroll.innerHTML = productsToShow.map(product => {
                const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
                return `
                <div class="product-card">
                    ${product.originalPrice ? `<div class="offer-badge">${discount}% OFF</div>` : ''}
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-price-container">
                            ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                            <div class="product-price">₹${product.price}</div>
                        </div>
                        <button class="add-to-cart" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                    </div>
                </div>
            `;
            }).join('');
            
            // Show the section
            selectedSection.style.display = 'block';
            
            // Smooth scroll to the section
            setTimeout(() => {
                selectedSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }
    } else {
        // Show message if no products found
        alert(`We're working on adding ${flavorName} candles! Check back soon.`);
    }
}

// Close Flavor Section
function closeFlavorSection() {
    const selectedSection = document.getElementById('selectedFlavorSection');
    if (selectedSection) {
        selectedSection.style.display = 'none';
    }
}

// Initialize Flavor Filters
function initFlavorFilters() {
    // Re-query buttons to ensure we have the latest
    const flavorCategoryBtns = document.querySelectorAll('.flavor-category-btn');
    
    // Find the active button and show its category by default
    let defaultCategory = 'all';
    flavorCategoryBtns.forEach(btn => {
        if (btn.classList.contains('active')) {
            const category = btn.getAttribute('data-category');
            if (category) {
                defaultCategory = category;
            }
        }
    });
    
    // Render flavors with the default category (flowers if active button found)
    renderFlavors(defaultCategory);
    
    // Add click listeners to all category buttons
    flavorCategoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            flavorCategoryBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            // Get category from data-category attribute
            const category = btn.getAttribute('data-category');
            
            // Render flavors with the selected category
            if (category) {
                renderFlavors(category);
            } else {
                // Fallback: if no category attribute, try to get from button text
                const buttonText = btn.textContent.trim().toLowerCase();
                let categoryMap = {
                    'flowers': 'flowers',
                    'fruits': 'fruits',
                    'spices': 'spices',
                    'fresh & clean': 'fresh',
                    'special shapes': 'special'
                };
                const mappedCategory = categoryMap[buttonText];
                if (mappedCategory) {
                    renderFlavors(mappedCategory);
                } else {
                    renderFlavors('all');
                }
            }
        });
    });
}

// Initialize FAQ
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            // Remove any existing event listeners by cloning
            const newQuestion = question.cloneNode(true);
            question.parentNode.replaceChild(newQuestion, question);
            
            newQuestion.addEventListener('click', (e) => {
                e.stopPropagation();
                const isActive = item.classList.contains('active');
                
                // Close all FAQ items
                faqItems.forEach(faqItem => {
                    faqItem.classList.remove('active');
                    const faqAnswer = faqItem.querySelector('.faq-answer');
                    if (faqAnswer) {
                        faqAnswer.style.maxHeight = null;
                    }
                });
                
                // Open clicked item if it wasn't active
                if (!isActive) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            });
        }
    });
}

// Toggle Wishlist
function toggleWishlist(productId, event) {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex >= 0) {
        wishlist.splice(existingIndex, 1);
    } else {
        wishlist.push(product);
    }
    
    saveWishlist();
    updateWishlistUI();
    renderProducts(); // Re-render to update wishlist button state
    
    // Show feedback
    const btn = event?.target?.closest('.wishlist-btn');
    if (btn) {
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => {
            btn.style.transform = '';
        }, 200);
    }
}

// Initialize Wishlist
function initWishlist() {
    if (wishlistIcon && wishlistSidebar) {
        wishlistIcon.addEventListener('click', (e) => {
            e.preventDefault();
            wishlistSidebar.classList.add('active');
        });
    }
    
    const closeWishlist = document.getElementById('closeWishlist');
    if (closeWishlist) {
        closeWishlist.addEventListener('click', () => {
            wishlistSidebar.classList.remove('active');
        });
    }
    
    updateWishlistUI();
}

// Update Wishlist UI
function updateWishlistUI() {
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
    
    if (wishlistItems) {
        if (wishlist.length === 0) {
            wishlistItems.innerHTML = '<p class="empty-wishlist">Your wishlist is empty</p>';
        } else {
            wishlistItems.innerHTML = wishlist.map(item => `
                <div class="wishlist-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="wishlist-item-info">
                        <h4>${item.name}</h4>
                        <p>₹${item.price}</p>
                        <div class="wishlist-item-actions">
                            <button class="btn-add-to-cart" onclick="addToCart(${item.id}); toggleWishlist(${item.id});">Add to Cart</button>
                            <button class="btn-remove-wishlist" onclick="toggleWishlist(${item.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
}

// Save Wishlist
function saveWishlist() {
    localStorage.setItem('candlyyWishlist', JSON.stringify(wishlist));
}

// Initialize Quick View
function initQuickView() {
    const quickViewModal = document.getElementById('quickViewModal');
    const closeQuickView = document.getElementById('closeQuickView');
    
    if (closeQuickView && quickViewModal) {
        closeQuickView.addEventListener('click', () => {
            quickViewModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    if (quickViewModal) {
        quickViewModal.addEventListener('click', (e) => {
            if (e.target === quickViewModal) {
                quickViewModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// Show Quick View
function showQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Add to recently viewed
    addToRecentlyViewed(productId);
    
    const quickViewModal = document.getElementById('quickViewModal');
    const quickViewContent = document.getElementById('quickViewContent');
    
    if (quickViewModal && quickViewContent) {
        const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
        const isInWishlist = wishlist.some(item => item.id === product.id);
        const stockStatus = product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of Stock';
        
        quickViewContent.innerHTML = `
            <div class="quick-view-left">
                <div class="quick-view-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${product.originalPrice ? `<div class="offer-badge">${discount}% OFF</div>` : ''}
                </div>
            </div>
            <div class="quick-view-right">
                <h2>${product.name}</h2>
                ${product.rating ? `
                <div class="product-rating-quick">
                    <div class="stars">
                        ${Array(5).fill(0).map((_, i) => 
                            `<i class="fas fa-star ${i < Math.floor(product.rating) ? 'filled' : ''}"></i>`
                        ).join('')}
                    </div>
                    <span>${product.rating} (${product.reviews} reviews)</span>
                </div>
                ` : ''}
                <p class="quick-view-description">${product.description}</p>
                ${product.sizes && product.sizes.length > 0 ? `
                <div class="size-selector">
                    <label>Select Size:</label>
                    <div class="size-options">
                        ${product.sizes.map((size, index) => `
                            <button class="size-btn ${index === 1 ? 'active' : ''}" data-price="${size.price}" data-original="${size.originalPrice}">
                                ${size.size}
                            </button>
                        `).join('')}
                    </div>
                </div>
                ` : ''}
                <div class="quick-view-price">
                    ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                    <span class="current-price">₹${product.price}</span>
                </div>
                <div class="stock-status ${product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-of-stock'}">
                    <i class="fas fa-${product.stock > 10 ? 'check-circle' : product.stock > 0 ? 'exclamation-circle' : 'times-circle'}"></i>
                    ${stockStatus}
                </div>
                <div class="quick-view-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id}); document.getElementById('quickViewModal').classList.remove('active');">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn btn-wishlist ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id}, event); showQuickView(${product.id});">
                        <i class="fas fa-heart"></i> ${isInWishlist ? 'Remove from' : 'Add to'} Wishlist
                    </button>
                </div>
            </div>
        `;
        
        quickViewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Add to Recently Viewed
function addToRecentlyViewed(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Remove if already exists
    recentlyViewed = recentlyViewed.filter(item => item.id !== productId);
    
    // Add to beginning
    recentlyViewed.unshift(product);
    
    // Keep only last 6 items
    recentlyViewed = recentlyViewed.slice(0, 6);
    
    // Save to localStorage
    localStorage.setItem('candlyyRecentlyViewed', JSON.stringify(recentlyViewed));
    
    // Render recently viewed
    renderRecentlyViewed();
}

// Render Recently Viewed
function renderRecentlyViewed() {
    const recentlyViewedSection = document.getElementById('recentlyViewedSection');
    const recentlyViewedGrid = document.getElementById('recentlyViewedGrid');
    
    if (recentlyViewedSection && recentlyViewedGrid && recentlyViewed.length > 0) {
        recentlyViewedSection.style.display = 'block';
        
        recentlyViewedGrid.innerHTML = recentlyViewed.map(product => {
            const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
            return `
            <div class="product-card">
                ${product.originalPrice ? `<div class="offer-badge">${discount}% OFF</div>` : ''}
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy" onclick="showQuickView(${product.id})">
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price-container">
                        ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                        <div class="product-price">₹${product.price}</div>
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        }).join('');
    } else if (recentlyViewedSection) {
        recentlyViewedSection.style.display = 'none';
    }
}

// Initialize Search Functionality
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (searchInput && searchResults) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            if (query.length === 0) {
                searchResults.style.display = 'none';
                return;
            }
            
            // Filter products by search query
            const filteredProducts = products.filter(product =>
                product.name.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query) ||
                product.flavor.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
            );
            
            if (filteredProducts.length > 0) {
                searchResults.innerHTML = filteredProducts.slice(0, 5).map(product => `
                    <div class="search-result-item" onclick="showQuickView(${product.id}); searchInput.value=''; searchResults.style.display='none';">
                        <img src="${product.image}" alt="${product.name}">
                        <div class="search-result-info">
                            <h4>${product.name}</h4>
                            <p>₹${product.price}</p>
                        </div>
                    </div>
                `).join('');
                searchResults.style.display = 'block';
            } else {
                searchResults.innerHTML = '<div class="no-search-results">No products found</div>';
                searchResults.style.display = 'block';
            }
        });
        
        // Hide search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }
}

// Initialize Newsletter Popup
function initNewsletter() {
    const newsletterPopup = document.getElementById('newsletterPopup');
    const closeNewsletter = document.getElementById('closeNewsletter');
    const newsletterForm = document.getElementById('newsletterFormPopup');
    
    // Show newsletter popup after 3 seconds if not shown before
    if (newsletterPopup && !localStorage.getItem('newsletterShown')) {
        setTimeout(() => {
            newsletterPopup.classList.add('active');
            document.body.style.overflow = 'hidden';
        }, 3000);
    }
    
    if (closeNewsletter && newsletterPopup) {
        closeNewsletter.addEventListener('click', () => {
            newsletterPopup.classList.remove('active');
            document.body.style.overflow = '';
            localStorage.setItem('newsletterShown', 'true');
        });
    }
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            alert(`Thank you for subscribing! A 10% discount code has been sent to ${email}`);
            newsletterPopup.classList.remove('active');
            document.body.style.overflow = '';
            localStorage.setItem('newsletterShown', 'true');
            newsletterForm.reset();
        });
    }
}

// Gift Wrapping Functionality
function initGiftWrapping() {
    const giftWrapping = document.getElementById('giftWrapping');
    const giftMessageSection = document.getElementById('giftMessageSection');
    const giftWrapTotal = document.getElementById('giftWrapTotal');
    
    if (giftWrapping) {
        giftWrapping.addEventListener('change', () => {
            if (giftWrapping.checked) {
                if (giftMessageSection) giftMessageSection.style.display = 'block';
                if (giftWrapTotal) giftWrapTotal.style.display = 'block';
            } else {
                if (giftMessageSection) giftMessageSection.style.display = 'none';
                if (giftWrapTotal) giftWrapTotal.style.display = 'none';
            }
            updateCartUI();
        });
    }
}


// Image Zoom Functionality
let currentZoomImageIndex = 0;
let zoomImages = [];

function initImageZoom() {
    const zoomModal = document.getElementById('imageZoomModal');
    const zoomImage = document.getElementById('zoomImage');
    const zoomClose = document.getElementById('zoomClose');
    const zoomPrev = document.getElementById('zoomPrev');
    const zoomNext = document.getElementById('zoomNext');
    const zoomOverlay = document.querySelector('.zoom-modal-overlay');
    
    // Add zoom functionality to product images
    document.addEventListener('click', (e) => {
        const productImage = e.target.closest('.product-image');
        if (productImage && !e.target.closest('.product-overlay')) {
            const img = productImage.querySelector('img');
            if (img && img.src) {
                openImageZoom(img.src);
            }
        }
    });
    
    if (zoomClose) {
        zoomClose.addEventListener('click', closeImageZoom);
    }
    
    if (zoomOverlay) {
        zoomOverlay.addEventListener('click', closeImageZoom);
    }
    
    if (zoomPrev) {
        zoomPrev.addEventListener('click', () => {
            currentZoomImageIndex = (currentZoomImageIndex - 1 + zoomImages.length) % zoomImages.length;
            updateZoomImage();
        });
    }
    
    if (zoomNext) {
        zoomNext.addEventListener('click', () => {
            currentZoomImageIndex = (currentZoomImageIndex + 1) % zoomImages.length;
            updateZoomImage();
        });
    }
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && zoomModal && zoomModal.classList.contains('active')) {
            closeImageZoom();
        }
    });
}

function openImageZoom(imageSrc) {
    const zoomModal = document.getElementById('imageZoomModal');
    const zoomImage = document.getElementById('zoomImage');
    
    if (!zoomModal || !zoomImage) return;
    
    // Get all product images for gallery
    zoomImages = Array.from(document.querySelectorAll('.product-image img')).map(img => img.src);
    currentZoomImageIndex = zoomImages.indexOf(imageSrc);
    if (currentZoomImageIndex === -1) currentZoomImageIndex = 0;
    
    updateZoomImage();
    zoomModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function updateZoomImage() {
    const zoomImage = document.getElementById('zoomImage');
    if (zoomImage && zoomImages[currentZoomImageIndex]) {
        zoomImage.src = zoomImages[currentZoomImageIndex];
    }
}

function closeImageZoom() {
    const zoomModal = document.getElementById('imageZoomModal');
    if (zoomModal) {
        zoomModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}



// Order Tracking Functionality
function initOrderTracking() {
    const trackOrderBtn = document.getElementById('trackOrderBtn');
    const trackingInput = document.getElementById('trackingNumber');
    const trackingResult = document.getElementById('trackingResult');
    const orderIdDisplay = document.getElementById('orderIdDisplay');
    const trackingTimeline = document.getElementById('trackingTimeline');
    
    if (!trackOrderBtn || !trackingInput) return;
    
    // Handle track button click
    trackOrderBtn.addEventListener('click', () => {
        const orderId = trackingInput.value.trim();
        if (!orderId) {
            alert('Please enter an order ID or tracking number');
            return;
        }
        
        trackOrder(orderId);
    });
    
    // Handle Enter key press
    trackingInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            trackOrderBtn.click();
        }
    });
}

function trackOrder(orderId) {
    const trackingResult = document.getElementById('trackingResult');
    const orderIdDisplay = document.getElementById('orderIdDisplay');
    const trackingTimeline = document.getElementById('trackingTimeline');
    
    if (!trackingResult || !orderIdDisplay || !trackingTimeline) return;
    
    // Show tracking result
    trackingResult.style.display = 'block';
    orderIdDisplay.textContent = `Order ID: ${orderId}`;
    
    // Sample tracking data - In real implementation, this would come from your backend
    // You can modify these statuses based on actual order status
    const trackingSteps = [
        {
            title: 'Order Confirmed',
            description: 'Your order has been confirmed and payment received',
            date: '2024-01-15 10:30 AM',
            status: 'completed'
        },
        {
            title: 'Order Processing',
            description: 'Your candles are being prepared and packaged',
            date: '2024-01-15 2:15 PM',
            status: 'completed'
        },
        {
            title: 'Shipped',
            description: 'Your order has been shipped and is on the way',
            date: '2024-01-16 9:00 AM',
            status: 'current'
        },
        {
            title: 'Out for Delivery',
            description: 'Your order is out for delivery',
            date: 'Expected: 2024-01-18',
            status: 'pending'
        },
        {
            title: 'Delivered',
            description: 'Your order has been delivered',
            date: 'Not yet delivered',
            status: 'pending'
        }
    ];
    
    // Generate timeline HTML
    trackingTimeline.innerHTML = trackingSteps.map((step, index) => {
        const statusClass = step.status === 'completed' ? 'completed' : 
                          step.status === 'current' ? 'current' : '';
        return `
            <div class="tracking-step ${statusClass}">
                <div class="tracking-step-title">${step.title}</div>
                <div class="tracking-step-description">${step.description}</div>
                <div class="tracking-step-date">${step.date}</div>
            </div>
        `;
    }).join('');
    
    // Scroll to tracking result
    trackingResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe sections and cards
    document.querySelectorAll('.section-title, .product-card, .flavor-item, .testimonial-card, .shipping-card, .bundle-card').forEach(el => {
        observer.observe(el);
    });
}

// Social Proof
function initSocialProof() {
    // Simulate recent purchases
    const recentPurchases = [
        { name: 'Lavender Dreams', location: 'Mumbai', time: '2 minutes ago' },
        { name: 'Vanilla Bliss', location: 'Delhi', time: '5 minutes ago' },
        { name: 'Rose Garden', location: 'Bangalore', time: '8 minutes ago' },
        { name: 'Cinnamon Spice', location: 'Pune', time: '12 minutes ago' }
    ];
    
    // Create social proof notification
    const createNotification = () => {
        const purchase = recentPurchases[Math.floor(Math.random() * recentPurchases.length)];
        const notification = document.createElement('div');
        notification.className = 'social-proof-notification';
        notification.innerHTML = `
            <i class="fas fa-shopping-bag"></i>
            <div class="notification-content">
                <strong>${purchase.name}</strong> purchased by someone in <strong>${purchase.location}</strong>
                <span class="notification-time">${purchase.time}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    };
    
    // Show notification every 15-20 seconds
    setInterval(createNotification, 18000);
    
    // Show viewing count
    const updateViewingCount = () => {
        const viewingCount = Math.floor(Math.random() * 5) + 3;
        const viewingElements = document.querySelectorAll('.viewing-count');
        viewingElements.forEach(el => {
            el.textContent = `${viewingCount} people are viewing this`;
        });
    };
    
    updateViewingCount();
    setInterval(updateViewingCount, 30000);
}

