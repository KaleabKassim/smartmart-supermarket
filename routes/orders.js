const express = require('express');
const db = require('../database/connection');
const { authenticateToken, authenticateAdmin } = require('../middleware/auth');

const router = express.Router();

// Create new order
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { items, delivery_address, notes } = req.body;

        // Validation
        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: 'Order items are required' });
        }

        if (!delivery_address) {
            return res.status(400).json({ error: 'Delivery address is required' });
        }

        // Start transaction
        await db.beginTransaction();

        try {
            // Calculate total amount
            let totalAmount = 0;
            const orderItems = [];

            for (const item of items) {
                const product = await db.get(
                    'SELECT id, name, price, stock_quantity FROM products WHERE id = ? AND is_active = 1',
                    [item.product_id]
                );

                if (!product) {
                    throw new Error(`Product with ID ${item.product_id} not found`);
                }

                if (product.stock_quantity < item.quantity) {
                    throw new Error(`Insufficient stock for ${product.name}`);
                }

                const itemTotal = product.price * item.quantity;
                totalAmount += itemTotal;

                orderItems.push({
                    product_id: product.id,
                    quantity: item.quantity,
                    price: product.price
                });
            }

            // Add delivery fee
            const deliveryFee = 5.99;
            totalAmount += deliveryFee;

            // Create order
            const orderResult = await db.run(
                `INSERT INTO orders (user_id, total_amount, delivery_address, delivery_fee, notes) 
                 VALUES (?, ?, ?, ?, ?)`,
                [req.user.id, totalAmount, delivery_address, deliveryFee, notes || '']
            );

            const orderId = orderResult.id;

            // Insert order items
            for (const item of orderItems) {
                await db.run(
                    'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
                    [orderId, item.product_id, item.quantity, item.price]
                );

                // Update product stock
                await db.run(
                    'UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?',
                    [item.quantity, item.product_id]
                );
            }

            // Commit transaction
            await db.commit();

            // Get complete order details
            const order = await getOrderDetails(orderId);

            res.status(201).json({
                message: 'Order created successfully',
                order
            });
        } catch (error) {
            // Rollback transaction on error
            await db.rollback();
            throw error;
        }
    } catch (error) {
        console.error('Order creation error:', error);
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
});

// Get user's orders
router.get('/my-orders', authenticateToken, async (req, res) => {
    try {
        const { limit = 20, offset = 0 } = req.query;

        const orders = await db.all(
            `SELECT o.*, COUNT(oi.id) as item_count
             FROM orders o
             LEFT JOIN order_items oi ON o.id = oi.order_id
             WHERE o.user_id = ?
             GROUP BY o.id
             ORDER BY o.created_at DESC
             LIMIT ? OFFSET ?`,
            [req.user.id, parseInt(limit), parseInt(offset)]
        );

        // Get order items for each order
        for (const order of orders) {
            order.items = await db.all(
                `SELECT oi.*, p.name as product_name, p.image as product_image
                 FROM order_items oi
                 JOIN products p ON oi.product_id = p.id
                 WHERE oi.order_id = ?`,
                [order.id]
            );
        }

        const countResult = await db.get(
            'SELECT COUNT(*) as total FROM orders WHERE user_id = ?',
            [req.user.id]
        );

        res.json({
            orders,
            pagination: {
                total: countResult.total,
                limit: parseInt(limit),
                offset: parseInt(offset),
                hasMore: countResult.total > parseInt(offset) + parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Orders fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get single order details
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;

        const order = await getOrderDetails(id);

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        // Check if user owns this order
        if (order.user_id !== req.user.id) {
            return res.status(403).json({ error: 'Access denied' });
        }

        res.json({ order });
    } catch (error) {
        console.error('Order fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Cancel order (only if status is pending)
router.put('/:id/cancel', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;

        const order = await db.get(
            'SELECT id, user_id, status FROM orders WHERE id = ?',
            [id]
        );

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        // Check if user owns this order
        if (order.user_id !== req.user.id) {
            return res.status(403).json({ error: 'Access denied' });
        }

        // Check if order can be cancelled
        if (order.status !== 'pending') {
            return res.status(400).json({ error: 'Order cannot be cancelled' });
        }

        // Start transaction
        await db.beginTransaction();

        try {
            // Update order status
            await db.run(
                'UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
                ['cancelled', id]
            );

            // Restore product stock
            const orderItems = await db.all(
                'SELECT product_id, quantity FROM order_items WHERE order_id = ?',
                [id]
            );

            for (const item of orderItems) {
                await db.run(
                    'UPDATE products SET stock_quantity = stock_quantity + ? WHERE id = ?',
                    [item.quantity, item.product_id]
                );
            }

            await db.commit();

            res.json({ message: 'Order cancelled successfully' });
        } catch (error) {
            await db.rollback();
            throw error;
        }
    } catch (error) {
        console.error('Order cancellation error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Admin routes - Get all orders
router.get('/admin/all', authenticateAdmin, async (req, res) => {
    try {
        const { status, limit = 50, offset = 0 } = req.query;

        let sql = `
            SELECT o.*, u.name as customer_name, u.email as customer_email,
                   COUNT(oi.id) as item_count
            FROM orders o
            JOIN users u ON o.user_id = u.id
            LEFT JOIN order_items oi ON o.id = oi.order_id
        `;
        let params = [];

        if (status && status !== 'all') {
            sql += ' WHERE o.status = ?';
            params.push(status);
        }

        sql += ' GROUP BY o.id ORDER BY o.created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), parseInt(offset));

        const orders = await db.all(sql, params);

        // Get total count
        let countSql = 'SELECT COUNT(*) as total FROM orders o';
        let countParams = [];

        if (status && status !== 'all') {
            countSql += ' WHERE o.status = ?';
            countParams.push(status);
        }

        const countResult = await db.get(countSql, countParams);

        res.json({
            orders,
            pagination: {
                total: countResult.total,
                limit: parseInt(limit),
                offset: parseInt(offset),
                hasMore: countResult.total > parseInt(offset) + parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Admin orders fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Admin routes - Update order status
router.put('/admin/:id/status', authenticateAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        const order = await db.get('SELECT id FROM orders WHERE id = ?', [id]);
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        await db.run(
            'UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [status, id]
        );

        res.json({ message: 'Order status updated successfully' });
    } catch (error) {
        console.error('Order status update error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Helper function to get complete order details
async function getOrderDetails(orderId) {
    const order = await db.get(
        `SELECT o.*, u.name as customer_name, u.email as customer_email
         FROM orders o
         JOIN users u ON o.user_id = u.id
         WHERE o.id = ?`,
        [orderId]
    );

    if (order) {
        order.items = await db.all(
            `SELECT oi.*, p.name as product_name, p.image as product_image
             FROM order_items oi
             JOIN products p ON oi.product_id = p.id
             WHERE oi.order_id = ?`,
            [orderId]
        );
    }

    return order;
}

module.exports = router;