require('dotenv').config();
const request = require('supertest');
const app = require('../server');

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error('API_KEY is not set in the environment');
}

describe('Test 3: POST /attendance/checkin endpoint', () => {
  beforeAll(() => {
    // app already configured in server.js
  });

  test('should check-in a user with valid API key', async () => {
    const response = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu100' });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body).toHaveProperty('userId', 'stu100');
    expect(response.body).toHaveProperty('checkInTime');
    expect(response.body).toHaveProperty('checkOutTime', null);
  });

  test('should check-in with custom checkInTime', async () => {
    const customTime = '2026-01-20T10:30:00.000Z';
    const response = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu101', checkInTime: customTime });

    expect(response.status).toBe(201);
    expect(response.body.checkInTime).toBe(customTime);
    expect(response.body.checkOutTime).toBeNull();
  });

  test('should return 400 if userId is missing', async () => {
    const response = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({});

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'userId is required' });
  });

  test('should assign auto-incremented id', async () => {
    const response1 = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu102' });

    const response2 = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu103' });

    expect(response2.body.id).toBe(response1.body.id + 1);
  });

  test('should set checkOutTime to null for new check-in', async () => {
    const response = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu104' });

    expect(response.body.checkOutTime).toBeNull();
  });
});
