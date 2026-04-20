require('dotenv').config({ path: __dirname + '/.env' });
const mongoose = require('mongoose');
const Product = require('./models/Product');

const productsToSeed = [
  // Diamonds
  { title: 'Diamond Bracelet', category: 'Bracelet', material: 'Diamond', price: 850.00, image: '/assets/diamond1.jpg' },
  { title: 'Diamond Earring', category: 'Earring', material: 'Diamond', price: 420.00, image: '/assets/diamond2.jpg' },
  { title: 'Diamond Rings', category: 'Ring', material: 'Diamond', price: 950.00, image: '/assets/diamond3.jpg' },
  { title: 'Diamond Necklace', category: 'Necklace', material: 'Diamond', price: 1500.00, image: '/assets/diamond4.jpg' },
  // Rubies
  { title: 'Ruby Bracelet', category: 'Bracelet', material: 'Gold', price: 750.00, image: '/assets/ruby1.jpg' },
  { title: 'Ruby Earring', category: 'Earring', material: 'Gold', price: 380.00, image: '/assets/ruby2.jpg' },
  { title: 'Ruby Rings', category: 'Ring', material: 'Gold', price: 850.00, image: '/assets/ruby3.jpg' },
  { title: 'Ruby Necklace', category: 'Necklace', material: 'Gold', price: 1200.00, image: '/assets/ruby4.jpg' },
  // Categories Page placeholders
  { title: 'Silver Pearl Bracelet', category: 'Bracelet', material: 'Silver', price: 450.00, image: '/assets/category1.jpg' },
  { title: 'Gold Hoop Earrings', category: 'Earring', material: 'Gold', price: 350.00, image: '/assets/category2.jpg' },
  { title: 'Silver Couple Rings', category: 'Ring', material: 'Silver', price: 800.00, image: '/assets/category3.jpg' },
];

const seedDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri || uri.includes('your_mongodb_connection_string_here')) {
      console.log('Skipping seeder, invalid MONGO_URI');
      process.exit(1);
    }

    await mongoose.connect(uri);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing products to prevent duplicates on multiple runs
    await Product.deleteMany({});
    console.log('Cleared existing products.');

    await Product.insertMany(productsToSeed);
    console.log('Successfully seeded products!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedDB();
