const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, 'smartmart.db');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
function initializeDatabase() {
    console.log('🗄️  Initializing SmartMart Database...');

    db.serialize(() => {
        // Users table
        db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL,
                phone TEXT,
                birthday DATE,
                join_date DATETIME DEFAULT CURRENT_TIMESTAMP,
                is_active BOOLEAN DEFAULT 1,
                preferences TEXT DEFAULT '{}',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Products table
        db.run(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                price DECIMAL(10,2) NOT NULL,
                image TEXT NOT NULL,
                description TEXT,
                stock_quantity INTEGER DEFAULT 100,
                is_active BOOLEAN DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Orders table
        db.run(`
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                total_amount DECIMAL(10,2) NOT NULL,
                status TEXT DEFAULT 'pending',
                delivery_address TEXT,
                delivery_fee DECIMAL(10,2) DEFAULT 5.99,
                order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
                delivery_date DATETIME,
                notes TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users (id)
            )
        `);

        // Order items table
        db.run(`
            CREATE TABLE IF NOT EXISTS order_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_id INTEGER NOT NULL,
                product_id INTEGER NOT NULL,
                quantity INTEGER NOT NULL,
                price DECIMAL(10,2) NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (order_id) REFERENCES orders (id),
                FOREIGN KEY (product_id) REFERENCES products (id)
            )
        `);

        // User addresses table
        db.run(`
            CREATE TABLE IF NOT EXISTS user_addresses (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                address_line1 TEXT NOT NULL,
                address_line2 TEXT,
                city TEXT NOT NULL,
                state TEXT NOT NULL,
                zip_code TEXT NOT NULL,
                country TEXT DEFAULT 'USA',
                is_default BOOLEAN DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users (id)
            )
        `);

        // Admin users table
        db.run(`
            CREATE TABLE IF NOT EXISTS admin_users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                role TEXT DEFAULT 'admin',
                is_active BOOLEAN DEFAULT 1,
                last_login DATETIME,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Cart table (for persistent cart storage)
        db.run(`
            CREATE TABLE IF NOT EXISTS cart_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                product_id INTEGER NOT NULL,
                quantity INTEGER NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users (id),
                FOREIGN KEY (product_id) REFERENCES products (id),
                UNIQUE(user_id, product_id)
            )
        `);

        console.log('✅ Database tables created successfully');

        // Insert sample data
        insertSampleData();
    });
}

function insertSampleData() {
    console.log('📦 Inserting sample data...');

    // Sample products
    const products = [
        { name: 'Fresh Apples', category: 'fruits', price: 3.99, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop&crop=center', description: 'Crisp and sweet red apples' },
        { name: 'Bananas', category: 'fruits', price: 2.49, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop&crop=center', description: 'Fresh yellow bananas' },
        { name: 'Carrots', category: 'fruits', price: 1.99, image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300&h=300&fit=crop&crop=center', description: 'Organic carrots' },
        { name: 'Broccoli', category: 'fruits', price: 2.99, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300&h=300&fit=crop&crop=center', description: 'Fresh green broccoli' },
        { name: 'Tomatoes', category: 'fruits', price: 3.49, image: 'https://images.unsplash.com/photo-1546470427-e5ac89cd0b31?w=300&h=300&fit=crop&crop=center', description: 'Ripe red tomatoes' },
        { name: 'Lettuce', category: 'fruits', price: 2.29, image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=300&h=300&fit=crop&crop=center', description: 'Fresh lettuce leaves' },
        
        { name: 'Whole Milk', category: 'dairy', price: 3.79, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop&crop=center', description: 'Fresh whole milk' },
        { name: 'Cheddar Cheese', category: 'dairy', price: 5.99, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&h=300&fit=crop&crop=center', description: 'Sharp cheddar cheese' },
        { name: 'Greek Yogurt', category: 'dairy', price: 4.49, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop&crop=center', description: 'Creamy Greek yogurt' },
        { name: 'Butter', category: 'dairy', price: 4.99, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop&crop=center', description: 'Unsalted butter' },
        { name: 'Eggs', category: 'dairy', price: 3.29, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop&crop=center', description: 'Farm fresh eggs' },
        { name: 'Cream Cheese', category: 'dairy', price: 2.99, image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=300&h=300&fit=crop&crop=center', description: 'Smooth cream cheese' },
        
        { name: 'Chicken Breast', category: 'meat', price: 8.99, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=300&fit=crop&crop=center', description: 'Boneless chicken breast' },
        { name: 'Ground Beef', category: 'meat', price: 7.49, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=300&h=300&fit=crop&crop=center', description: 'Lean ground beef' },
        { name: 'Salmon Fillet', category: 'meat', price: 12.99, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300&h=300&fit=crop&crop=center', description: 'Fresh salmon fillet' },
        { name: 'Pork Chops', category: 'meat', price: 6.99, image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=300&h=300&fit=crop&crop=center', description: 'Thick cut pork chops' },
        { name: 'Shrimp', category: 'meat', price: 9.99, image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=300&h=300&fit=crop&crop=center', description: 'Large shrimp' },
        { name: 'Turkey Slices', category: 'meat', price: 5.49, image: 'https://images.unsplash.com/photo-1549388604-817d15aa0110?w=300&h=300&fit=crop&crop=center', description: 'Sliced turkey breast' },
        
        { name: 'Orange Juice', category: 'beverages', price: 4.29, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=300&fit=crop&crop=center', description: 'Fresh orange juice' },
        { name: 'Coffee Beans', category: 'beverages', price: 8.99, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop&crop=center', description: 'Premium coffee beans' },
        { name: 'Green Tea', category: 'beverages', price: 3.99, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=300&fit=crop&crop=center', description: 'Organic green tea' },
        { name: 'Sparkling Water', category: 'beverages', price: 2.99, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=300&h=300&fit=crop&crop=center', description: 'Sparkling mineral water' },
        { name: 'Energy Drink', category: 'beverages', price: 2.49, image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=300&h=300&fit=crop&crop=center', description: 'Energy boost drink' },
        { name: 'Wine', category: 'beverages', price: 15.99, image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=300&h=300&fit=crop&crop=center', description: 'Red wine bottle' }
    ];

    const productStmt = db.prepare(`
        INSERT OR IGNORE INTO products (name, category, price, image, description) 
        VALUES (?, ?, ?, ?, ?)
    `);

    products.forEach(product => {
        productStmt.run(product.name, product.category, product.price, product.image, product.description);
    });
    productStmt.finalize();

    // Create default admin user
    const adminPassword = bcrypt.hashSync('admin123', 10);
    db.run(`
        INSERT OR IGNORE INTO admin_users (username, password, email, role) 
        VALUES (?, ?, ?, ?)
    `, ['admin', adminPassword, 'admin@smartmart.com', 'admin']);

    // Create sample user
    const userPassword = bcrypt.hashSync('user123', 10);
    db.run(`
        INSERT OR IGNORE INTO users (name, email, password, phone) 
        VALUES (?, ?, ?, ?)
    `, ['John Doe', 'john@example.com', userPassword, '+1234567890']);

    console.log('✅ Sample data inserted successfully');
    console.log('🔐 Default admin credentials: admin / admin123');
    console.log('👤 Sample user credentials: john@example.com / user123');
}

// Run initialization
initializeDatabase();

// Close database connection
db.close((err) => {
    if (err) {
        console.error('❌ Error closing database:', err.message);
    } else {
        console.log('✅ Database initialization completed successfully');
        console.log('🚀 You can now start the server with: npm start');
    }
});

module.exports = { initializeDatabase };