const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
}, {
    timestamps: true
});

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true, default: '' }, // Made description optionalish to avoid breaking old data if they missed it, though standard requires it.
    price: { type: Number, required: true, default: 0 },
    image: { type: String, required: true },
    category: { type: String, required: true },
    countInStock: { type: Number, required: true, default: 0 },
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
    reviews: [reviewSchema],
}, {
    timestamps: true
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
