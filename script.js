// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedShops();
    loadCommunityHighlights();
    loadShopsList();
    loadShopProducts();
    loadShopReviews();
    loadSimilarShops();
    loadRecentOrders();
    loadFavoriteShops();
    loadStockManagement();
    loadShopkeeperOrders();
    loadCommunityPosts();
    loadFAQ();
    loadOrdersList();
});

// Mock data
const shops = [
    {
        id: 1,
        name: "Krishna Grocery Store",
        category: "Grocery",
        rating: 4.5,
        reviews: 124,
        distance: 1.2,
        image: ".vscode/assets/fruits.jpg",
        address: "123 Main Street, Sector 15, Delhi - 110001",
        phone: "+91 98765 43210",
        owner: "Ramesh Kumar",
        description: "Your neighborhood grocery store with fresh vegetables, fruits, spices, and all daily essentials."
    },
    {
        id: 2,
        name: "Saree Emporium",
        category: "Fashion",
        rating: 4.7,
        reviews: 89,
        distance: 0.8,
        image: ".vscode/assets/shopping.jpeg",
        address: "45 Fashion Street, Sector 22, Delhi - 110022",
        phone: "+91 98765 54321",
        owner: "Anita Verma",
        description: "Traditional and modern sarees for all occasions with exclusive designs."
    },
    {
        id: 3,
        name: "Spice Hub",
        category: "Spices",
        rating: 4.6,
        reviews: 67,
        distance: 2.1,
        image: ".vscode/assets/spice.jpg",
        address: "78 Market Road, Sector 8, Delhi - 110008",
        phone: "+91 98765 65432",
        owner: "Raj Patel",
        description: "Authentic Indian spices from different regions, freshly ground and packed."
    },
    {
        id: 4,
        name: "Sweet Delights",
        category: "Food",
        rating: 4.8,
        reviews: 156,
        distance: 1.5,
        image: ".vscode/assets/sweetshop.jpeg",
        address: "90 Food Plaza, Sector 18, Delhi - 110018",
        phone: "+91 98765 76543",
        owner: "Priya Sharma",
        description: "Homemade sweets and snacks made with love and traditional recipes."
    },
    {
        id: 5,
        name: "Tech Zone",
        category: "Electronics",
        rating: 4.3,
        reviews: 98,
        distance: 3.2,
        image: ".vscode/assets/electronic.jpeg",
        address: "12 Electronics Market, Sector 25, Delhi - 110025",
        phone: "+91 98765 87654",
        owner: "Vikram Singh",
        description: "Latest electronics and gadgets at competitive prices with warranty."
    },
    {
        id: 6,
        name: "Home Decor",
        category: "Home",
        rating: 4.4,
        reviews: 72,
        distance: 2.5,
        image: ".vscode/assets/home.jpeg",
        address: "34 Lifestyle Avenue, Sector 30, Delhi - 110030",
        phone: "+91 98765 98765",
        owner: "Neha Gupta",
        description: "Beautiful home decor items to make your living space special."
    }
];

const products = [
    {
        id: 1,
        name: "Fresh Tomatoes",
        category: "Vegetables",
        price: 40,
        stock: 50,
        lowStockAlert: 10,
        image: ".vscode/assets/tomato.jpeg"
    },
    {
        id: 2,
        name: "Organic Apples",
        category: "Fruits",
        price: 120,
        stock: 30,
        lowStockAlert: 5,
        image: ".vscode/assets/apple.jpeg"
    },
    {
        id: 3,
        name: "Turmeric Powder",
        category: "Spices",
        price: 85,
        stock: 8,
        lowStockAlert: 10,
        image: ".vscode/assets/termaric.jpeg"
    },
    {
        id: 4,
        name: "Fresh Milk",
        category: "Dairy",
        price: 55,
        stock: 25,
        lowStockAlert: 5,
        image: ".vscode/assets/milk.jpeg"
    },
    {
        id: 5,
        name: "Basmati Rice",
        category: "Grocery",
        price: 150,
        stock: 40,
        lowStockAlert: 10,
        image: ".vscode/assets/basmati.jpeg"
    },
    {
        id: 6,
        name: "Green Chilies",
        category: "Vegetables",
        price: 20,
        stock: 15,
        lowStockAlert: 5,
        image: ".vscode/assets/chilli.jpeg"
    }
];

const orders = [
    {
        id: "ORD001",
        shop: "Krishna Grocery Store",
        date: "2025-10-15",
        amount: 450,
        status: "delivered",
        items: ["Fresh Tomatoes", "Organic Apples", "Basmati Rice"]
    },
    {
        id: "ORD002",
        shop: "Saree Emporium",
        date: "2025-10-18",
        amount: 2500,
        status: "processing",
        items: ["Silk Saree", "Cotton Saree"]
    },
    {
        id: "ORD003",
        shop: "Spice Hub",
        date: "2025-10-20",
        amount: 320,
        status: "pending",
        items: ["Turmeric Powder", "Cumin Seeds", "Coriander Powder"]
    },
    {
        id: "ORD004",
        shop: "Sweet Delights",
        date: "2025-10-22",
        amount: 180,
        status: "delivered",
        items: ["Gulab Jamun", "Rasgulla", "Kaju Katli"]
    },
    {
        id: "ORD005",
        shop: "Tech Zone",
        date: "2024-10-24",
        amount: 12000,
        status: "cancelled",
        items: ["Smartphone", "Phone Case"]
    }
];

