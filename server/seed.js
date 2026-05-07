import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDatabase } from './index.js';
import { User } from './models/User.js';

dotenv.config();

const demoUser = {
  username: 'testuser',
  password: '123456',
  mobile: '9876543210',
};

async function seed() {
  await connectDatabase();

  const existingUser = await User.findOne({ username: demoUser.username }).lean();

  if (!existingUser) {
    await User.create(demoUser);
    console.log('Created local demo user.');
  } else {
    console.log('Demo user already exists.');
  }

  console.log(`Database: ${mongoose.connection.name}`);
  console.log(`Login username: ${demoUser.username}`);
  console.log(`Login password: ${demoUser.password}`);
  console.log(`Login mobile: ${demoUser.mobile}`);

  await mongoose.connection.close();
}

seed().catch(async (error) => {
  console.error(error.message);

  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }

  process.exit(1);
});