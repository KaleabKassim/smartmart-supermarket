// Products data
const products = [
    // Fruits & Vegetables
    { id: 1, name: "Fresh Apples", price: 3.99, category: "fruits", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop&crop=center" },
    { id: 2, name: "Bananas", price: 2.49, category: "fruits", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop&crop=center" },
    { id: 3, name: "Carrots", price: 1.99, category: "fruits", image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300&h=300&fit=crop&crop=center" },
    { id: 4, name: "Broccoli", price: 2.99, category: "fruits", image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300&h=300&fit=crop&crop=center" },
    { id: 5, name: "Tomatoes", price: 3.49, category: "fruits", image: "https://images.unsplash.com/photo-1546470427-e5ac89cd0b31?w=300&h=300&fit=crop&crop=center" },
    { id: 6, name: "Lettuce", price: 2.29, category: "fruits", image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=300&h=300&fit=crop&crop=center" },
    
    // Dairy Products
    { id: 7, name: "Whole Milk", price: 3.79, category: "dairy", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop&crop=center" },
    { id: 8, name: "Cheddar Cheese", price: 5.99, category: "dairy", image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&h=300&fit=crop&crop=center" },
    { id: 9, name: "Greek Yogurt", price: 4.49, category: "dairy", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop&crop=center" },
    { id: 10, name: "Butter", price: 4.99, category: "dairy", image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop&crop=center" },
    { id: 11, name: "Eggs", price: 3.29, category: "dairy", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop&crop=center" },
    { id: 12, name: "Cream Cheese", price: 2.99, category: "dairy", image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=300&h=300&fit=crop&crop=center" },
    
    // Meat & Fish
    { id: 13, name: "Chicken Breast", price: 8.99, category: "meat", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=300&fit=crop&crop=center" },
    { id: 14, name: "Ground Beef", price: 7.49, category: "meat", image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=300&h=300&fit=crop&crop=center" },
    { id: 15, name: "Salmon Fillet", price: 12.99, category: "meat", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300&h=300&fit=crop&crop=center" },
    { id: 16, name: "Pork Chops", price: 6.99, category: "meat", image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=300&h=300&fit=crop&crop=center" },
    { id: 17, name: "Shrimp", price: 9.99, category: "meat", image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=300&h=300&fit=crop&crop=center" },
    { id: 18, name: "Turkey Slices", price: 5.49, category: "meat", image: "https://images.unsplash.com/photo-1549388604-817d15aa0110?w=300&h=300&fit=crop&crop=center" },
    
    // Beverages
    { id: 19, name: "Orange Juice", price: 4.29, category: "beverages", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=300&fit=crop&crop=center" },
    { id: 20, name: "Coffee Beans", price: 8.99, category: "beverages", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop&crop=center" },
    { id: 21, name: "Green Tea", price: 3.99, category: "beverages", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=300&fit=crop&crop=center" },
    { id: 22, name: "Sparkling Water", price: 2.99, category: "beverages", image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=300&h=300&fit=crop&crop=center" },
    { id: 23, name: "Energy Drink", price: 2.49, category: "beverages", image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=300&h=300&fit=crop&crop=center" },
    { id: 24, name: "Wine", price: 15.99, category: "beverages", image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=300&h=300&fit=crop&crop=center" }
];

// Cart functionality
class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
        this.updateCartCount();
    }

    // Load cart from localStorage
    loadCart() {
        const savedCart = localStorage.getItem('smartmart-cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('smartmart-cart', JSON.stringify(this.items));
    }

    // Add item to cart
    addItem(productId, quantity = 1) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.items.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }

        this.saveCart();
        this.updateCartCount();
        this.showNotification(`${product.name} added to cart!`);
    }

    // Remove item from cart
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
        this.renderCart();
    }

    // Update item quantity
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.updateCartCount();
                this.renderCart();
            }
        }
    }

    // Get total items count
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    // Get total price
    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Update cart count in navigation
    updateCartCount() {
        const cartCountElements = document.querySelectorAll('#cart-count');
        const count = this.getTotalItems();
        cartCountElements.forEach(element => {
            element.textContent = count;
        });
    }

    // Show notification
    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4a7c59;
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;

        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 3000);
    }

    // Render cart page
    renderCart() {
        const cartItemsContainer = document.getElementById('cart-items');
        const emptyCart = document.getElementById('empty-cart');
        const subtotalElement = document.getElementById('subtotal');
        const totalElement = document.getElementById('total');

        if (!cartItemsContainer) return;

        if (this.items.length === 0) {
            cartItemsContainer.style.display = 'none';
            emptyCart.style.display = 'block';
            return;
        }

        cartItemsContainer.style.display = 'block';
        emptyCart.style.display = 'none';

        cartItemsContainer.innerHTML = this.items.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/80x80?text=No+Image'">
                </div>
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                </div>
                <div class="cart-quantity">
                    <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" onclick="cart.removeItem(${item.id})">Remove</button>
            </div>
        `).join('');

        // Update totals
        const subtotal = this.getTotalPrice();
        const total = subtotal + 5.99; // Add delivery fee

        if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
        if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
    }
}

// Initialize cart
const cart = new ShoppingCart();

// Products page functionality
function renderProducts(productsToShow = products) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300?text=No+Image'">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="quantity-selector">
                    <button class="quantity-btn" onclick="updateQuantity(${product.id}, -1)">-</button>
                    <input type="number" class="quantity-input" id="qty-${product.id}" value="1" min="1" max="99">
                    <button class="quantity-btn" onclick="updateQuantity(${product.id}, 1)">+</button>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Update quantity in product selector
function updateQuantity(productId, change) {
    const input = document.getElementById(`qty-${productId}`);
    if (input) {
        let newValue = parseInt(input.value) + change;
        if (newValue < 1) newValue = 1;
        if (newValue > 99) newValue = 99;
        input.value = newValue;
    }
}

// Add to cart function
function addToCart(productId) {
    const quantityInput = document.getElementById(`qty-${productId}`);
    const quantity = quantityInput ? parseInt(quantityInput.value) : 1;
    cart.addItem(productId, quantity);
    
    // Reset quantity to 1
    if (quantityInput) quantityInput.value = 1;
}

// Filter products by category
function filterProducts(category) {
    const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);
    renderProducts(filteredProducts);

    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name').trim();
        const email = formData.get('email').trim();
        const message = formData.get('message').trim();

        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(error => {
            error.textContent = '';
        });

        // Validate form
        let isValid = true;

        if (!name) {
            document.getElementById('name-error').textContent = 'Name is required';
            isValid = false;
        }

        if (!email) {
            document.getElementById('email-error').textContent = 'Email is required';
            isValid = false;
        } else if (!isValidEmail(email)) {
            document.getElementById('email-error').textContent = 'Please enter a valid email';
            isValid = false;
        }

        if (!message) {
            document.getElementById('message-error').textContent = 'Message is required';
            isValid = false;
        }

        if (isValid) {
            // Show success message
            contactForm.style.display = 'none';
            document.getElementById('success-message').style.display = 'block';
            
            // Reset form after 5 seconds
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                document.getElementById('success-message').style.display = 'none';
            }, 5000);
        }
    });
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Mobile navigation toggle
function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// Initialize page-specific functionality
function initPage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    switch (currentPage) {
        case 'products.html':
            renderProducts();
            // Add filter button event listeners
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const category = btn.getAttribute('data-category');
                    filterProducts(category);
                });
            });
            break;

        case 'cart.html':
            cart.renderCart();
            break;

        case 'contact.html':
            initContactForm();
            break;

        case 'user.html':
            initUserPage();
            break;

        case 'admin.html':
            initAdminPage();
            break;
    }
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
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
}

// Add loading animation
function showLoading() {
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.innerHTML = '<div class="spinner"></div>';
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255,255,255,0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
    `;

    const spinner = loader.querySelector('.spinner');
    spinner.style.cssText = `
        width: 50px;
        height: 50px;
        border: 5px solid #f3f3f3;
        border-top: 5px solid #2d5a27;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    `;

    // Add spinner animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(loader);

    // Remove loader after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.remove();
            style.remove();
        }, 500);
    });
}

// Dark Mode functionality
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('smartmart-theme') || 'light';
        this.applyTheme();
        this.initThemeToggle();
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        this.updateThemeToggleIcon();
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('smartmart-theme', this.theme);
        this.applyTheme();
    }

    updateThemeToggleIcon() {
        const toggleButtons = document.querySelectorAll('#theme-toggle');
        toggleButtons.forEach(button => {
            button.textContent = this.theme === 'light' ? '🌙' : '☀️';
        });
    }

    initThemeToggle() {
        document.addEventListener('click', (e) => {
            if (e.target.id === 'theme-toggle') {
                this.toggleTheme();
            }
        });
    }
}

// User Authentication System
class AuthSystem {
    constructor() {
        this.currentUser = this.loadUser();
        this.users = this.loadUsers();
    }

    loadUser() {
        const user = localStorage.getItem('smartmart-user');
        return user ? JSON.parse(user) : null;
    }

    loadUsers() {
        const users = localStorage.getItem('smartmart-users');
        return users ? JSON.parse(users) : [];
    }

    saveUser(user) {
        localStorage.setItem('smartmart-user', JSON.stringify(user));
        this.currentUser = user;
    }

    saveUsers() {
        localStorage.setItem('smartmart-users', JSON.stringify(this.users));
    }

    register(userData) {
        // Check if user already exists
        const existingUser = this.users.find(u => u.email === userData.email);
        if (existingUser) {
            throw new Error('User already exists with this email');
        }

        const newUser = {
            id: Date.now(),
            name: userData.name,
            email: userData.email,
            password: userData.password, // In real app, this would be hashed
            joinDate: new Date().toISOString(),
            orders: [],
            addresses: [],
            preferences: {
                emailNotifications: true,
                smsNotifications: false,
                promotionalEmails: true,
                preferredDelivery: 'morning'
            }
        };

        this.users.push(newUser);
        this.saveUsers();
        this.saveUser(newUser);
        return newUser;
    }

    login(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (!user) {
            throw new Error('Invalid email or password');
        }
        this.saveUser(user);
        return user;
    }

    logout() {
        localStorage.removeItem('smartmart-user');
        this.currentUser = null;
        window.location.href = 'user.html';
    }

    updateProfile(userData) {
        if (!this.currentUser) return;
        
        Object.assign(this.currentUser, userData);
        this.saveUser(this.currentUser);
        
        // Update in users array
        const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
        if (userIndex !== -1) {
            this.users[userIndex] = this.currentUser;
            this.saveUsers();
        }
    }
}

// Admin System
class AdminSystem {
    constructor() {
        this.adminCredentials = { username: 'admin', password: 'admin123' };
        this.isLoggedIn = localStorage.getItem('smartmart-admin') === 'true';
        this.orders = this.loadOrders();
    }

    login(username, password) {
        if (username === this.adminCredentials.username && password === this.adminCredentials.password) {
            localStorage.setItem('smartmart-admin', 'true');
            this.isLoggedIn = true;
            return true;
        }
        throw new Error('Invalid admin credentials');
    }

    logout() {
        localStorage.removeItem('smartmart-admin');
        this.isLoggedIn = false;
        window.location.href = 'admin.html';
    }

    loadOrders() {
        // Generate sample orders for demo
        return [
            { id: 1001, customer: 'John Doe', date: '2024-12-10', total: 45.99, status: 'delivered' },
            { id: 1002, customer: 'Jane Smith', date: '2024-12-11', total: 32.50, status: 'processing' },
            { id: 1003, customer: 'Bob Johnson', date: '2024-12-12', total: 78.25, status: 'shipped' },
            { id: 1004, customer: 'Alice Brown', date: '2024-12-13', total: 23.75, status: 'pending' }
        ];
    }

    addProduct(productData) {
        const newProduct = {
            id: Math.max(...products.map(p => p.id)) + 1,
            ...productData
        };
        products.push(newProduct);
        return newProduct;
    }

    updateProduct(id, productData) {
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products[index] = { ...products[index], ...productData };
            return products[index];
        }
        throw new Error('Product not found');
    }

    deleteProduct(id) {
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products.splice(index, 1);
            return true;
        }
        throw new Error('Product not found');
    }
}

// Initialize systems
const themeManager = new ThemeManager();
const authSystem = new AuthSystem();
const adminSystem = new AdminSystem();

// User page functionality
function initUserPage() {
    const authContainer = document.getElementById('auth-container');
    const userDashboard = document.getElementById('user-dashboard');

    if (authSystem.currentUser) {
        authContainer.style.display = 'none';
        userDashboard.style.display = 'block';
        loadUserDashboard();
    } else {
        authContainer.style.display = 'block';
        userDashboard.style.display = 'none';
    }

    // Auth tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const tabType = tab.getAttribute('data-tab');
            switchAuthTab(tabType);
        });
    });

    // Login form
    const loginForm = document.getElementById('login-form-element');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Register form
    const registerForm = document.getElementById('register-form-element');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => authSystem.logout());
    }

    // Dashboard navigation
    document.querySelectorAll('.dashboard-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.getAttribute('data-section');
            switchDashboardSection(section);
        });
    });

    // Profile form
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }
}

