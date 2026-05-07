import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import { fileURLToPath } from 'node:url';
import { User } from './models/User.js';

dotenv.config();

const otpStore = new Map();

function createOtp() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_request, response) => {
    response.json({ ok: true });
  });

  app.post('/api/auth/register', async (request, response) => {
    const { username, password, mobile } = request.body ?? {};

    if (!username || !password || !mobile) {
      response.status(400).json({ ok: false, message: 'Username, password, and mobile are required.' });
      return;
    }

    try {
      const user = await User.create({ username, password, mobile });
      response.status(201).json({
        ok: true,
        user: {
          id: user.id,
          username: user.username,
          mobile: user.mobile,
        },
      });
    } catch (error) {
      if (error?.code === 11000) {
        const duplicateField = Object.keys(error.keyPattern ?? {})[0];
        const message = duplicateField === 'mobile'
          ? 'That mobile number is already registered.'
          : 'That username is already registered.';

        response.status(409).json({ ok: false, message });
        return;
      }

      response.status(500).json({ ok: false, message: 'Could not create the user.' });
    }
  });

  app.post('/api/auth/login', async (request, response) => {
    const { username, password } = request.body ?? {};

    if (!username || !password) {
      response.status(400).json({ ok: false, message: 'Username and password are required.' });
      return;
    }

    const user = await User.findOne({ username, password }).lean();

    if (!user) {
      response.status(401).json({ ok: false, message: 'Invalid username or password.' });
      return;
    }

    response.json({
      ok: true,
      user: {
        id: user._id,
        username: user.username,
        mobile: user.mobile,
      },
    });
  });

  app.post('/api/auth/login/mobile', async (request, response) => {
    const { mobile } = request.body ?? {};

    if (!mobile) {
      response.status(400).json({ ok: false, message: 'Mobile number is required.' });
      return;
    }

    const user = await User.findOne({ mobile }).lean();

    if (!user) {
      response.status(404).json({ ok: false, message: 'No account found for that mobile number.' });
      return;
    }

    const otp = createOtp();
    otpStore.set(mobile, otp);

    response.json({
      ok: true,
      message: 'OTP generated successfully.',
      otp,
    });
  });

  app.post('/api/auth/verify-otp', (request, response) => {
    const { mobile, otp } = request.body ?? {};

    if (!mobile || !otp) {
      response.status(400).json({ ok: false, message: 'Mobile number and OTP are required.' });
      return;
    }

    if (otpStore.get(mobile) !== otp) {
      response.status(401).json({ ok: false, message: 'Incorrect OTP. Try again.' });
      return;
    }

    otpStore.delete(mobile);
    response.json({ ok: true });
  });

  return app;
}

export async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is not set. Copy .env.example to .env and provide your MongoDB connection string.');
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  return mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
  });
}

export async function startServer() {
  await connectDatabase();

  const app = createApp();
  const port = Number(process.env.PORT || 4000);

  return new Promise((resolve) => {
    const server = app.listen(port, () => {
      console.log(`API server listening on http://localhost:${port}`);
      resolve(server);
    });
  });
}

const currentFilePath = fileURLToPath(import.meta.url);

if (process.argv[1] === currentFilePath) {
  startServer().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}

export { createApp };