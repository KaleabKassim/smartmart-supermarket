const express = require('express');
const db = require('../database/connection');
const { authenticateAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all products (public)
router.get('/', async (req, res) => {
    try {
        const { category, search, limit = 50, offset = 0 } = req.query;
        
        let sql = 'SELECT * FROM products WHERE is_active = 1';
        let params = [];

        // Add category filter
        if (category && category !== 'all') {
            sql += ' AND category = ?';
            params.push(category);
        }

        // Add search filter
        if (search) {
            sql += ' AND (name LIKE ? OR description LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }

        // Add ordering and pagination
        sql += ' ORDER BY name ASC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), parseInt(offset));

        const products = await db.all(sql, params);

        // Get total count for pagination
        let countSql = 'SELECT COUNT(*) as total FROM products WHERE is_active = 1';
        let countParams = [];

        if (category && category !== 'all') {
            countSql += ' AND category = ?';
            countParams.push(category);
        }

        if (search) {
            countSql += ' AND (name LIKE ? OR description LIKE ?)';
            countParams.push(`%${search}%`, `%${search}%`);
        }

        const countResult = await db.get(countSql, countParams);

        res.json({
            products,
            pagination: {
                total: countResult.total,
                limit: parseInt(limit),
                offset: parseInt(offset),
                hasMore: countResult.total > parseInt(offset) + parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Products fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get single product (public)
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const product = await db.get(
            'SELECT * FROM products WHERE id = ? AND is_active = 1',
            [id]
        );

        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        res.json({ product });
    } catch (error) {
        console.error('Product fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get product categories (public)
router.get('/categories/list', async (req, res) => {
    try {
        const categories = await db.all(
            'SELECT DISTINCT category FROM products WHERE is_active = 1 ORDER BY category'
        );

        res.json({ categories: categories.map(c => c.category) });
    } catch (error) {
        console.error('Categories fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Admin routes - Create product
router.post('/', authenticateAdmin, async (req, res) => {
    try {
        const { name, category, price, image, description, stock_quantity } = req.body;

        // Validation
        if (!name || !category || !price || !image) {
            return res.status(400).json({ error: 'Name, category, price, and image are required' });
        }

        if (price <= 0) {
            return res.status(400).json({ error: 'Price must be greater than 0' });
        }

        const result = await db.run(
            `INSERT INTO products (name, category, price, image, description, stock_quantity) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [name, category, parseFloat(price), image, description || '', stock_quantity || 100]
        );

        const product = await db.get('SELECT * FROM products WHERE id = ?', [result.id]);

        res.status(201).json({
            message: 'Product created successfully',
            product
        });
    } catch (error) {
        console.error('Product creation error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Admin routes - Update product
router.put('/:id', authenticateAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { name, category, price, image, description, stock_quantity, is_active } = req.body;

        // Check if product exists
        const existingProduct = await db.get('SELECT id FROM products WHERE id = ?', [id]);
        if (!existingProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Validation
        if (price && price <= 0) {
            return res.status(400).json({ error: 'Price must be greater than 0' });
        }

        // Build update query dynamically
        const updates = [];
        const params = [];

        if (name) {
            updates.push('name = ?');
            params.push(name);
        }
        if (category) {
            updates.push('category = ?');
            params.push(category);
        }
        if (price) {
            updates.push('price = ?');
            params.push(parseFloat(price));
        }
        if (image) {
            updates.push('image = ?');
            params.push(image);
        }
        if (description !== undefined) {
            updates.push('description = ?');
            params.push(description);
        }
        if (stock_quantity !== undefined) {
            updates.push('stock_quantity = ?');
            params.push(parseInt(stock_quantity));
        }
        if (is_active !== undefined) {
            updates.push('is_active = ?');
            params.push(is_active ? 1 : 0);
        }

        if (updates.length === 0) {
            return res.status(400).json({ error: 'No fields to update' });
        }

        updates.push('updated_at = CURRENT_TIMESTAMP');
        params.push(id);

        await db.run(
            `UPDATE products SET ${updates.join(', ')} WHERE id = ?`,
            params
        );

        const product = await db.get('SELECT * FROM products WHERE id = ?', [id]);

        res.json({
            message: 'Product updated successfully',
            product
        });
    } catch (error) {
        console.error('Product update error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Admin routes - Delete product (soft delete)
router.delete('/:id', authenticateAdmin, async (req, res) => {
    try {
        const { id } = req.params;

        // Check if product exists
        const existingProduct = await db.get('SELECT id FROM products WHERE id = ?', [id]);
        if (!existingProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Soft delete by setting is_active to false
        await db.run(
            'UPDATE products SET is_active = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [id]
        );

        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Product deletion error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Admin routes - Get all products (including inactive)
router.get('/admin/all', authenticateAdmin, async (req, res) => {
    try {
        const { limit = 100, offset = 0 } = req.query;

        const products = await db.all(
            'SELECT * FROM products ORDER BY created_at DESC LIMIT ? OFFSET ?',
            [parseInt(limit), parseInt(offset)]
        );

        const countResult = await db.get('SELECT COUNT(*) as total FROM products');

        res.json({
            products,
            pagination: {
                total: countResult.total,
                limit: parseInt(limit),
                offset: parseInt(offset),
                hasMore: countResult.total > parseInt(offset) + parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Admin products fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;