function switchAuthTab(tabType) {
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabType}"]`).classList.add('active');

    document.querySelectorAll('.auth-form').forEach(form => {
        form.style.display = 'none';
    });
    document.getElementById(`${tabType}-form`).style.display = 'block';
}

function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    try {
        authSystem.login(email, password);
        location.reload();
    } catch (error) {
        document.getElementById('login-email-error').textContent = error.message;
    }
}

function handleRegister(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = {
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
        confirm: formData.get('confirm')
    };

    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(error => {
        error.textContent = '';
    });

    // Validate
    let isValid = true;
    if (!userData.name.trim()) {
        document.getElementById('register-name-error').textContent = 'Name is required';
        isValid = false;
    }
    if (!userData.email.trim()) {
        document.getElementById('register-email-error').textContent = 'Email is required';
        isValid = false;
    }
    if (userData.password.length < 6) {
        document.getElementById('register-password-error').textContent = 'Password must be at least 6 characters';
        isValid = false;
    }
    if (userData.password !== userData.confirm) {
        document.getElementById('register-confirm-error').textContent = 'Passwords do not match';
        isValid = false;
    }

    if (isValid) {
        try {
            authSystem.register(userData);
            location.reload();
        } catch (error) {
            document.getElementById('register-email-error').textContent = error.message;
        }
    }
}

