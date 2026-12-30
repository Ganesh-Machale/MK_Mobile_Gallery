require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const Admin = require('../models/Admin');

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('Error: ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
    process.exit(1);
  }

  if (password === 'SET_YOUR_NEW_SECURE_PASSWORD_LOCALLY') {
    console.error(
      'Error: Please replace ADMIN_PASSWORD placeholder in server/.env with a strong local password.'
    );
    process.exit(1);
  }

  try {
    await connectDB();

    const normalizedEmail = String(email).toLowerCase().trim();
    const existing = await Admin.findOne({ email: normalizedEmail });

    if (existing) {
      console.log(`Admin account already exists for ${normalizedEmail}. Skipping creation.`);
      await mongoose.disconnect();
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    await Admin.create({
      name: 'MK Mobile Gallery Admin',
      email: normalizedEmail,
      passwordHash,
      role: 'admin',
    });

    console.log(`Administrator account created successfully for ${normalizedEmail}.`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Failed to seed admin:', err.message);
    await mongoose.disconnect().catch(() => {});
    process.exit(1);
  }
}

seedAdmin();
