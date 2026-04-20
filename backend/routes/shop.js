const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const shopController = require('../controllers/shopController');

// Public route
router.get('/products', shopController.getProducts);
router.get('/categories', shopController.getCategories);
router.get('/search', shopController.searchProducts);
router.get('/reviews/product/:id', shopController.getProductReviews);
router.get('/reviews/custom-design', shopController.getCustomDesignReviews);

// Protected routes
router.get('/cart', authMiddleware, shopController.getCart);
router.post('/cart', authMiddleware, shopController.addToCart);
router.put('/cart', authMiddleware, shopController.updateCartItem);
router.delete('/cart/:productId', authMiddleware, shopController.removeFromCart);

router.get('/wishlist', authMiddleware, shopController.getWishlist);
router.post('/wishlist', authMiddleware, shopController.toggleWishlist);

router.post('/order', authMiddleware, shopController.placeOrder);
router.get('/orders', authMiddleware, shopController.getUserOrders);
router.get('/order/:id', authMiddleware, shopController.getOrderById);

// Review routes
router.post('/reviews', authMiddleware, shopController.addReview);

// Razorpay routes
router.post('/razorpay/order', authMiddleware, shopController.createRazorpayOrder);
router.post('/razorpay/verify', authMiddleware, shopController.verifyRazorpayPayment);

module.exports = router;
