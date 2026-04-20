const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Wishlist = require('../models/Wishlist');
const Order = require('../models/Order');
const Category = require('../models/Category');
const Review = require('../models/Review');
const User = require('../models/User');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const { sendOrderConfirmation } = require('../utils/emailService');

// Initialize Razorpay
let razorpay;
try {
  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
} catch (err) {
  console.log("Razorpay not fully initialized yet.");
}

// --- PRODUCTS & CATEGORIES ---
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ quantity: { $gt: 0 } });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products' });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching categories' });
  }
};

exports.searchProducts = async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) return res.json([]);
    
    const products = await Product.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } },
        { material: { $regex: query, $options: 'i' } }
      ]
    }).limit(5);
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error searching products' });
  }
};

// --- REVIEWS ---
exports.getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.id, isCustomDesign: false })
      .populate('user', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product reviews' });
  }
};

exports.getCustomDesignReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ isCustomDesign: true })
      .populate('user', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching custom design reviews' });
  }
};

exports.addReview = async (req, res) => {
  try {
    const { productId, isCustomDesign, rating, comment } = req.body;
    const userId = req.user.id;

    if (!isCustomDesign) {
      // Check if user has purchased the product
      const hasPurchased = await Order.findOne({
        user: userId,
        status: 'Delivered',
        'items.product': productId
      });

      if (!hasPurchased) {
        return res.status(403).json({ message: 'You must purchase and receive this product before reviewing it.' });
      }

      // Check if user already reviewed it
      const existingReview = await Review.findOne({ user: userId, product: productId });
      if (existingReview) {
        return res.status(400).json({ message: 'You have already reviewed this product.' });
      }
    }

    const review = new Review({
      user: userId,
      product: productId || null,
      isCustomDesign: isCustomDesign || false,
      rating,
      comment
    });

    await review.save();
    
    // Return the populated review so the frontend can display the user name
    const populatedReview = await Review.findById(review._id).populate('user', 'name');
    res.status(201).json(populatedReview);

  } catch (error) {
    console.error('Add review error:', error);
    res.status(500).json({ message: 'Error submitting review' });
  }
};

// --- CART ---
exports.getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cart' });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ user: req.user.id });
    
    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
    if (itemIndex > -1) {
      // Product exists in cart, update quantity
      cart.items[itemIndex].quantity += quantity || 1;
    } else {
      // Add new product
      cart.items.push({ product: productId, quantity: quantity || 1 });
    }

    await cart.save();
    const updatedCart = await Cart.findById(cart._id).populate('items.product');
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: 'Error adding to cart' });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ user: req.user.id });
    
    if (cart) {
      const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
      if (itemIndex > -1) {
        cart.items[itemIndex].quantity = quantity;
        await cart.save();
      }
    }
    const updatedCart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: 'Error updating cart' });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    let cart = await Cart.findOne({ user: req.user.id });
    
    if (cart) {
      cart.items = cart.items.filter(item => item.product.toString() !== productId);
      await cart.save();
    }
    const updatedCart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: 'Error removing from cart' });
  }
};

// --- WISHLIST ---
exports.getWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user.id }).populate('products');
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user.id, products: [] });
    }
    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching wishlist' });
  }
};

exports.toggleWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    let wishlist = await Wishlist.findOne({ user: req.user.id });
    
    if (!wishlist) {
      wishlist = new Wishlist({ user: req.user.id, products: [] });
    }

    const index = wishlist.products.indexOf(productId);
    if (index > -1) {
      wishlist.products.splice(index, 1); // remove
    } else {
      wishlist.products.push(productId); // add
    }

    await wishlist.save();
    const updatedWishlist = await Wishlist.findById(wishlist._id).populate('products');
    res.json(updatedWishlist);
  } catch (error) {
    res.status(500).json({ message: 'Error toggling wishlist' });
  }
};

// --- ORDERS ---
exports.placeOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;
    
    // Get cart items
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let subtotal = 0;
    const orderItems = cart.items.map(item => {
      subtotal += item.product.price * item.quantity;
      return {
        product: item.product._id,
        quantity: item.quantity,
        priceAtPurchase: item.product.price
      };
    });

    const tax = subtotal * 0.05; // 5% tax
    const total = subtotal + tax;

    const newOrder = new Order({
      user: req.user.id,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      subtotal,
      tax,
      total,
      status: 'Processing'
    });

    const savedOrder = await newOrder.save();

    // Decrement product quantities
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { quantity: -item.quantity }
      });
    }

    // Clear cart
    cart.items = [];
    await cart.save();

    res.status(201).json(savedOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error placing order' });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // Make sure the user requesting is the owner of the order
    if (order.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to view this order' });
    }
    
    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ message: 'Error fetching order details' });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('items.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching user orders:', error);
    res.status(500).json({ message: 'Error fetching orders' });
  }
};

// --- RAZORPAY ---
exports.createRazorpayOrder = async (req, res) => {
  try {
    if (!razorpay) {
      return res.status(500).json({ message: 'Razorpay is not configured on the server.' });
    }

    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let subtotal = 0;
    cart.items.forEach(item => {
      subtotal += item.product.price * item.quantity;
    });

    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    // Razorpay amount is in smallest currency unit (paise/cents). Multiple by 100
    const amountInCents = Math.round(total * 100);

    const options = {
      amount: amountInCents,
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    
    res.json({ ...order, key_id: process.env.RAZORPAY_KEY_ID });
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({ 
      message: 'Could not generate Razorpay order: ' + (error.error?.description || error.message || JSON.stringify(error))
    });
  }
};

exports.verifyRazorpayPayment = async (req, res) => {
  try {
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature,
      shippingAddress 
    } = req.body;

    // Verify signature
    const secret = process.env.RAZORPAY_KEY_SECRET ? process.env.RAZORPAY_KEY_SECRET.trim() : "";
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(body.toString())
      .digest("hex");

    const isAuthentic = expectedSignature === razorpay_signature;

    if (!isAuthentic) {
      console.error("Signature mismatch! Expected:", expectedSignature, "Got:", razorpay_signature);
      return res.status(400).json({ message: 'Payment verification failed due to signature mismatch.' });
    }

    // Payment is verified! Now create the actual DB order.
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    
    let subtotal = 0;
    const orderItems = cart.items.map(item => {
      subtotal += item.product.price * item.quantity;
      return {
        product: item.product._id,
        quantity: item.quantity,
        priceAtPurchase: item.product.price
      };
    });

    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    const newOrder = new Order({
      user: req.user.id,
      items: orderItems,
      shippingAddress,
      paymentMethod: 'Razorpay',
      subtotal,
      tax,
      total,
      status: 'Processing'
    });

    const savedOrder = await newOrder.save();

    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { quantity: -item.quantity }
      });
    }

    cart.items = [];
    await cart.save();

    // Send email asynchronously
    const user = await User.findById(req.user.id);
    if (user) {
      sendOrderConfirmation(user.email, user.name, savedOrder._id, savedOrder.total);
    }

    res.status(200).json(savedOrder);
  } catch (error) {
    console.error('Error verifying Razorpay payment:', error);
    res.status(500).json({ message: 'Payment verification error' });
  }
};
