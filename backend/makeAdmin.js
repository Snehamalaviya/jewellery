require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const makeAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Create a default admin user
    const adminEmail = 'admin@patiljewellers.com';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('Admin user already exists!');
      await User.updateOne({ email: adminEmail }, { isAdmin: true });
    } else {
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);

      const newAdmin = new User({
        name: 'Admin',
        email: adminEmail,
        password: hashedPassword,
        isAdmin: true
      });
      await newAdmin.save();
      console.log('Successfully created new Admin user!');
    }

    console.log('\nAdmin Credentials:');
    console.log('─────────────────────────────────────');
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: admin123`);
    console.log('─────────────────────────────────────\n');
    
    process.exit(0);
  } catch (error) {
    console.error('Error making admin:', error);
    process.exit(1);
  }
};

makeAdmin();
