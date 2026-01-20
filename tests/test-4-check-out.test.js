require('dotenv').config();
const request = require('supertest');
const app = require('../server');

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error('API_KEY is not set in the environment');
}

describe('Test 4: POST /attendance/checkout endpoint', () => {
  beforeAll(() => {
    // app already configured in server.js
  });

  test('should check-out a user with valid API key', async () => {
    // First check-in
    const checkinResponse = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu200' });

    // Then check-out
    const response = await request(app)
      .post('/attendance/checkout')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu200' });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', checkinResponse.body.id);
    expect(response.body).toHaveProperty('userId', 'stu200');
    expect(response.body).toHaveProperty('checkOutTime');
    expect(response.body.checkOutTime).not.toBeNull();
  });

  test('should check-out with custom checkOutTime', async () => {
    // First check-in
    await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu201' });

    // Then check-out with custom time
    const customTime = '2026-01-20T17:45:00.000Z';
    const response = await request(app)
      .post('/attendance/checkout')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu201', checkOutTime: customTime });

    expect(response.status).toBe(200);
    expect(response.body.checkOutTime).toBe(customTime);
  });

  test('should return 400 if userId is missing', async () => {
    const response = await request(app)
      .post('/attendance/checkout')
      .set('x-api-key', API_KEY)
      .send({});

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'userId is required' });
  });

  test('should return 404 if no open check-in exists', async () => {
    const response = await request(app)
      .post('/attendance/checkout')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu999' });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'no open check-in for this user' });
  });

  test('should checkout the latest open check-in for user with multiple records', async () => {
    // Check-in first time
    const checkin1 = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu202' });

    // Check-out first time
    await request(app)
      .post('/attendance/checkout')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu202' });

    // Check-in second time
    const checkin2 = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu202' });

    // Check-out second time
    const checkoutResponse = await request(app)
      .post('/attendance/checkout')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu202' });

    // Should checkout the latest record (checkin2)
    expect(checkoutResponse.body.id).toBe(checkin2.body.id);
    expect(checkoutResponse.body.checkOutTime).not.toBeNull();
  });
});
