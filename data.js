// Seed attendance data (existing users)
const state = {
  nextId: 6,
  attendances: [
  {
    id: 1,
    userId: "stu001",
    checkInTime: "2026-01-19T08:00:00.000Z",
    checkOutTime: "2026-01-19T16:30:00.000Z"
  },
  {
    id: 2,
    userId: "stu002",
    checkInTime: "2026-01-19T08:15:00.000Z",
    checkOutTime: "2026-01-19T16:45:00.000Z"
  },
  {
    id: 3,
    userId: "stu001",
    checkInTime: "2026-01-20T08:05:00.000Z",
    checkOutTime: null
  },
  {
    id: 4,
    userId: "stu003",
    checkInTime: "2026-01-20T07:55:00.000Z",
    checkOutTime: "2026-01-20T12:00:00.000Z"
  },
  {
    id: 5,
    userId: "stu004",
    checkInTime: "2026-01-20T09:00:00.000Z",
    checkOutTime: null
  }
  ]
};

module.exports = state;