const communityPosts = [
    {
        id: 1,
        user: "Priya Sharma",
        userImage: "https://picsum.photos/seed/user1/50/50.jpg",
        time: "2 hours ago",
        content: "Just discovered this amazing local grocery store! Fresh vegetables at great prices. Supporting local businesses has never been easier! #ShopLocal #SupportSmallBusiness",
        image: ".vscode/assets/PHOTO-2026-02-12-18-06-48.jpg",
        likes: 24,
        comments: 8
    },
    {
        id: 2,
        user: "Raj Patel",
        userImage: "https://picsum.photos/seed/user2/50/50.jpg",
        time: "5 hours ago",
        content: "Thank you to all our wonderful customers who've been supporting our spice shop for the past 15 years! We couldn't have done it without you. 🙏",
        image: null,
        likes: 45,
        comments: 12
    },
    {
        id: 3,
        user: "Anita Verma",
        userImage: "https://picsum.photos/seed/user3/50/50.jpg",
        time: "1 day ago",
        content: "New collection of festive sarees just arrived! Come check out our exclusive designs for the upcoming festival season. #FestiveVibes #SareeLove",
        image: ".vscode/assets/PHOTO-2026-02-12-12-07-08.jpg",
        likes: 67,
        comments: 23
    }
];

const reviews = [
    {
        id: 1,
        user: "Amit Kumar",
        userImage: "https://picsum.photos/seed/reviewer1/50/50.jpg",
        rating: 5,
        date: "2023-10-20",
        comment: "Excellent quality products and very reasonable prices. The owner is very friendly and helpful. Highly recommended!"
    },
    {
        id: 2,
        user: "Sneha Reddy",
        userImage: "https://picsum.photos/seed/reviewer2/50/50.jpg",
        rating: 4,
        date: "2023-10-18",
        comment: "Good variety of fresh vegetables. Sometimes they run out of stock on popular items, but overall a great local store."
    },
    {
        id: 3,
        user: "Rohit Sharma",
        userImage: "https://picsum.photos/seed/reviewer3/50/50.jpg",
        rating: 5,
        date: "2023-10-15",
        comment: "I've been shopping here for years. The quality is always consistent and the prices are better than big supermarkets."
    }
];

const faqs = [
    {
        question: "How do I place an order?",
        answer: "To place an order, simply browse through shops, select products, add them to your cart, and proceed to checkout. You can choose to pay online or cash on delivery."
    },
    {
        question: "How can I become a verified shopkeeper?",
        answer: "To become a verified shopkeeper, sign up as a shopkeeper, complete your profile with all required documents, and submit for verification. Our team will review and approve your request within 2-3 business days."
    },
    {
        question: "What payment methods are accepted?",
        answer: "We accept various payment methods including credit/debit cards, UPI, net banking, and cash on delivery for select shops."
    },
    {
        question: "How do I manage my inventory?",
        answer: "As a shopkeeper, you can manage your inventory through your dashboard. Add new products, update stock levels, set low stock alerts, and track incoming/outgoing stock in real-time."
    },
    {
        question: "Can I get my order delivered through VyaparSetu?",
        answer: "VyapaarSetu is a platform that connects customers with local shops. We do not offer delivery services. Customers are required to visit the shop directly to complete their purchase."        
    }
];

// Page navigation
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });
    
    // Show the selected page
    const pageElement = document.getElementById(pageName + 'Page');
    if (pageElement) {
        pageElement.classList.remove('hidden');
        pageElement.classList.add('fade-in');
    }
    
    // Close user menu if open
    document.getElementById('userMenu').classList.add('hidden');
    
    // Special handling for shop profile page
    if (pageName === 'shopProfile') {
        // In a real app, this would be based on the selected shop
        // For now, we're just showing the first shop
    }
}

// Toggle user menu
function toggleUserMenu() {
    const userMenu = document.getElementById('userMenu');
    userMenu.classList.toggle('hidden');
}

// Toggle between list and map view
function toggleView(view) {
    const listView = document.getElementById('listView');
    const mapView = document.getElementById('mapView');
    const listViewBtn = document.getElementById('listViewBtn');
    const mapViewBtn = document.getElementById('mapViewBtn');
    
    if (view === 'list') {
        listView.classList.remove('hidden');
        mapView.classList.add('hidden');
        listViewBtn.classList.add('bg-accent-orange', 'text-white');
        listViewBtn.classList.remove('bg-gray-200', 'text-gray-700');
        mapViewBtn.classList.remove('bg-accent-orange', 'text-white');
        mapViewBtn.classList.add('bg-gray-200', 'text-gray-700');
    } else {
        listView.classList.add('hidden');
        mapView.classList.remove('hidden');
        mapViewBtn.classList.add('bg-accent-orange', 'text-white');
        mapViewBtn.classList.remove('bg-gray-200', 'text-gray-700');
        listViewBtn.classList.remove('bg-accent-orange', 'text-white');
        listViewBtn.classList.add('bg-gray-200', 'text-gray-700');
        
        // Initialize map if not already done
        if (!window.mapInitialized) {
            initializeMap();
            window.mapInitialized = true;
        }
    }
}

// Switch tabs in shop profile
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('tab-active');
        btn.classList.add('text-gray-600');
    });
    
    // Show the selected tab
    document.getElementById(tabName + 'Tab').classList.remove('hidden');
    
    // Add active class to the selected tab button
    event.target.classList.add('tab-active');
    event.target.classList.remove('text-gray-600');
}

// Filter by category
function filterByCategory(category) {
    // In a real app, this would filter the shops
    showToast(`Showing ${category} shops`);
    showPage('explore');
}

