const express = require('express');
const db = require('../database/connection');
const { authenticateAdmin } = require('../middleware/auth');

const router = express.Router();

// Get dashboard statistics
router.get('/dashboard/stats', authenticateAdmin, async (req, res) => {
    try {
        // Get total products
        const productsResult = await db.get('SELECT COUNT(*) as total FROM products WHERE is_active = 1');
        
        // Get total orders
        const ordersResult = await db.get('SELECT COUNT(*) as total FROM orders');
        
        // Get total users
        const usersResult = await db.get('SELECT COUNT(*) as total FROM users WHERE is_active = 1');
        
        // Get total revenue
        const revenueResult = await db.get('SELECT SUM(total_amount) as total FROM orders WHERE status != "cancelled"');
        
        // Get recent orders count
        const recentOrdersResult = await db.get(
            'SELECT COUNT(*) as total FROM orders WHERE created_at >= datetime("now", "-30 days")'
        );
        
        // Get popular products
        const popularProducts = await db.all(`
            SELECT p.name, p.image, SUM(oi.quantity) as total_sold
            FROM products p
            JOIN order_items oi ON p.id = oi.product_id
            JOIN orders o ON oi.order_id = o.id
            WHERE o.status != 'cancelled'
            GROUP BY p.id, p.name, p.image
            ORDER BY total_sold DESC
            LIMIT 5
        `);

        // Get sales data for last 7 days
        const salesData = await db.all(`
            SELECT DATE(created_at) as date, SUM(total_amount) as revenue, COUNT(*) as orders
            FROM orders 
            WHERE created_at >= datetime('now', '-7 days') AND status != 'cancelled'
            GROUP BY DATE(created_at)
            ORDER BY date DESC
        `);

        // Get order status distribution
        const orderStatusStats = await db.all(`
            SELECT status, COUNT(*) as count
            FROM orders
            GROUP BY status
        `);

        res.json({
            stats: {
                totalProducts: productsResult.total,
                totalOrders: ordersResult.total,
                totalUsers: usersResult.total,
                totalRevenue: revenueResult.total || 0,
                recentOrders: recentOrdersResult.total
            },
            popularProducts,
            salesData,
            orderStatusStats
        });
    } catch (error) {
        console.error('Dashboard stats error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get all users
router.get('/users', authenticateAdmin, async (req, res) => {
    try {
        const { search, limit = 50, offset = 0 } = req.query;

        let sql = `
            SELECT u.id, u.name, u.email, u.phone, u.join_date, u.is_active,
                   COUNT(o.id) as total_orders,
                   COALESCE(SUM(CASE WHEN o.status != 'cancelled' THEN o.total_amount ELSE 0 END), 0) as total_spent
            FROM users u
            LEFT JOIN orders o ON u.id = o.user_id
        `;
        let params = [];

        if (search) {
            sql += ' WHERE (u.name LIKE ? OR u.email LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }

        sql += ' GROUP BY u.id ORDER BY u.join_date DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), parseInt(offset));

        const users = await db.all(sql, params);

        // Get total count
        let countSql = 'SELECT COUNT(*) as total FROM users u';
        let countParams = [];

        if (search) {
            countSql += ' WHERE (u.name LIKE ? OR u.email LIKE ?)';
            countParams.push(`%${search}%`, `%${search}%`);
        }

        const countResult = await db.get(countSql, countParams);

        res.json({
            users,
            pagination: {
                total: countResult.total,
                limit: parseInt(limit),
                offset: parseInt(offset),
                hasMore: countResult.total > parseInt(offset) + parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Users fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get user details
router.get('/users/:id', authenticateAdmin, async (req, res) => {
    try {
        const { id } = req.params;

        const user = await db.get(`
            SELECT u.*, 
                   COUNT(o.id) as total_orders,
                   COALESCE(SUM(CASE WHEN o.status != 'cancelled' THEN o.total_amount ELSE 0 END), 0) as total_spent
            FROM users u
            LEFT JOIN orders o ON u.id = o.user_id
            WHERE u.id = ?
            GROUP BY u.id
        `, [id]);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Get user's recent orders
        const recentOrders = await db.all(`
            SELECT id, total_amount, status, order_date
            FROM orders
            WHERE user_id = ?
            ORDER BY order_date DESC
            LIMIT 10
        `, [id]);

        // Get user's addresses
        const addresses = await db.all(
            'SELECT * FROM user_addresses WHERE user_id = ? ORDER BY is_default DESC',
            [id]
        );

        // Parse preferences
        user.preferences = user.preferences ? JSON.parse(user.preferences) : {};

        res.json({
            user,
            recentOrders,
            addresses
        });
    } catch (error) {
        console.error('User details fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Update user status (activate/deactivate)
router.put('/users/:id/status', authenticateAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { is_active } = req.body;

        const user = await db.get('SELECT id FROM users WHERE id = ?', [id]);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        await db.run(
            'UPDATE users SET is_active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [is_active ? 1 : 0, id]
        );

        res.json({ message: 'User status updated successfully' });
    } catch (error) {
        console.error('User status update error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get inventory report
router.get('/inventory/report', authenticateAdmin, async (req, res) => {
    try {
        const { category, low_stock_threshold = 10 } = req.query;

        let sql = 'SELECT * FROM products WHERE is_active = 1';
        let params = [];

        if (category && category !== 'all') {
            sql += ' AND category = ?';
            params.push(category);
        }

        sql += ' ORDER BY stock_quantity ASC, name ASC';

        const products = await db.all(sql, params);

        // Categorize products
        const lowStock = products.filter(p => p.stock_quantity <= parseInt(low_stock_threshold));
        const outOfStock = products.filter(p => p.stock_quantity === 0);

        // Get category-wise stock summary
        const categoryStats = await db.all(`
            SELECT category, 
                   COUNT(*) as total_products,
                   SUM(stock_quantity) as total_stock,
                   AVG(stock_quantity) as avg_stock
            FROM products 
            WHERE is_active = 1
            GROUP BY category
            ORDER BY category
        `);

        res.json({
            products,
            lowStock,
            outOfStock,
            categoryStats,
            summary: {
                totalProducts: products.length,
                lowStockCount: lowStock.length,
                outOfStockCount: outOfStock.length,
                totalStockValue: products.reduce((sum, p) => sum + (p.price * p.stock_quantity), 0)
            }
        });
    } catch (error) {
        console.error('Inventory report error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Update product stock
router.put('/inventory/:id/stock', authenticateAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { stock_quantity } = req.body;

        if (stock_quantity < 0) {
            return res.status(400).json({ error: 'Stock quantity cannot be negative' });
        }

        const product = await db.get('SELECT id FROM products WHERE id = ?', [id]);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        await db.run(
            'UPDATE products SET stock_quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [parseInt(stock_quantity), id]
        );

        res.json({ message: 'Stock updated successfully' });
    } catch (error) {
        console.error('Stock update error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get sales report
router.get('/reports/sales', authenticateAdmin, async (req, res) => {
    try {
        const { start_date, end_date, period = 'daily' } = req.query;

        let dateFilter = '';
        let params = [];

        if (start_date && end_date) {
            dateFilter = 'WHERE o.created_at BETWEEN ? AND ?';
            params.push(start_date, end_date);
        } else {
            // Default to last 30 days
            dateFilter = 'WHERE o.created_at >= datetime("now", "-30 days")';
        }

        let groupBy = '';
        let dateFormat = '';

        switch (period) {
            case 'hourly':
                dateFormat = 'strftime("%Y-%m-%d %H:00", o.created_at)';
                groupBy = 'GROUP BY strftime("%Y-%m-%d %H", o.created_at)';
                break;
            case 'daily':
                dateFormat = 'DATE(o.created_at)';
                groupBy = 'GROUP BY DATE(o.created_at)';
                break;
            case 'weekly':
                dateFormat = 'strftime("%Y-W%W", o.created_at)';
                groupBy = 'GROUP BY strftime("%Y-%W", o.created_at)';
                break;
            case 'monthly':
                dateFormat = 'strftime("%Y-%m", o.created_at)';
                groupBy = 'GROUP BY strftime("%Y-%m", o.created_at)';
                break;
            default:
                dateFormat = 'DATE(o.created_at)';
                groupBy = 'GROUP BY DATE(o.created_at)';
        }

        const salesData = await db.all(`
            SELECT ${dateFormat} as period,
                   COUNT(*) as total_orders,
                   SUM(o.total_amount) as total_revenue,
                   AVG(o.total_amount) as avg_order_value,
                   COUNT(DISTINCT o.user_id) as unique_customers
            FROM orders o
            ${dateFilter} AND o.status != 'cancelled'
            ${groupBy}
            ORDER BY period DESC
        `, params);

        // Get top products for the period
        const topProducts = await db.all(`
            SELECT p.name, p.image, SUM(oi.quantity) as total_sold, SUM(oi.quantity * oi.price) as revenue
            FROM products p
            JOIN order_items oi ON p.id = oi.product_id
            JOIN orders o ON oi.order_id = o.id
            ${dateFilter} AND o.status != 'cancelled'
            GROUP BY p.id, p.name, p.image
            ORDER BY total_sold DESC
            LIMIT 10
        `, params);

        // Get summary statistics
        const summary = await db.get(`
            SELECT COUNT(*) as total_orders,
                   SUM(total_amount) as total_revenue,
                   AVG(total_amount) as avg_order_value,
                   COUNT(DISTINCT user_id) as unique_customers
            FROM orders o
            ${dateFilter} AND status != 'cancelled'
        `, params);

        res.json({
            salesData,
            topProducts,
            summary: summary || {
                total_orders: 0,
                total_revenue: 0,
                avg_order_value: 0,
                unique_customers: 0
            }
        });
    } catch (error) {
        console.error('Sales report error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Export data (simplified version)
router.get('/export/:type', authenticateAdmin, async (req, res) => {
    try {
        const { type } = req.params;
        const { format = 'json' } = req.query;

        let data = [];
        let filename = '';

        switch (type) {
            case 'products':
                data = await db.all('SELECT * FROM products ORDER BY created_at DESC');
                filename = 'products';
                break;
            case 'orders':
                data = await db.all(`
                    SELECT o.*, u.name as customer_name, u.email as customer_email
                    FROM orders o
                    JOIN users u ON o.user_id = u.id
                    ORDER BY o.created_at DESC
                `);
                filename = 'orders';
                break;
            case 'users':
                data = await db.all('SELECT id, name, email, phone, join_date, is_active FROM users ORDER BY join_date DESC');
                filename = 'users';
                break;
            default:
                return res.status(400).json({ error: 'Invalid export type' });
        }

        if (format === 'csv') {
            // Simple CSV conversion (in a real app, use a proper CSV library)
            if (data.length === 0) {
                return res.status(404).json({ error: 'No data to export' });
            }

            const headers = Object.keys(data[0]).join(',');
            const rows = data.map(row => Object.values(row).map(val => `"${val}"`).join(','));
            const csv = [headers, ...rows].join('\n');

            res.setHeader('Content-Type', 'text/csv');
            res.setHeader('Content-Disposition', `attachment; filename="${filename}.csv"`);
            res.send(csv);
        } else {
            res.json({ data, count: data.length });
        }
    } catch (error) {
        console.error('Export error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;