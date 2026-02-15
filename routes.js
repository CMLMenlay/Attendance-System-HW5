const express = require('express');
const router = express.Router();
const state = require('./data');

const VALID_API_KEY = process.env.API_KEY;

// Helper function to check API key
function checkApiKey(req, res, next) {
  // return true if header x-api-key matches VALID_API_KEY
  // false otherwise
  const apiKey = req.get('x-api-key');

  if (apiKey !== VALID_API_KEY) {
    return res.status(401).json({ error: "permission denied" });
  }
  next();
}

// 1) Check-in endpoint
router.post('/checkin', checkApiKey, (req, res) => {
  const {userId, checkInTime} = req.body;

  if (!userId) {
    return res.status(400).json({ error: "userId is required" })
  }

  const Record = {
    id: state.nextId,
    userId: userId,
    checkInTime: checkInTime || new Date().toISOString(),
    checkOutTime: null,
  }
  
  state.attendances.push(Record)
  state.nextId += 1
  res.status(201).json(Record)
});

// 2) Check-out endpoint
router.post('/checkout', checkApiKey, (req, res) => {
  
  const {userId, checkOutTime} = req.body;

  if (!userId) {
    return res.status(400).json({ error: "userId is required" });
  }

  const Record = state.attendances.findLast((attendance) => 
    attendance.userId === userId && attendance.checkOutTime === null,
  );

  if (!Record) {
    return res.status(404).json({ error: "no open check-in for this user" });
  }

  Record.checkOutTime = checkOutTime || new Date().toISOString();

  res.status(200).json(Record);

});

// 3) Get attendance data
router.get('/', checkApiKey, (req, res) => {
  const {userId, date} = req.query;

  let finalRecords = state.attendances;

  if (userId) {
    finalRecords = finalRecords.filter(Record => Record.userId === userId);
  }

  if (date) {
    finalRecords = finalRecords.filter(Record => 
      Record.checkInTime.startsWith(date)
    );
  }

  res.status(200).json(finalRecords);
  
});

module.exports = router;
