const express = require('express');
const db = require('../database/connection');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get user addresses
router.get('/addresses', authenticateToken, async (req, res) => {
    try {
        const addresses = await db.all(
            'SELECT * FROM user_addresses WHERE user_id = ? ORDER BY is_default DESC, created_at DESC',
            [req.user.id]
        );

        res.json({ addresses });
    } catch (error) {
        console.error('Addresses fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Add new address
router.post('/addresses', authenticateToken, async (req, res) => {
    try {
        const { address_line1, address_line2, city, state, zip_code, country, is_default } = req.body;

        // Validation
        if (!address_line1 || !city || !state || !zip_code) {
            return res.status(400).json({ error: 'Address line 1, city, state, and zip code are required' });
        }

        // Start transaction
        await db.beginTransaction();

        try {
            // If this is set as default, unset other default addresses
            if (is_default) {
                await db.run(
                    'UPDATE user_addresses SET is_default = 0 WHERE user_id = ?',
                    [req.user.id]
                );
            }

            // Insert new address
            const result = await db.run(
                `INSERT INTO user_addresses 
                 (user_id, address_line1, address_line2, city, state, zip_code, country, is_default) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [req.user.id, address_line1, address_line2 || '', city, state, zip_code, country || 'USA', is_default ? 1 : 0]
            );

            await db.commit();

            const address = await db.get('SELECT * FROM user_addresses WHERE id = ?', [result.id]);

            res.status(201).json({
                message: 'Address added successfully',
                address
            });
        } catch (error) {
            await db.rollback();
            throw error;
        }
    } catch (error) {
        console.error('Address creation error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Update address
router.put('/addresses/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { address_line1, address_line2, city, state, zip_code, country, is_default } = req.body;

        // Check if address belongs to user
        const existingAddress = await db.get(
            'SELECT id FROM user_addresses WHERE id = ? AND user_id = ?',
            [id, req.user.id]
        );

        if (!existingAddress) {
            return res.status(404).json({ error: 'Address not found' });
        }

        // Start transaction
        await db.beginTransaction();

        try {
            // If this is set as default, unset other default addresses
            if (is_default) {
                await db.run(
                    'UPDATE user_addresses SET is_default = 0 WHERE user_id = ? AND id != ?',
                    [req.user.id, id]
                );
            }

            // Build update query dynamically
            const updates = [];
            const params = [];

            if (address_line1) {
                updates.push('address_line1 = ?');
                params.push(address_line1);
            }
            if (address_line2 !== undefined) {
                updates.push('address_line2 = ?');
                params.push(address_line2);
            }
            if (city) {
                updates.push('city = ?');
                params.push(city);
            }
            if (state) {
                updates.push('state = ?');
                params.push(state);
            }
            if (zip_code) {
                updates.push('zip_code = ?');
                params.push(zip_code);
            }
            if (country) {
                updates.push('country = ?');
                params.push(country);
            }
            if (is_default !== undefined) {
                updates.push('is_default = ?');
                params.push(is_default ? 1 : 0);
            }

            if (updates.length === 0) {
                return res.status(400).json({ error: 'No fields to update' });
            }

            updates.push('updated_at = CURRENT_TIMESTAMP');
            params.push(id);

            await db.run(
                `UPDATE user_addresses SET ${updates.join(', ')} WHERE id = ?`,
                params
            );

            await db.commit();

            const address = await db.get('SELECT * FROM user_addresses WHERE id = ?', [id]);

            res.json({
                message: 'Address updated successfully',
                address
            });
        } catch (error) {
            await db.rollback();
            throw error;
        }
    } catch (error) {
        console.error('Address update error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Delete address
router.delete('/addresses/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;

        // Check if address belongs to user
        const existingAddress = await db.get(
            'SELECT id FROM user_addresses WHERE id = ? AND user_id = ?',
            [id, req.user.id]
        );

        if (!existingAddress) {
            return res.status(404).json({ error: 'Address not found' });
        }

        await db.run('DELETE FROM user_addresses WHERE id = ?', [id]);

        res.json({ message: 'Address deleted successfully' });
    } catch (error) {
        console.error('Address deletion error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get user cart
router.get('/cart', authenticateToken, async (req, res) => {
    try {
        const cartItems = await db.all(
            `SELECT ci.*, p.name, p.price, p.image, p.stock_quantity
             FROM cart_items ci
             JOIN products p ON ci.product_id = p.id
             WHERE ci.user_id = ? AND p.is_active = 1
             ORDER BY ci.created_at DESC`,
            [req.user.id]
        );

        // Calculate totals
        const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const deliveryFee = 5.99;
        const total = subtotal + deliveryFee;

        res.json({
            items: cartItems,
            summary: {
                subtotal: subtotal.toFixed(2),
                deliveryFee: deliveryFee.toFixed(2),
                total: total.toFixed(2),
                itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0)
            }
        });
    } catch (error) {
        console.error('Cart fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Add item to cart
router.post('/cart', authenticateToken, async (req, res) => {
    try {
        const { product_id, quantity = 1 } = req.body;

        // Validation
        if (!product_id || quantity <= 0) {
            return res.status(400).json({ error: 'Valid product ID and quantity are required' });
        }

        // Check if product exists and is active
        const product = await db.get(
            'SELECT id, name, price, stock_quantity FROM products WHERE id = ? AND is_active = 1',
            [product_id]
        );

        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Check stock availability
        const existingCartItem = await db.get(
            'SELECT quantity FROM cart_items WHERE user_id = ? AND product_id = ?',
            [req.user.id, product_id]
        );

        const totalQuantity = (existingCartItem ? existingCartItem.quantity : 0) + quantity;

        if (totalQuantity > product.stock_quantity) {
            return res.status(400).json({ error: 'Insufficient stock available' });
        }

        // Add or update cart item
        if (existingCartItem) {
            await db.run(
                'UPDATE cart_items SET quantity = quantity + ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?',
                [quantity, req.user.id, product_id]
            );
        } else {
            await db.run(
                'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)',
                [req.user.id, product_id, quantity]
            );
        }

        res.json({ message: 'Item added to cart successfully' });
    } catch (error) {
        console.error('Cart add error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Update cart item quantity
router.put('/cart/:product_id', authenticateToken, async (req, res) => {
    try {
        const { product_id } = req.params;
        const { quantity } = req.body;

        // Validation
        if (quantity <= 0) {
            return res.status(400).json({ error: 'Quantity must be greater than 0' });
        }

        // Check if cart item exists
        const cartItem = await db.get(
            'SELECT id FROM cart_items WHERE user_id = ? AND product_id = ?',
            [req.user.id, product_id]
        );

        if (!cartItem) {
            return res.status(404).json({ error: 'Cart item not found' });
        }

        // Check stock availability
        const product = await db.get(
            'SELECT stock_quantity FROM products WHERE id = ? AND is_active = 1',
            [product_id]
        );

        if (!product || quantity > product.stock_quantity) {
            return res.status(400).json({ error: 'Insufficient stock available' });
        }

        // Update quantity
        await db.run(
            'UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?',
            [quantity, req.user.id, product_id]
        );

        res.json({ message: 'Cart item updated successfully' });
    } catch (error) {
        console.error('Cart update error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Remove item from cart
router.delete('/cart/:product_id', authenticateToken, async (req, res) => {
    try {
        const { product_id } = req.params;

        const result = await db.run(
            'DELETE FROM cart_items WHERE user_id = ? AND product_id = ?',
            [req.user.id, product_id]
        );

        if (result.changes === 0) {
            return res.status(404).json({ error: 'Cart item not found' });
        }

        res.json({ message: 'Item removed from cart successfully' });
    } catch (error) {
        console.error('Cart remove error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Clear entire cart
router.delete('/cart', authenticateToken, async (req, res) => {
    try {
        await db.run('DELETE FROM cart_items WHERE user_id = ?', [req.user.id]);

        res.json({ message: 'Cart cleared successfully' });
    } catch (error) {
        console.error('Cart clear error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;