// Filter orders
function filterOrders(status) {
    // In a real app, this would filter the orders
    showToast(`Showing ${status} orders`);
    
    // Update button styles
    document.querySelectorAll('button').forEach(btn => {
        if (btn.textContent.toLowerCase().includes(status) || 
            (status === 'all' && btn.textContent === 'All Orders')) {
            btn.classList.add('bg-accent-orange', 'text-white');
            btn.classList.remove('bg-gray-200', 'text-gray-700');
        } else if (btn.textContent.includes('Orders') || 
                  btn.textContent === 'Pending' || 
                  btn.textContent === 'Processing' || 
                  btn.textContent === 'Delivered' || 
                  btn.textContent === 'Cancelled') {
            btn.classList.remove('bg-accent-orange', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
        }
    });
}

// Show/hide add product modal
function showAddProductModal() {
    document.getElementById('addProductModal').classList.remove('hidden');
}

function closeAddProductModal() {
    document.getElementById('addProductModal').classList.add('hidden');
}

// Add product
function addProduct(event) {
    event.preventDefault();
    // In a real app, this would add the product to the database
    showToast('Product added successfully!');
    closeAddProductModal();
    loadStockManagement(); // Reload the stock management list
}

// Update profile
function updateProfile(event) {
    event.preventDefault();
    // In a real app, this would update the profile in the database
    showToast('Profile updated successfully!');
}

// Change password
function changePassword(event) {
    event.preventDefault();
    // In a real app, this would change the password in the database
    showToast('Password changed successfully!');
}

// Submit support form
function submitSupportForm(event) {
    event.preventDefault();
    // In a real app, this would send the support request
    showToast('Support request submitted! We will get back to you soon.');
    event.target.reset();
}

// Logout
function logout() {
    // In a real app, this would clear the session and redirect to login
    showToast('Logged out successfully!');
    // For demo purposes, we'll just show a message
}

// Show toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.remove('translate-y-full');
    
    setTimeout(() => {
        toast.classList.add('translate-y-full');
    }, 3000);
}

// Initialize map
function initializeMap() {
    // Initialize the map
    const map = L.map('map').setView([28.6139, 77.2090], 13); // Delhi coordinates
    
    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Add markers for shops
    shops.forEach(shop => {
        // Generate random coordinates around Delhi for demo
        const lat = 28.6139 + (Math.random() - 0.5) * 0.1;
        const lng = 77.2090 + (Math.random() - 0.5) * 0.1;
        
        const marker = L.marker([lat, lng]).addTo(map);
        
        // Create popup content
        const popupContent = `
            <div class="p-2">
                <img src="${shop.image}" alt="${shop.name}" class="w-full h-32 object-cover rounded mb-2">
                <h3 class="font-semibold">${shop.name}</h3>
                <p class="text-sm text-gray-600">${shop.category}</p>
                <p class="text-sm text-gray-600">
                    <i class="fas fa-star text-yellow-500"></i> ${shop.rating} (${shop.reviews} reviews)
                </p>
                <button onclick="showShopProfile(${shop.id})" class="mt-2 px-3 py-1 bg-accent-orange text-white rounded text-sm">View Shop</button>
            </div>
        `;
        
        marker.bindPopup(popupContent);
    });
}

// Show shop profile
function showShopProfile(shopId) {
    // In a real app, this would navigate to the specific shop's profile
    showPage('shopProfile');
}

// Load featured shops
function loadFeaturedShops() {
    const container = document.getElementById('featuredShops');
    const featuredShops = shops.slice(0, 3);
    
    container.innerHTML = featuredShops.map(shop => `
        <div class="bg-white rounded-xl overflow-hidden card-shadow hover-lift cursor-pointer" onclick="showShopProfile(${shop.id})">
            <img src="${shop.image}" alt="${shop.name}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h3 class="font-semibold text-primary mb-2">${shop.name}</h3>
                <p class="text-sm text-gray-600 mb-2">${shop.category}</p>
                <div class="flex items-center justify-between">
                    <span class="flex items-center text-sm">
                        <i class="fas fa-star text-yellow-500 mr-1"></i>
                        ${shop.rating} (${shop.reviews})
                    </span>
                    <span class="text-sm text-gray-600">
                        <i class="fas fa-map-marker-alt mr-1"></i>
                        ${shop.distance} km
                    </span>
                </div>
            </div>
        </div>
    `).join('');
}

