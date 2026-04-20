require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');

const categories = [
  {
    name: 'Necklace',
    description: 'Adorn your neckline with our premium necklaces, featuring intricate pendants and timeless pearls.',
    image: '/assets/hero_necklace_1776482674005.png'
  },
  {
    name: 'Rings',
    description: 'Discover our exquisite collection of handcrafted rings, from stunning diamond solitaires to elegant gold bands.',
    image: '/assets/slider_ring.png'
  },
  {
    name: 'Bracelets',
    description: 'Wrap your wrist in luxury with our stunning bracelets, crafted with the finest metals and gemstones.',
    image: '/assets/placeholder-category.jpg'
  },
  {
    name: 'Pendants',
    description: 'Express your personal style with our unique and elegant pendants, designed to capture attention.',
    image: '/assets/placeholder-category.jpg'
  },
  {
    name: 'Bangles',
    description: 'Embrace tradition and modern elegance with our intricately designed luxury bangles.',
    image: '/assets/placeholder-category.jpg'
  }
];

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Category.deleteMany({});
    console.log('Cleared existing categories');

    const result = await Category.insertMany(categories);
    console.log(`Successfully added ${result.length} categories!`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
};

seedCategories();
