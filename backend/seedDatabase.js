require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Models
const Category = require('./models/Category');
const Product = require('./models/Product');
const User = require('./models/User');
const Promotion = require('./models/Promotion');
const Order = require('./models/Order');
const Review = require('./models/Review');

const MONGODB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jewellery';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Category.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Promotion.deleteMany();
    await Order.deleteMany();
    await Review.deleteMany();
    console.log('Cleared existing data');

    // 1. Seed Promotions
    const promotions = await Promotion.insertMany([
      { code: 'WELCOME10', discount: '10%', status: 'Active', usage: 45 },
      { code: 'LUXURY2026', discount: '20%', status: 'Active', usage: 12 },
      { code: 'SUMMERVIBES', discount: '15%', status: 'Expired', usage: 128 },
      { code: 'GOLD5K', discount: '₹5000', status: 'Active', usage: 3 }
    ]);
    console.log('Seeded Promotions');

    // 2. Seed Users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    const userHashedPassword = await bcrypt.hash('password123', salt);

    await User.insertMany([
      { name: 'Admin User', email: 'admin@sayadan.com', password: hashedPassword, isAdmin: true },
      { name: 'Mansi Parsaniya', email: 'mansi@example.com', password: userHashedPassword, isAdmin: false },
      { name: 'John Doe', email: 'john@example.com', password: userHashedPassword, isAdmin: false }
    ]);
    console.log('Seeded Users');

    // 3. Seed Categories
    const categories = await Category.insertMany([
      { name: 'Necklaces', description: 'Adorn your neckline with our premium necklaces.', image: '/assets/categories/necklace.jpg' },
      { name: 'Rings', description: 'Discover our exquisite collection of handcrafted rings.', image: '/assets/slider_ring.png' },
      { name: 'Bracelets', description: 'Wrap your wrist in luxury with our stunning bracelets.', image: '/assets/categories/bracelet.jpg' },
      { name: 'Earrings', description: 'Elegant earrings that capture the light perfectly.', image: '/assets/categories/earrings.jpg' },
      { name: 'Wedding Collection', description: 'Bridal sets for your special day.', image: '/assets/categories/wedding.jpg' }
    ]);
    console.log('Seeded Categories');

    // 4. Seed Products (12 Luxury Products)
    const products = [
      {
        title: 'Emerald Cut Diamond Ring',
        description: 'A breathtaking 2-carat emerald cut diamond set in an 18k white gold band.',
        price: 150000,
        material: '18k White Gold, Diamond',
        category: 'Rings',
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&q=80&w=800',
        quantity: 5
      },
      {
        title: 'Sapphire Halo Stud Earrings',
        description: 'Deep blue Ceylon sapphires surrounded by a brilliant diamond halo.',
        price: 85000,
        material: 'Platinum, Sapphire, Diamond',
        category: 'Earrings',
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
        quantity: 12
      },
      {
        title: 'Classic Tennis Bracelet',
        description: 'A timeless tennis bracelet featuring 3 carats of round brilliant diamonds.',
        price: 210000,
        material: '18k Yellow Gold, Diamond',
        category: 'Bracelets',
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
        quantity: 3
      },
      {
        title: 'Pearl Drop Necklace',
        description: 'A perfectly spherical South Sea pearl elegantly dropping from a diamond-accented chain.',
        price: 65000,
        material: '18k Rose Gold, Pearl, Diamond',
        category: 'Necklaces',
        image: 'https://images.unsplash.com/photo-1599643478514-4a4e51119c36?auto=format&fit=crop&q=80&w=800',
        quantity: 8
      },
      {
        title: 'Vintage Ruby Engagement Ring',
        description: 'An antique-inspired ring featuring a blood-red ruby center stone.',
        price: 125000,
        material: '18k Yellow Gold, Ruby',
        category: 'Rings',
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&q=80&w=800',
        quantity: 2
      },
      {
        title: 'Bridal Diamond Set',
        description: 'The ultimate wedding collection featuring matching necklace, earrings, and bracelet.',
        price: 850000,
        material: 'Platinum, Diamond',
        category: 'Wedding Collection',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
        quantity: 1
      },
      {
        title: 'Gold Chain Link Bracelet',
        description: 'A modern, heavy 18k solid gold chain bracelet for everyday luxury.',
        price: 95000,
        material: '18k Yellow Gold',
        category: 'Bracelets',
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
        quantity: 15
      },
      {
        title: 'Diamond Chandelier Earrings',
        description: 'Dramatic drop earrings cascading with over 5 carats of mixed-cut diamonds.',
        price: 320000,
        material: '18k White Gold, Diamond',
        category: 'Earrings',
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
        quantity: 4
      },
      {
        title: 'Solitaire Pendant',
        description: 'A minimalist masterpiece featuring a single 1-carat flawless diamond.',
        price: 180000,
        material: 'Platinum, Diamond',
        category: 'Necklaces',
        image: 'https://images.unsplash.com/photo-1599643478514-4a4e51119c36?auto=format&fit=crop&q=80&w=800',
        quantity: 6
      },
      {
        title: 'Rose Gold Eternity Band',
        description: 'A delicate band encircled completely with pink diamonds.',
        price: 110000,
        material: '18k Rose Gold, Pink Diamond',
        category: 'Rings',
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&q=80&w=800',
        quantity: 10
      },
      {
        title: 'Kundan Bridal Choker',
        description: 'A traditional Indian bridal choker made with uncut diamonds and pure gold.',
        price: 450000,
        material: '22k Gold, Polki, Emerald',
        category: 'Wedding Collection',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
        quantity: 2
      },
      {
        title: 'Amethyst Cuff Bracelet',
        description: 'A bold statement piece featuring a massive raw amethyst set in hammered gold.',
        price: 55000,
        material: '14k Yellow Gold, Amethyst',
        category: 'Bracelets',
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
        quantity: 5
      }
    ];

    const insertedProducts = await Product.insertMany(products);
    console.log('Seeded Products');

    // 5. Seed Orders
    const adminUser = await User.findOne({ email: 'admin@sayadan.com' });
    const normalUser = await User.findOne({ email: 'mansi@example.com' });

    const orders = [
      {
        user: normalUser._id,
        items: [
          {
            product: insertedProducts[0]._id,
            quantity: 1,
            priceAtPurchase: insertedProducts[0].price
          }
        ],
        shippingAddress: {
          fullName: 'Mansi Parsaniya',
          address: '123 Luxury Avenue',
          city: 'Mumbai',
          zipCode: '400001',
          country: 'India'
        },
        paymentMethod: 'Razorpay',
        subtotal: insertedProducts[0].price,
        tax: insertedProducts[0].price * 0.05,
        total: insertedProducts[0].price * 1.05,
        status: 'Delivered'
      },
      {
        user: normalUser._id,
        items: [
          {
            product: insertedProducts[2]._id,
            quantity: 2,
            priceAtPurchase: insertedProducts[2].price
          }
        ],
        shippingAddress: {
          fullName: 'Mansi Parsaniya',
          address: '123 Luxury Avenue',
          city: 'Mumbai',
          zipCode: '400001',
          country: 'India'
        },
        paymentMethod: 'Cash on Delivery',
        subtotal: insertedProducts[2].price * 2,
        tax: (insertedProducts[2].price * 2) * 0.05,
        total: (insertedProducts[2].price * 2) * 1.05,
        status: 'Processing'
      }
    ];

    await Order.insertMany(orders);
    console.log('Seeded Orders');

    // 6. Seed Reviews (Product Reviews + Custom Design Testimonials)
    const reviews = [
      // Product Reviews
      {
        user: normalUser._id,
        product: insertedProducts[0]._id, // Emerald Cut Diamond Ring (user bought this in the order above)
        isCustomDesign: false,
        rating: 5,
        comment: "Absolutely stunning ring! The emerald cut is flawless and it shines beautifully in the light. Worth every penny."
      },
      {
        user: normalUser._id,
        product: insertedProducts[2]._id, // Classic Tennis Bracelet (user bought this)
        isCustomDesign: false,
        rating: 4,
        comment: "Very elegant and classic. The clasp is slightly tricky to use with one hand, but the diamonds are brilliant."
      },
      // We'll add some from John Doe (even if we didn't mock his order here, we can seed the review directly for UI purposes)
      {
        user: (await User.findOne({ email: 'john@example.com' }))._id,
        product: insertedProducts[0]._id,
        isCustomDesign: false,
        rating: 5,
        comment: "Bought this for my anniversary. My wife was speechless. Exceptional quality and craftsmanship."
      },
      {
        user: (await User.findOne({ email: 'john@example.com' }))._id,
        product: insertedProducts[1]._id,
        isCustomDesign: false,
        rating: 5,
        comment: "The sapphire color is deep and vibrant. Very happy with this purchase."
      },
      {
        user: normalUser._id,
        product: insertedProducts[3]._id,
        isCustomDesign: false,
        rating: 5,
        comment: "A beautiful everyday piece. The pearl is perfectly round."
      },
      {
        user: adminUser._id,
        product: insertedProducts[5]._id,
        isCustomDesign: false,
        rating: 5,
        comment: "A masterpiece collection. Highly recommend for weddings."
      },

      // Custom Design Testimonials
      {
        user: normalUser._id,
        isCustomDesign: true,
        rating: 5,
        comment: "Sayadan created a custom engagement ring from my sketches. They perfectly captured the vintage aesthetic I wanted. The 3D rendering process was incredibly helpful!"
      },
      {
        user: (await User.findOne({ email: 'john@example.com' }))._id,
        isCustomDesign: true,
        rating: 5,
        comment: "I inherited my grandmother's diamonds and wanted them reset into a modern pendant. The artisans here treated the heirloom stones with such respect and the final result is breathtaking."
      },
      {
        user: normalUser._id,
        isCustomDesign: true,
        rating: 5,
        comment: "The bespoke process was smooth and luxurious. They sourced an incredibly rare Alexandrite for me and crafted a one-of-a-kind men's signet ring. 10/10 experience."
      },
      {
        user: adminUser._id,
        isCustomDesign: true,
        rating: 4,
        comment: "Very professional team. They listened to all my requirements for a custom anniversary bracelet and delivered it right on time."
      }
    ];

    await Review.insertMany(reviews);
    console.log('Seeded Reviews');

    console.log('Database successfully seeded!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
