const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const Category = require('../models/Category');
const Promotion = require('../models/Promotion');

exports.getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();
    
    const pendingOrders = await Order.countDocuments({ status: { $in: ['Pending', 'Processing'] } });
    const completedOrders = await Order.countDocuments({ status: 'Delivered' });
    
    const orders = await Order.find();
    const totalSales = orders.reduce((acc, order) => acc + order.total, 0);

    const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5).populate('user', 'name email');

    res.json({
      totalProducts,
      totalOrders,
      totalUsers,
      totalSales,
      pendingOrders,
      completedOrders,
      recentOrders
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching dashboard stats' });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const orders = await Order.find().populate('items.product');
    const revenueByDateMap = {};
    const categorySalesMap = {};

    orders.forEach(order => {
      const date = order.createdAt.toISOString().split('T')[0];
      revenueByDateMap[date] = (revenueByDateMap[date] || 0) + order.total;

      order.items.forEach(item => {
        if (item.product && item.product.category) {
          const cat = item.product.category;
          categorySalesMap[cat] = (categorySalesMap[cat] || 0) + item.quantity;
        }
      });
    });

    const revenueData = Object.keys(revenueByDateMap).map(date => ({
      date,
      revenue: revenueByDateMap[date]
    })).sort((a, b) => new Date(a.date) - new Date(b.date));

    const categoryData = Object.keys(categorySalesMap).map(name => ({
      name,
      value: categorySalesMap[name]
    }));

    res.json({
      revenueData,
      categoryData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching analytics' });
  }
};

// --- PRODUCTS ---
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products' });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { title, category, material, price, quantity, image, description } = req.body;
    
    const newProduct = new Product({
      title,
      category,
      material,
      price,
      quantity,
      image,
      description
    });
    
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error creating product' });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, material, price, quantity, image, description } = req.body;
    
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { title, category, material, price, quantity, image, description },
      { new: true }
    );
    
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error updating product' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);
    
    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product' });
  }
};

// --- ORDERS ---
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).populate('user', 'name email');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate('user', 'name email');
    
    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error updating order status' });
  }
};

// --- USERS ---
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users' });
  }
};

exports.toggleUserBlock = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    if (user.isAdmin) {
      return res.status(400).json({ message: 'Cannot block an admin' });
    }
    
    user.isBlocked = !user.isBlocked;
    await user.save();
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error updating user status' });
  }
};

// --- CATEGORIES ---
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching categories' });
  }
};

exports.createCategory = async (req, res) => {
  try {
    const { name, description, image } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res.status(400).json({ message: 'Category already exists' });
    }
    
    const newCategory = new Category({ name, description, image });
    const savedCategory = await newCategory.save();
    
    res.status(201).json(savedCategory);
  } catch (error) {
    res.status(500).json({ message: 'Error creating category' });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, image } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { name, description, image },
      { new: true }
    );
    
    if (!updatedCategory) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    res.json(updatedCategory);
  } catch (error) {
    res.status(500).json({ message: 'Error updating category' });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCategory = await Category.findByIdAndDelete(id);
    
    if (!deletedCategory) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting category' });
  }
};

// --- PROMOTIONS ---
exports.getPromotions = async (req, res) => {
  try {
    const promotions = await Promotion.find().sort({ createdAt: -1 });
    res.json(promotions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching promotions' });
  }
};

exports.createPromotion = async (req, res) => {
  try {
    const { code, discount, status } = req.body;
    
    if (!code || !discount) {
      return res.status(400).json({ message: 'Code and discount are required' });
    }

    const existingPromo = await Promotion.findOne({ code });
    if (existingPromo) {
      return res.status(400).json({ message: 'Promotion code already exists' });
    }
    
    const newPromotion = new Promotion({ code, discount, status });
    const savedPromotion = await newPromotion.save();
    
    res.status(201).json(savedPromotion);
  } catch (error) {
    res.status(500).json({ message: 'Error creating promotion' });
  }
};

exports.updatePromotion = async (req, res) => {
  try {
    const { id } = req.params;
    const { code, discount, status } = req.body;
    
    const updatedPromotion = await Promotion.findByIdAndUpdate(
      id,
      { code, discount, status },
      { new: true }
    );
    
    if (!updatedPromotion) {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    res.json(updatedPromotion);
  } catch (error) {
    res.status(500).json({ message: 'Error updating promotion' });
  }
};

exports.deletePromotion = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPromotion = await Promotion.findByIdAndDelete(id);
    
    if (!deletedPromotion) {
      return res.status(404).json({ message: 'Promotion not found' });
    }
    
    res.json({ message: 'Promotion deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting promotion' });
  }
};
