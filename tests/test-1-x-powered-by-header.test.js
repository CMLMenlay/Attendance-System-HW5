require('dotenv').config();
const request = require('supertest');
const app = require('../server');

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error('API_KEY is not set in the environment');
}

describe('Test 1: x-powered-by header is disabled', () => {
  beforeAll(() => {
    // app already configured in server.js
  });

  test('GET /attendance should not have x-powered-by header', async () => {
    const response = await request(app)
      .get('/attendance')
      .set('x-api-key', API_KEY);

    expect(response.headers['x-powered-by']).toBeUndefined();
  });

  test('POST /attendance/checkin should not have x-powered-by header', async () => {
    const response = await request(app)
      .post('/attendance/checkin')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu999' });

    expect(response.headers['x-powered-by']).toBeUndefined();
  });

  test('POST /attendance/checkout should not have x-powered-by header', async () => {
    const response = await request(app)
      .post('/attendance/checkout')
      .set('x-api-key', API_KEY)
      .send({ userId: 'stu001' });

    expect(response.headers['x-powered-by']).toBeUndefined();
  });
});
