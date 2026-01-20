require('dotenv').config();
const request = require('supertest');
const app = require('../server');

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error('API_KEY is not set in the environment');
}

describe('Test 5: Invalid API key returns 401 for all endpoints', () => {
  beforeAll(() => {
    // app already configured in server.js
  });

  test('GET /attendance without API key should return 401', async () => {
    const response = await request(app)
      .get('/attendance');

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'permission denied' });
  });

  test('GET /attendance with invalid API key should return 401', async () => {
    const response = await request(app)
      .get('/attendance')
      .set('x-api-key', 'wrong-key');

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'permission denied' });
  });

  test('POST /attendance/checkin without API key should return 401', async () => {
    const response = await request(app)
      .post('/attendance/checkin')
      .send({ userId: 'stu300' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'permission denied' });
  });

  test('POST /attendance/checkin with invalid API key should return 401', async () => {
    const response = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', 'invalid-key')
      .send({ userId: 'stu300' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'permission denied' });
  });

  test('POST /attendance/checkout without API key should return 401', async () => {
    const response = await request(app)
      .post('/attendance/checkout')
      .send({ userId: 'stu300' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'permission denied' });
  });

  test('POST /attendance/checkout with invalid API key should return 401', async () => {
    const response = await request(app)
      .post('/attendance/checkout')
      .set('x-api-key', 'wrong-secret')
      .send({ userId: 'stu300' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'permission denied' });
  });

  test('Invalid API key should return 401 even with valid userId', async () => {
    const response = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', 'bad-key')
      .send({ userId: 'stu001' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'permission denied' });
  });
});
