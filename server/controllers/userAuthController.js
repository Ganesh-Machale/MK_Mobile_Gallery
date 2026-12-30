const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');

const USER_COOKIE_NAME = 'mk_user_token';

function getCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

function signUserToken(userId) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new ApiError(500, 'JWT_SECRET is not configured.');
  }
  return jwt.sign({ id: userId, type: 'customer' }, secret, { expiresIn: '7d' });
}

async function registerUser(req, res, next) {
  try {
    const { name, email, phoneNumber = '', password } = req.body;
    const normalizedEmail = String(email).toLowerCase().trim();

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return next(new ApiError(409, 'An account with this email already exists.'));
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      phoneNumber: String(phoneNumber).trim(),
      passwordHash,
      role: 'customer',
    });

    const token = signUserToken(user._id);
    res.cookie(USER_COOKIE_NAME, token, getCookieOptions());

    return res.status(201).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body;
    const normalizedEmail = String(email).toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail }).select('+passwordHash');
    if (!user) {
      return next(new ApiError(401, 'Invalid email or password.'));
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return next(new ApiError(401, 'Invalid email or password.'));
    }

    const token = signUserToken(user._id);
    res.cookie(USER_COOKIE_NAME, token, getCookieOptions());

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function logoutUser(req, res) {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie(USER_COOKIE_NAME, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
  });
  return res.status(200).json({
    success: true,
    message: 'Signed out successfully.',
  });
}

async function getCurrentUser(req, res, next) {
  try {
    const token = req.cookies?.[USER_COOKIE_NAME];
    if (!token) {
      return next(new ApiError(401, 'Not signed in.'));
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return next(new ApiError(500, 'JWT_SECRET is not configured.'));
    }
    const decoded = jwt.verify(token, secret);
    if (decoded.type !== 'customer') {
      return next(new ApiError(401, 'Invalid customer session.'));
    }
    const user = await User.findById(decoded.id).select('-passwordHash');
    if (!user) {
      return next(new ApiError(401, 'User account not found.'));
    }
    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
      },
    });
  } catch {
    return next(new ApiError(401, 'Invalid or expired session.'));
  }
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
};