function loadUserDashboard() {
    const user = authSystem.currentUser;
    if (!user) return;

    document.getElementById('user-name').textContent = user.name;
    document.getElementById('user-email').textContent = user.email;
    
    // Load profile form
    document.getElementById('profile-name').value = user.name;
    document.getElementById('profile-email').value = user.email;
    document.getElementById('profile-phone').value = user.phone || '';
    document.getElementById('profile-birthday').value = user.birthday || '';

    // Load orders
    loadUserOrders();
    
    // Load preferences
    loadUserPreferences();
}

function switchDashboardSection(section) {
    document.querySelectorAll('.dashboard-nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-section="${section}"]`).classList.add('active');

    document.querySelectorAll('.dashboard-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(`${section}-section`).classList.add('active');
}

function handleProfileUpdate(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        birthday: formData.get('birthday')
    };

    authSystem.updateProfile(userData);
    cart.showNotification('Profile updated successfully!');
    loadUserDashboard();
}

function loadUserOrders() {
    const ordersList = document.getElementById('orders-list');
    if (!ordersList) return;

    // Sample orders for demo with product images
    const orders = [
        { 
            id: 1001, 
            date: '2024-12-10', 
            total: 45.99, 
            status: 'delivered', 
            items: [
                { name: 'Fresh Apples', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=50&h=50&fit=crop&crop=center', quantity: 2 },
                { name: 'Whole Milk', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=50&h=50&fit=crop&crop=center', quantity: 1 }
            ]
        },
        { 
            id: 1002, 
            date: '2024-12-08', 
            total: 32.50, 
            status: 'processing', 
            items: [
                { name: 'Bananas', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=50&h=50&fit=crop&crop=center', quantity: 3 }
            ]
        }
    ];

    ordersList.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <span class="order-id">Order #${order.id}</span>
                <span class="order-status ${order.status}">${order.status.toUpperCase()}</span>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <img src="${item.image}" alt="${item.name}" class="order-item-image">
                        <span>${item.name} (${item.quantity})</span>
                    </div>
                `).join('')}
            </div>
            <p>Date: ${order.date}</p>
            <p>Total: $${order.total.toFixed(2)}</p>
        </div>
    `).join(

function loadUserPreferences() {
    const user = authSystem.currentUser;
    if (!user || !user.preferences) return;

    document.getElementById('email-notifications').checked = user.preferences.emailNotifications;
    document.getElementById('sms-notifications').checked = user.preferences.smsNotifications;
    document.getElementById('promotional-emails').checked = user.preferences.promotionalEmails;
    document.getElementById('preferred-delivery').value = user.preferences.preferredDelivery;
}

// Admin page functionality
function initAdminPage() {
    const loginSection = document.getElementById('admin-login-section');
    const dashboard = document.getElementById('admin-dashboard');
    const logoutBtn = document.getElementById('admin-logout-btn');

    if (adminSystem.isLoggedIn) {
        loginSection.style.display = 'none';
        dashboard.style.display = 'block';
        logoutBtn.style.display = 'block';
        loadAdminDashboard();
    } else {
        loginSection.style.display = 'block';
        dashboard.style.display = 'none';
        logoutBtn.style.display = 'none';
    }

    // Admin login form
    const adminLoginForm = document.getElementById('admin-login-form');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', handleAdminLogin);
    }

    // Admin logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => adminSystem.logout());
    }

    // Admin navigation
    document.querySelectorAll('.admin-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.getAttribute('data-section');
            switchAdminSection(section);
        });
    });

    // Product management
    const addProductBtn = document.getElementById('add-product-btn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => openProductModal());
    }

    // Product modal
    const productModal = document.getElementById('product-modal');
    const productModalClose = document.getElementById('product-modal-close');
    const cancelProduct = document.getElementById('cancel-product');
    
    if (productModalClose) {
        productModalClose.addEventListener('click', () => closeProductModal());
    }
    if (cancelProduct) {
        cancelProduct.addEventListener('click', () => closeProductModal());
    }

    // Product form
    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }
}

function handleAdminLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const username = formData.get('username');
    const password = formData.get('password');

    try {
        adminSystem.login(username, password);
        location.reload();
    } catch (error) {
        document.getElementById('admin-username-error').textContent = error.message;
    }
}

function loadAdminDashboard() {
    loadProductsTable();
    loadOrdersTable();
    loadUsersTable();
}

function switchAdminSection(section) {
    document.querySelectorAll('.admin-nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-section="${section}"]`).classList.add('active');

    document.querySelectorAll('.admin-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(`${section}-admin-section`).classList.add('active');
}

function loadProductsTable() {
    const tbody = document.getElementById('products-table-body');
    if (!tbody) return;

    tbody.innerHTML = products.map(product => `
        <tr>
            <td>${product.id}</td>
            <td>${product.image}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editProduct(${product.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function loadOrdersTable() {
    const tbody = document.getElementById('orders-table-body');
    if (!tbody) return;

    tbody.innerHTML = adminSystem.orders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.date}</td>
            <td>$${order.total.toFixed(2)}</td>
            <td><span class="status-badge status-${order.status}">${order.status.toUpperCase()}</span></td>
            <td>
                <button class="action-btn view-btn" onclick="viewOrder(${order.id})">View</button>
            </td>
        </tr>
    `).join('');
}

function loadUsersTable() {
    const tbody = document.getElementById('users-table-body');
    if (!tbody) return;

    tbody.innerHTML = authSystem.users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${new Date(user.joinDate).toLocaleDateString()}</td>
            <td>${user.orders ? user.orders.length : 0}</td>
            <td>
                <button class="action-btn view-btn" onclick="viewUser(${user.id})">View</button>
            </td>
        </tr>
    `).join('');
}

function openProductModal(product = null) {
    const modal = document.getElementById('product-modal');
    const title = document.getElementById('product-modal-title');
    const form = document.getElementById('product-form');
    
    if (product) {
        title.textContent = 'Edit Product';
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-category').value = product.category;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-image').value = product.image;
        form.dataset.productId = product.id;
    } else {
        title.textContent = 'Add New Product';
        form.reset();
        delete form.dataset.productId;
    }
    
    modal.style.display = 'block';
}

function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
}

function handleProductSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const productData = {
        name: formData.get('name'),
        category: formData.get('category'),
        price: parseFloat(formData.get('price')),
        image: formData.get('image')
    };

    try {
        if (e.target.dataset.productId) {
            adminSystem.updateProduct(parseInt(e.target.dataset.productId), productData);
        } else {
            adminSystem.addProduct(productData);
        }
        closeProductModal();
        loadProductsTable();
        cart.showNotification('Product saved successfully!');
    } catch (error) {
        alert(error.message);
    }
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        openProductModal(product);
    }
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        try {
            adminSystem.deleteProduct(id);
            loadProductsTable();
            cart.showNotification('Product deleted successfully!');
        } catch (error) {
            alert(error.message);
        }
    }
}

function viewOrder(id) {
    const order = adminSystem.orders.find(o => o.id === id);
    if (order) {
        alert(`Order Details:\nID: ${order.id}\nCustomer: ${order.customer}\nDate: ${order.date}\nTotal: $${order.total}\nStatus: ${order.status}`);
    }
}

function viewUser(id) {
    const user = authSystem.users.find(u => u.id === id);
    if (user) {
        alert(`User Details:\nName: ${user.name}\nEmail: ${user.email}\nJoin Date: ${new Date(user.joinDate).toLocaleDateString()}`);
    }
}

// Update navigation based on login status
function updateNavigation() {
    const logoutBtn = document.getElementById('logout-btn');
    const accountLink = document.querySelector('a[href="user.html"]');
    
    if (authSystem.currentUser) {
        if (logoutBtn) {
            logoutBtn.style.display = 'block';
            logoutBtn.addEventListener('click', () => {
                authSystem.logout();
            });
        }
        if (accountLink) {
            accountLink.textContent = authSystem.currentUser.name;
        }
    } else {
        if (logoutBtn) {
            logoutBtn.style.display = 'none';
        }
        if (accountLink) {
            accountLink.textContent = 'Account';
        }
    }
}

// Navigate to products page with category filter
function navigateToCategory(category) {
    // Store the selected category in localStorage
    localStorage.setItem('selectedCategory', category);
    // Navigate to products page
    window.location.href = 'products.html';
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initMobileNav();
    initPage();
    initSmoothScrolling();
    updateNavigation();
    
    // Update cart count on all pages
    cart.updateCartCount();
    
    // Check if we need to filter by category on products page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    if (currentPage === 'products.html') {
        const selectedCategory = localStorage.getItem('selectedCategory');
        if (selectedCategory) {
            // Clear the stored category
            localStorage.removeItem('selectedCategory');
            // Apply the filter
            setTimeout(() => {
                filterProducts(selectedCategory);
            }, 100);
        }
    }
});

// Show loading animation
showLoading();