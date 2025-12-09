const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// @desc    Fetch all products with filters and sort
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
    try {
        const keyword = req.query.keyword
            ? {
                name: {
                    $regex: req.query.keyword,
                    $options: 'i',
                },
            }
            : {};
        
        let sort = {};
        if (req.query.sort === 'lowest') {
            sort = { price: 1 };
        } else if (req.query.sort === 'highest') {
            sort = { price: -1 };
        } else if (req.query.sort === 'toprated') {
            sort = { rating: -1 };
        }

        const category = req.query.category ? { category: req.query.category } : {};

        const products = await Product.find({ ...keyword, ...category }).sort(sort);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Public (for now)
router.post('/:id/reviews', async (req, res) => {
    const { rating, comment, name } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
        const review = {
            name,
            rating: Number(rating),
            comment,
        };

        product.reviews.push(review);

        product.numReviews = product.reviews.length;

        product.rating =
            product.reviews.reduce((acc, item) => item.rating + acc, 0) /
            product.reviews.length;

        await product.save();
        res.status(201).json({ message: 'Review added' });
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
});

module.exports = router;
