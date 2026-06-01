const express = require('express');
const { passport, isAuthenticated } = require('../middleware/auth');
const { User } = require('../models/User');

const router = express.Router();

const twilio = require('twilio')(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

router.post('/register', async (req, res) => {
  const { username, password, phoneNumber } = req.body;

  if (!username || !password || !phoneNumber) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const user = await User.create({ username, password, phoneNumber });

    req.login(user, (err) => {
      if (err) {
        return res.status(500).json({ error: 'Login failed after registration' });
      }
      res.json({
        success: true,
        user: {
          id: user.id,
          username: user.username,
          phoneNumber: user.phoneNumber,
          verified: user.verified
        }
      });
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!user) {
      return res.status(401).json({ error: info.message });
    }
    req.login(user, (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({
        success: true,
        user: {
          id: user.id,
          username: user.username,
          phoneNumber: user.phoneNumber,
          verified: user.verified
        }
      });
    });
  })(req, res, next);
});

router.post('/logout', (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true });
  });
});

router.get('/me', (req, res) => {
  if (!req.user) {
    return res.json({ user: null });
  }
  res.json({
    user: {
      id: req.user.id,
      username: req.user.username,
      phoneNumber: req.user.phoneNumber,
      verified: req.user.verified
    }
  });
});

router.post('/verify/send', isAuthenticated, async (req, res) => {
  try {
    const verification = await twilio.verify.v2
      .services(process.env.VERIFY_SERVICE_SID)
      .verifications.create({
        to: req.user.phoneNumber,
        channel: 'sms'
      });

    res.json({ success: true, status: verification.status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/verify/check', isAuthenticated, async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ error: 'Verification code is required' });
  }

  try {
    const verificationCheck = await twilio.verify.v2
      .services(process.env.VERIFY_SERVICE_SID)
      .verificationChecks.create({
        to: req.user.phoneNumber,
        code
      });

    if (verificationCheck.status === 'approved') {
      req.user.verified = true;
      await req.user.save();

      res.json({
        success: true,
        verified: true,
        user: {
          id: req.user.id,
          username: req.user.username,
          phoneNumber: req.user.phoneNumber,
          verified: req.user.verified
        }
      });
    } else {
      res.status(400).json({
        success: false,
        error: `Verification failed: ${verificationCheck.status}`
      });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
