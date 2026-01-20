require('dotenv').config();
const request = require('supertest');
const app = require('../server');

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error('API_KEY is not set in the environment');
}

describe('Test 2: GET /attendance endpoint', () => {
  beforeAll(() => {
    // app already configured in server.js
  });

  test('should return all attendance records with valid API key', async () => {
    const response = await request(app)
      .get('/attendance')
      .set('x-api-key', API_KEY);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  test('should filter by userId', async () => {
    const response = await request(app)
      .get('/attendance?userId=stu001')
      .set('x-api-key', API_KEY);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    response.body.forEach(record => {
      expect(record.userId).toBe('stu001');
    });
  });

  test('should filter by date', async () => {
    const response = await request(app)
      .get('/attendance?date=2026-01-20')
      .set('x-api-key', API_KEY);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    response.body.forEach(record => {
      const recordDate = new Date(record.checkInTime).toISOString().split('T')[0];
      expect(recordDate).toBe('2026-01-20');
    });
  });

  test('should filter by both userId and date', async () => {
    const response = await request(app)
      .get('/attendance?userId=stu001&date=2026-01-20')
      .set('x-api-key', API_KEY);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    response.body.forEach(record => {
      expect(record.userId).toBe('stu001');
      const recordDate = new Date(record.checkInTime).toISOString().split('T')[0];
      expect(recordDate).toBe('2026-01-20');
    });
  });

  test('should return empty array for non-existent userId', async () => {
    const response = await request(app)
      .get('/attendance?userId=nonexistent')
      .set('x-api-key', API_KEY);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(0);
  });
});