// Load community highlights
function loadCommunityHighlights() {
    const container = document.getElementById('communityHighlights');
    const highlights = communityPosts.slice(0, 3);
    
    container.innerHTML = highlights.map(post => `
        <div class="bg-white rounded-xl overflow-hidden card-shadow">
            <div class="p-4">
                <div class="flex items-center mb-3">
                    <img src="${post.userImage}" alt="${post.user}" class="w-10 h-10 rounded-full mr-3">
                    <div>
                        <p class="font-medium text-sm">${post.user}</p>
                        <p class="text-xs text-gray-600">${post.time}</p>
                    </div>
                </div>
                <p class="text-sm text-gray-700 mb-3 line-clamp-2">${post.content}</p>
                ${post.image ? `<img src="${post.image}" alt="Post" class="w-full h-40 object-cover rounded mb-3">` : ''}
                <div class="flex items-center justify-between text-sm text-gray-600">
                    <button class="hover:text-accent-orange transition">
                        <i class="far fa-heart mr-1"></i> ${post.likes}
                    </button>
                    <button class="hover:text-accent-orange transition">
                        <i class="far fa-comment mr-1"></i> ${post.comments}
                    </button>
                    <button class="hover:text-accent-orange transition">
                        <i class="far fa-share mr-1"></i> Share
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load shops list
function loadShopsList() {
    const container = document.getElementById('shopsList');
    
    container.innerHTML = shops.map(shop => `
        <div class="bg-white rounded-xl p-4 card-shadow hover-lift cursor-pointer" onclick="showShopProfile(${shop.id})">
            <div class="flex items-start space-x-4">
                <img src="${shop.image}" alt="${shop.name}" class="w-24 h-24 rounded-lg object-cover">
                <div class="flex-1">
                    <h3 class="font-semibold text-primary mb-1">${shop.name}</h3>
                    <p class="text-sm text-gray-600 mb-2">${shop.category}</p>
                    <div class="flex items-center text-sm text-gray-600 mb-2">
                        <i class="fas fa-star text-yellow-500 mr-1"></i>
                        ${shop.rating} (${shop.reviews} reviews)
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-gray-600">
                            <i class="fas fa-map-marker-alt mr-1"></i>
                            ${shop.distance} km away
                        </span>
                        <button class="px-3 py-1 bg-accent-orange text-white rounded-lg text-sm hover:bg-orange-600 transition">View Shop</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Load shop products
function loadShopProducts() {
    const container = document.getElementById('shopProducts');
    
    container.innerHTML = products.map(product => `
        <div class="bg-gray-50 rounded-lg p-4">
            <img src="${product.image}" alt="${product.name}" class="w-full h-32 object-cover rounded-lg mb-3">
            <h4 class="font-medium text-primary mb-1">${product.name}</h4>
            <p class="text-sm text-gray-600 mb-2">${product.category}</p>
            <div class="flex items-center justify-between mb-3">
                <span class="text-lg font-semibold text-primary">₹${product.price}</span>
                <span class="text-sm ${product.stock <= product.lowStockAlert ? 'text-red-500' : 'text-green-500'}">
                    ${product.stock <= product.lowStockAlert ? 'Low Stock' : `In Stock (${product.stock})`}
                </span>
            </div>
            <button class="w-full px-3 py-2 bg-accent-orange text-white rounded-lg hover:bg-orange-600 transition">Add to Cart</button>
        </div>
    `).join('');
}

// Load shop reviews
function loadShopReviews() {
    const container = document.getElementById('shopReviews');
    
    container.innerHTML = reviews.map(review => `
        <div class="border-b border-gray-200 pb-4 last:border-0">
            <div class="flex items-start space-x-3">
                <img src="${review.userImage}" alt="${review.user}" class="w-12 h-12 rounded-full">
                <div class="flex-1">
                    <div class="flex items-center justify-between mb-1">
                        <h4 class="font-medium">${review.user}</h4>
                        <span class="text-sm text-gray-600">${review.date}</span>
                    </div>
                    <div class="flex items-center mb-2">
                        ${Array(5).fill(0).map((_, i) => 
                            `<i class="${i < review.rating ? 'fas' : 'far'} fa-star text-yellow-500"></i>`
                        ).join('')}
                    </div>
                    <p class="text-gray-700">${review.comment}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// Load similar shops
function loadSimilarShops() {
    const container = document.getElementById('similarShops');
    const similarShops = shops.slice(1, 4);
    
    container.innerHTML = similarShops.map(shop => `
        <div class="flex items-center space-x-3 pb-3 border-b border-gray-200 last:border-0">
            <img src="${shop.image}" alt="${shop.name}" class="w-16 h-16 rounded-lg object-cover">
            <div class="flex-1">
                <h4 class="font-medium text-primary text-sm">${shop.name}</h4>
                <p class="text-xs text-gray-600">${shop.category}</p>
                <div class="flex items-center text-xs text-gray-600">
                    <i class="fas fa-star text-yellow-500 mr-1"></i>
                    ${shop.rating} (${shop.reviews})
                </div>
            </div>
            <button class="px-3 py-1 bg-accent-orange text-white rounded-lg text-sm hover:bg-orange-600 transition">View</button>
        </div>
    `).join('');
}

// Load recent orders
function loadRecentOrders() {
    const container = document.getElementById('recentOrders');
    const recentOrders = orders.slice(0, 3);
    
    container.innerHTML = recentOrders.map(order => `
        <tr class="border-b border-gray-100">
            <td class="py-3">${order.id}</td>
            <td class="py-3">${order.shop}</td>
            <td class="py-3">${order.date}</td>
            <td class="py-3">₹${order.amount}</td>
            <td class="py-3">
                <span class="px-2 py-1 text-xs rounded-full ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-600' :
                    order.status === 'processing' ? 'bg-blue-100 text-blue-600' :
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-red-100 text-red-600'
                }">
                    ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
            </td>
            <td class="py-3">
                <button class="text-accent-orange hover:underline">View</button>
            </td>
        </tr>
    `).join('');
}

// Load favorite shops
function loadFavoriteShops() {
    const container = document.getElementById('favoriteShops');
    const favoriteShops = shops.slice(0, 3);
    
    container.innerHTML = favoriteShops.map(shop => `
        <div class="bg-gray-50 rounded-lg p-4">
            <div class="flex items-start space-x-3">
                <img src="${shop.image}" alt="${shop.name}" class="w-16 h-16 rounded-lg object-cover">
                <div class="flex-1">
                    <h4 class="font-medium text-primary">${shop.name}</h4>
                    <p class="text-sm text-gray-600">${shop.category}</p>
                    <div class="flex items-center text-sm text-gray-600">
                        <i class="fas fa-star text-yellow-500 mr-1"></i>
                        ${shop.rating} (${shop.reviews})
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Load stock management
function loadStockManagement() {
    const container = document.getElementById('stockManagement');
    
    container.innerHTML = products.map(product => `
        <div class="border border-gray-200 rounded-lg p-3">
            <div class="flex items-center justify-between mb-2">
                <h4 class="font-medium text-primary">${product.name}</h4>
                <span class="text-sm ${product.stock <= product.lowStockAlert ? 'text-red-500' : 'text-green-500'}">
                    ${product.stock <= product.lowStockAlert ? 'Low Stock' : 'In Stock'}
                </span>
            </div>
            <div class="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Price: ₹${product.price}</span>
                <span>Stock: ${product.stock}</span>
            </div>
            <div class="flex space-x-2">
                <button class="flex-1 px-2 py-1 bg-green-100 text-green-600 rounded text-sm hover:bg-green-200 transition">
                    <i class="fas fa-plus mr-1"></i>Add Stock
                </button>
                <button class="flex-1 px-2 py-1 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200 transition">
                    <i class="fas fa-edit mr-1"></i>Edit
                </button>
            </div>
        </div>
    `).join('');
}

// Load shopkeeper orders
function loadShopkeeperOrders() {
    const container = document.getElementById('shopkeeperOrders');
    const shopkeeperOrders = orders.slice(0, 3);
    
    container.innerHTML = shopkeeperOrders.map(order => `
        <div class="border border-gray-200 rounded-lg p-3">
            <div class="flex items-center justify-between mb-2">
                <h4 class="font-medium text-primary">${order.id}</h4>
                <span class="px-2 py-1 text-xs rounded-full ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-600' :
                    order.status === 'processing' ? 'bg-blue-100 text-blue-600' :
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-red-100 text-red-600'
                }">
                    ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
            </div>
            <p class="text-sm text-gray-600 mb-2">Items: ${order.items.join(', ')}</p>
            <div class="flex items-center justify-between">
                <span class="font-medium">₹${order.amount}</span>
                ${order.status === 'pending' ? `
                    <div class="flex space-x-2">
                        <button class="px-2 py-1 bg-green-100 text-green-600 rounded text-sm hover:bg-green-200 transition">
                            Accept
                        </button>
                        <button class="px-2 py-1 bg-red-100 text-red-600 rounded text-sm hover:bg-red-200 transition">
                            Reject
                        </button>
                    </div>
                ` : order.status === 'processing' ? `
                    <button class="px-2 py-1 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200 transition">
                        Update Status
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// Load community posts
function loadCommunityPosts() {
    const container = document.getElementById('communityPosts');
    
    container.innerHTML = communityPosts.map(post => `
        <div class="bg-white rounded-xl overflow-hidden card-shadow">
            <div class="p-4">
                <div class="flex items-center mb-3">
                    <img src="${post.userImage}" alt="${post.user}" class="w-12 h-12 rounded-full mr-3">
                    <div>
                        <p class="font-medium">${post.user}</p>
                        <p class="text-sm text-gray-600">${post.time}</p>
                    </div>
                </div>
                <p class="text-gray-700 mb-3">${post.content}</p>
                ${post.image ? `<img src="${post.image}" alt="Post" class="w-full rounded-lg mb-3">` : ''}
                <div class="flex items-center justify-between pt-3 border-t border-gray-100">
                    <button class="flex items-center space-x-2 text-gray-600 hover:text-accent-orange transition">
                        <i class="far fa-heart"></i>
                        <span class="text-sm">${post.likes}</span>
                    </button>
                    <button class="flex items-center space-x-2 text-gray-600 hover:text-accent-orange transition">
                        <i class="far fa-comment"></i>
                        <span class="text-sm">${post.comments}</span>
                    </button>
                    <button class="flex items-center space-x-2 text-gray-600 hover:text-accent-orange transition">
                        <i class="far fa-share"></i>
                        <span class="text-sm">Share</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load FAQ
function loadFAQ() {
    const container = document.getElementById('faqSection');
    
    container.innerHTML = faqs.map((faq, index) => `
        <div class="border border-gray-200 rounded-lg overflow-hidden">
            <button onclick="toggleFAQ(${index})" class="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition">
                <span class="font-medium">${faq.question}</span>
                <i id="faq-icon-${index}" class="fas fa-chevron-down text-gray-500 transition-transform"></i>
            </button>
            <div id="faq-answer-${index}" class="hidden px-4 pb-3 text-gray-700">
                ${faq.answer}
            </div>
        </div>
    `).join('');
}

// Toggle FAQ
function toggleFAQ(index) {
    const answer = document.getElementById(`faq-answer-${index}`);
    const icon = document.getElementById(`faq-icon-${index}`);
    
    answer.classList.toggle('hidden');
    icon.classList.toggle('fa-chevron-down');
    icon.classList.toggle('fa-chevron-up');
}

// Load orders list
function loadOrdersList() {
    const container = document.getElementById('ordersList');
    
    container.innerHTML = orders.map(order => `
        <div class="border border-gray-200 rounded-lg p-4">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                <div>
                    <h4 class="font-medium text-primary">Order ${order.id}</h4>
                    <p class="text-sm text-gray-600">${order.shop} • ${order.date}</p>
                </div>
                <span class="px-3 py-1 text-sm rounded-full ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-600' :
                    order.status === 'processing' ? 'bg-blue-100 text-blue-600' :
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-red-100 text-red-600'
                }">
                    ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
            </div>
            <div class="mb-3">
                <p class="text-sm text-gray-600 mb-1">Items:</p>
                <p class="text-sm">${order.items.join(', ')}</p>
            </div>
            <div class="flex items-center justify-between">
                <span class="font-semibold text-primary">Total: ₹${order.amount}</span>
                <button class="px-4 py-2 bg-accent-orange text-white rounded-lg hover:bg-orange-600 transition">View Details</button>
            </div>
        </div>
    `).join('');
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    const userMenu = document.getElementById('userMenu');
    const userMenuButton = event.target.closest('button[onclick="toggleUserMenu()"]');
    
    if (!userMenuButton && !userMenu.contains(event.target)) {
        userMenu.classList.add('hidden');
    }
});


// Cart System
let cart = JSON.parse(localStorage.getItem('vyaparCart')) || [];
let deliveryOption = 'home';
let appliedPromoCode = null;
let deliveryAddresses = [
'123, ABC Apartments, Sector 15, Delhi - 110001',
'456, XYZ Colony, Sector 22, Delhi - 110022'
];

function getCartDetails() {
let subtotal = 0;
let totalDiscount = 0;
let cartItems = [];

cart.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    if (product) {
        const itemTotal = product.price * item.quantity;
        const originalTotal = product.originalPrice * item.quantity;
        const itemDiscount = originalTotal - itemTotal;
        
        subtotal += itemTotal;
        totalDiscount += itemDiscount;
        
        cartItems.push({
            ...product,
            quantity: item.quantity,
            itemTotal,
            originalTotal,
            itemDiscount
        });
    }
});

// Calculate delivery fee
let deliveryFee = 0;
if (deliveryOption === 'home' && cartItems.length > 0) {
    const shopIds = [...new Set(cartItems.map(item => item.shopId))];
    deliveryFee = Math.max(...shopIds.map(shopId => {
        const shop = shops.find(s => s.id === shopId);
        return shop ? shop.deliveryFee : 0;
    }));
}

// Calculate taxes (5%)
const taxes = (subtotal * 0.05);

// Apply promo code discount
let promoDiscount = 0;
if (appliedPromoCode) {
    if (appliedPromoCode.type === 'percentage') {
        promoDiscount = subtotal * (appliedPromoCode.value / 100);
    } else {
        promoDiscount = appliedPromoCode.value;
    }
}

const total = subtotal - promoDiscount + deliveryFee + taxes;

return {
    cartItems,
    subtotal,
    totalDiscount: totalDiscount + promoDiscount,
    deliveryFee,
    taxes,
    total,
    promoDiscount
};
}

function updateCartUI() {
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');

if (cartCount) {
    const count = getCartItemCount();
    cartCount.textContent = count;
    cartCount.style.display = count > 0 ? 'block' : 'none';
}

const cartDetails = getCartDetails();

if (cartItems) {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-8">
                <i class="fas fa-shopping-cart text-4xl text-gray-300 mb-4"></i>
                <p class="text-gray-500">Your cart is empty</p>
                <button onclick="closeCartSidebar()" class="mt-4 px-4 py-2 bg-accent-orange text-white rounded-lg hover:bg-orange-600 transition">
                    Continue Shopping
                </button>
            </div>
        `;
    } else {
        cartItems.innerHTML = cartDetails.cartItems.map(item => `
            <div class="flex items-center space-x-4 p-4 border-b border-gray-200">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 rounded-lg object-cover">
                <div class="flex-1">
                    <h4 class="font-medium text-primary">${item.name}</h4>
                    <p class="text-sm text-gray-600">${item.unit}</p>
                    <div class="flex items-center space-x-2 mt-1">
                        <span class="font-semibold text-primary">₹${item.price}</span>
                        ${item.discount > 0 ? `
                            <span class="text-sm text-gray-400 line-through">₹${item.originalPrice}</span>
                            <span class="text-xs bg-red-100 text-red-600 px-1 rounded">${item.discount}% OFF</span>
                        ` : ''}
                    </div>
                </div>
                <div class="flex flex-col items-end space-y-2">
                    <div class="flex items-center space-x-2">
                        <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" 
                                class="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 transition flex items-center justify-center">
                            <i class="fas fa-minus text-xs"></i>
                        </button>
                        <span class="w-12 text-center font-medium">${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" 
                                class="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 transition flex items-center justify-center">
                            <i class="fas fa-plus text-xs"></i>
                        </button>
                    </div>
                    <button onclick="removeFromCart(${item.id})" 
                            class="text-red-500 hover:text-red-700 transition text-sm">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    // Update price breakdown
    document.getElementById('subtotal').textContent = `₹${cartDetails.subtotal.toFixed(2)}`;
    document.getElementById('discount').textContent = `-₹${cartDetails.totalDiscount.toFixed(2)}`;
    document.getElementById('deliveryFee').textContent = `₹${cartDetails.deliveryFee.toFixed(2)}`;
    document.getElementById('taxes').textContent = `₹${cartDetails.taxes.toFixed(2)}`;
    document.getElementById('cartTotal').textContent = `₹${cartDetails.total.toFixed(2)}`;
}
}

function addToCart(productId, quantity = 1) {
const product = products.find(p => p.id === productId);
if (!product) return;

if (product.stock < quantity) {
    showToast(`Only ${product.stock} ${product.unit} available in stock!`, 'error');
    return;
}

const existingItem = cart.find(item => item.productId === productId);

if (existingItem) {
    if (existingItem.quantity + quantity > product.stock) {
        showToast(`Cannot add more than ${product.stock} ${product.unit}!`, 'error');
        return;
    }
    existingItem.quantity += quantity;
} else {
    cart.push({
        productId,
        quantity,
        shopId: product.shopId,
        addedAt: new Date().toISOString()
    });
}

saveCart();
updateCartUI();
showToast(`${product.name} added to cart!`, 'success');

// Update stock display
loadShopProducts();
}

function removeFromCart(productId) {
cart = cart.filter(item => item.productId !== productId);
saveCart();
updateCartUI();
showToast('Item removed from cart', 'info');
}

function updateCartQuantity(productId, quantity) {
const product = products.find(p => p.id === productId);
if (!product) return;

if (quantity > product.stock) {
    showToast(`Only ${product.stock} ${product.unit} available!`, 'error');
    updateCartUI();
    return;
}

if (quantity <= 0) {
    removeFromCart(productId);
    return;
}

const item = cart.find(item => item.productId === productId);
if (item) {
    item.quantity = quantity;
    saveCart();
    updateCartUI();
}
}

function saveCart() {
localStorage.setItem('vyaparCart', JSON.stringify(cart));
}

function getCartItemCount() {
return cart.reduce((count, item) => count + item.quantity, 0);
}

function clearCart() {
cart = [];
saveCart();
updateCartUI();
showToast('Cart cleared', 'info');
}

function showCartSidebar() {
const sidebar = document.getElementById('cartSidebar');
if (sidebar) {
    sidebar.classList.remove('translate-x-full');
    updateCartUI();
}
}

function closeCartSidebar() {
const sidebar = document.getElementById('cartSidebar');
if (sidebar) {
    sidebar.classList.add('translate-x-full');
}
}

function showCheckoutModal() {
if (cart.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
}

const modal = document.getElementById('checkoutModal');
modal.classList.remove('hidden');

// Load checkout items
const cartDetails = getCartDetails();
const checkoutItems = document.getElementById('checkoutItems');

checkoutItems.innerHTML = cartDetails.cartItems.map(item => `
    <div class="flex justify-between items-center">
        <div>
            <span class="font-medium">${item.name}</span>
            <span class="text-gray-600 text-sm ml-2">x${item.quantity}</span>
        </div>
        <span class="font-medium">₹${item.itemTotal.toFixed(2)}</span>
    </div>
`).join('');

// Update checkout prices
document.getElementById('checkoutSubtotal').textContent = `₹${cartDetails.subtotal.toFixed(2)}`;
document.getElementById('checkoutDiscount').textContent = `-₹${cartDetails.totalDiscount.toFixed(2)}`;
document.getElementById('checkoutDelivery').textContent = `₹${cartDetails.deliveryFee.toFixed(2)}`;
document.getElementById('checkoutTaxes').textContent = `₹${cartDetails.taxes.toFixed(2)}`;
document.getElementById('checkoutTotal').textContent = `₹${cartDetails.total.toFixed(2)}`;

// Update delivery price
document.getElementById('homeDeliveryPrice').textContent = `₹${cartDetails.deliveryFee.toFixed(2)}`;
}

function closeCheckoutModal() {
document.getElementById('checkoutModal').classList.add('hidden');
}

function updateDeliveryOption(option) {
deliveryOption = option;
updateCartUI();
showCheckoutModal();
}

function applyPromoCode() {
const promoInput = document.getElementById('promoCode');
const promoMessage = document.getElementById('promoMessage');
const code = promoInput.value.trim().toUpperCase();

const promoCodes = {
    'SAVE10': { type: 'percentage', value: 10, description: '10% off on total order' },
    'SAVE50': { type: 'fixed', value: 50, description: '₹50 off on orders above ₹500' },
    'FIRST100': { type: 'fixed', value: 100, description: '₹100 off for first time users' },
    'FREEDelivery': { type: 'fixed', value: 30, description: 'Free delivery (₹30 off)' }
};

if (promoCodes[code]) {
    appliedPromoCode = promoCodes[code];
    promoMessage.innerHTML = `<span class="text-green-600">✓ ${promoCodes[code].description}</span>`;
    promoInput.disabled = true;
    updateCartUI();
    showCheckoutModal();
    showToast('Promo code applied successfully!', 'success');
} else {
    promoMessage.innerHTML = `<span class="text-red-600">✗ Invalid promo code</span>`;
    setTimeout(() => {
        promoMessage.innerHTML = '';
    }, 3000);
}
}

function showAddAddressForm() {
document.getElementById('addAddressModal').classList.remove('hidden');
}

function closeAddAddressModal() {
document.getElementById('addAddressModal').classList.add('hidden');
}

function addNewAddress(event) {
event.preventDefault();
const formData = new FormData(event.target);
const newAddress = `${formData.get('street')}, ${formData.get('city')} - ${formData.get('pincode')}`;
deliveryAddresses.push(newAddress);

const addressSelect = document.getElementById('addressSelect');
const option = document.createElement('option');
option.value = newAddress;
option.textContent = `${formData.get('type')} - ${newAddress}`;
addressSelect.appendChild(option);
option.selected = true;

closeAddAddressModal();
showToast('Address added successfully!', 'success');
}

function placeOrder() {
const addressSelect = document.getElementById('addressSelect');
const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

if (deliveryOption === 'home' && !addressSelect.value) {
    showToast('Please select a delivery address', 'error');
    return;
}

const cartDetails = getCartDetails();
const orderId = 'ORD' + Date.now();

// Group cart items by shop
const cartByShop = {};
cart.forEach(item => {
    if (!cartByShop[item.shopId]) {
        cartByShop[item.shopId] = [];
    }
    cartByShop[item.shopId].push(item);
});

// Create orders for each shop
const newOrders = Object.keys(cartByShop).map(shopId => {
    const shop = shops.find(s => s.id == shopId);
    const items = cartByShop[shopId].map(item => {
        const product = products.find(p => p.id === item.productId);
        return product.name;
    });
    
    const shopTotal = cartByShop[shopId].reduce((total, item) => {
        const product = products.find(p => p.id === item.productId);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
    
    return {
        id: orderId + '_' + shopId,
        shop: shop.name,
        date: new Date().toISOString().split('T')[0],
        amount: shopTotal,
        status: "pending",
        items: items,
        deliveryAddress: deliveryOption === 'home' ? addressSelect.value : 'Store Pickup',
        paymentMethod: paymentMethod === 'online' ? 'Online' : 'COD',
        deliveryTime: deliveryOption === 'home' ? shop.deliveryTime : 'Ready for pickup'
    };
});

// Add new orders to the beginning of orders array
orders.unshift(...newOrders);

// Update stock
cart.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    if (product) {
        product.stock -= item.quantity;
    }
});

// Clear cart and reset
clearCart();
appliedPromoCode = null;
document.getElementById('promoCode').value = '';
document.getElementById('promoCode').disabled = false;
document.getElementById('promoMessage').innerHTML = '';

// Close modals
closeCheckoutModal();

// Show success modal
document.getElementById('orderId').textContent = orderId;
document.getElementById('paymentSuccessModal').classList.remove('hidden');

// Reload products to show updated stock
loadShopProducts();
}

function closePaymentSuccessModal() {
document.getElementById('paymentSuccessModal').classList.add('hidden');
showPage('orders');
loadOrdersList();
}
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    
    toast.className = 'fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg transform transition-transform duration-300 z-50';
    
    switch(type) {
        case 'error':
            toast.classList.add('bg-red-500', 'text-white');
            break;
        case 'info':
            toast.classList.add('bg-blue-500', 'text-white');
            break;
        case 'warning':
            toast.classList.add('bg-yellow-500', 'text-white');
            break;
        default:
            toast.classList.add('bg-green-500', 'text-white');
    }
    
    toast.classList.remove('translate-y-full');
    
    setTimeout(() => {
        toast.classList.add('translate-y-full');
    }, 3000);
}

function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });
    
    const pageElement = document.getElementById(pageName + 'Page');
    if (pageElement) {
        pageElement.classList.remove('hidden');
        pageElement.classList.add('fade-in');
    }
    
    document.getElementById('userMenu').classList.add('hidden');
}

function toggleUserMenu() {
    const userMenu = document.getElementById('userMenu');
    userMenu.classList.toggle('hidden');
}

function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('tab-active');
        btn.classList.add('text-gray-600');
    });
    
    document.getElementById(tabName + 'Tab').classList.remove('hidden');
    event.target.classList.add('tab-active');
    event.target.classList.remove('text-gray-600');
}

function filterByCategory(category) {
    showToast(`Showing ${category} shops`, 'info');
    showPage('shopProfile');
}

function filterOrders(status) {
    showToast(`Showing ${status} orders`, 'info');
}

function logout() {
    showToast('Logged out successfully!', 'info');
}

function loadFeaturedShops() {
    const container = document.getElementById('featuredShops');
    const featuredShops = shops.slice(0, 3);
    
    container.innerHTML = featuredShops.map(shop => `
        <div class="bg-white rounded-xl overflow-hidden card-shadow hover-lift cursor-pointer" onclick="showPage('shopProfile')">
            <img src="${shop.image}" alt="${shop.name}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h3 class="font-semibold text-primary mb-2">${shop.name}</h3>
                <p class="text-sm text-gray-600 mb-2">${shop.category}</p>
                <div class="flex items-center justify-between">
                    <span class="flex items-center text-sm">
                        <i class="fas fa-star text-yellow-500 mr-1"></i>
                        ${shop.rating} (${shop.reviews})
                    </span>
                    <span class="text-sm text-gray-600">
                        <i class="fas fa-map-marker-alt mr-1"></i>
                        ${shop.distance} km
                    </span>
                </div>
            </div>
        </div>
    `).join('');
}

function loadShopProducts() {
    const container = document.getElementById('shopProducts');
    
    container.innerHTML = products.map(product => `
        <div class="bg-gray-50 rounded-lg p-4 relative hover-lift">
            ${product.discount > 0 ? `
                <span class="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold pulse">
                    ${product.discount}% OFF
                </span>
            ` : ''}
            <img src="${product.image}" alt="${product.name}" class="w-full h-32 object-cover rounded-lg mb-3">
            <h4 class="font-medium text-primary mb-1">${product.name}</h4>
            <p class="text-sm text-gray-600 mb-2">${product.category} • ${product.unit}</p>
            <div class="flex items-center mb-2">
                ${product.discount > 0 ? `
                    <span class="text-lg font-semibold text-primary mr-2">₹${product.price}</span>
                    <span class="text-sm text-gray-400 line-through">₹${product.originalPrice}</span>
                ` : `
                    <span class="text-lg font-semibold text-primary">₹${product.price}</span>
                `}
            </div>
            <div class="flex items-center mb-3">
                <div class="flex text-yellow-400 text-sm mr-2">
                    ${Array(5).fill(0).map((_, i) => 
                        `<i class="${i < Math.floor(product.rating) ? 'fas' : 'far'} fa-star text-xs"></i>`
                    ).join('')}
                </div>
                <span class="text-xs text-gray-600">(${product.rating})</span>
            </div>
            <div class="flex items-center justify-between mb-3">
                <span class="text-sm ${product.stock <= product.lowStockAlert ? 'text-red-500 font-semibold' : 'text-green-500'}">
                    ${product.stock <= product.lowStockAlert ? 
                        `Only ${product.stock} left!` : 
                        `In Stock (${product.stock})`}
                </span>
            </div>
            <button onclick="addToCart(${product.id})" 
                    class="w-full px-3 py-2 bg-accent-orange text-white rounded-lg hover:bg-orange-600 transition font-medium ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}"
                    ${product.stock === 0 ? 'disabled' : ''}>
                ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
        </div>
    `).join('');
}

function loadShopReviews() {
    const container = document.getElementById('shopReviews');
    
    container.innerHTML = reviews.map(review => `
        <div class="border-b border-gray-200 pb-4 last:border-0">
            <div class="flex items-start space-x-3">
                <img src="${review.userImage}" alt="${review.user}" class="w-12 h-12 rounded-full">
                <div class="flex-1">
                    <div class="flex items-center justify-between mb-1">
                        <h4 class="font-medium">${review.user}</h4>
                        <span class="text-sm text-gray-600">${review.date}</span>
                    </div>
                    <div class="flex items-center mb-2">
                        ${Array(5).fill(0).map((_, i) => 
                            `<i class="${i < review.rating ? 'fas' : 'far'} fa-star text-yellow-500"></i>`
                        ).join('')}
                    </div>
                    <p class="text-gray-700">${review.comment}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function loadOrdersList() {
    const container = document.getElementById('ordersList');
    
    container.innerHTML = orders.map(order => `
        <div class="border border-gray-200 rounded-lg p-4">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                <div>
                    <h4 class="font-medium text-primary">Order ${order.id}</h4>
                    <p class="text-sm text-gray-600">${order.shop} • ${order.date}</p>
                </div>
                <span class="px-3 py-1 text-sm rounded-full ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-600' :
                    order.status === 'processing' ? 'bg-blue-100 text-blue-600' :
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-red-100 text-red-600'
                }">
                    ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
            </div>
            <div class="mb-3">
                <p class="text-sm text-gray-600 mb-1">Items:</p>
                <p class="text-sm">${order.items.join(', ')}</p>
            </div>
            <div class="flex items-center justify-between">
                <span class="font-semibold text-primary">Total: ₹${order.amount}</span>
                <button class="px-4 py-2 bg-accent-orange text-white rounded-lg hover:bg-orange-600 transition">View Details</button>
            </div>
        </div>
    `).join('');
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedShops();
    loadShopProducts();
    loadShopReviews();
    loadOrdersList();
    updateCartUI();
});

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    const userMenu = document.getElementById('userMenu');
    const userMenuButton = event.target.closest('button[onclick="toggleUserMenu()"]');
    
    if (!userMenuButton && !userMenu.contains(event.target)) {
        userMenu.classList.add('hidden');
    }
    
    const cartSidebar = document.getElementById('cartSidebar');
    const cartButton = event.target.closest('button[onclick="showCartSidebar()"]');
    
    if (!cartButton && cartSidebar && !cartSidebar.contains(event.target)) {
        closeCartSidebar();
    }
});
