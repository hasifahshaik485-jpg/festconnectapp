const request = require('supertest');
const { app } = require('../src/app');
const mongoose = require('mongoose');

describe('GET /api/health', () => {
  it('reports an unavailable essential database as unhealthy', async () => {
    mongoose.connection.readyState = 0;
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(503);
    expect(response.body.status).toBe('unhealthy');
    expect(response.body.services.mongodb).toBe('disconnected');
  });

  it('reports a healthy database when MongoDB is connected', async () => {
    mongoose.connection.readyState = 1;
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('healthy');
  });
});

describe('request boundaries', () => {
  it('rejects invalid event query values before database access', async () => {
    const response = await request(app).get('/api/events?date=not-a-date');
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('requires authentication before accepting event submissions', async () => {
    const response = await request(app).post('/api/events').send({});
    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });
});
