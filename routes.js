const express = require('express');
const router = express.Router();
const state = require('./data');

const VALID_API_KEY = process.env.API_KEY;

// Helper function to check API key
function checkApiKey(req) {
  // return true if header x-api-key matches VALID_API_KEY
  // false otherwise
}

// 1) Check-in endpoint
router.post('/checkin', (req, res) => {
  
});

// 2) Check-out endpoint
router.post('/checkout', (req, res) => {
  
});

// 3) Get attendance data
router.get('/', (req, res) => {
  
});

module.exports = router;
