const request = require('supertest');

// The routes load services that need a database and a storage client. They are not used here,
// because every request is rejected before it reaches a controller.
jest.mock('../database/prisma', () => ({}));
jest.mock('../config/supabase', () => ({ storage: {} }));

const app = require('../app');

const PROTECTED_ENDPOINTS = [
    ['get', '/api/dashboard/overview'],
    ['get', '/api/dashboard/monthly-revenue'],
    ['get', '/api/dashboard/revenue-by-category'],
    ['get', '/api/dashboard/top-ac-units'],
    ['get', '/api/dashboard/top-cities'],
    ['get', '/api/dashboard/recent-activity'],
    ['get', '/api/dashboard/jobs-status'],
    ['get', '/api/marketing-templates'],
    ['get', '/api/marketing-ac-units'],
    ['get', '/api/marketings'],
    ['get', '/api/marketings/123/download'],
    ['post', '/api/marketings/generate'],
    ['delete', '/api/marketings/123'],
    ['get', '/api/clients'],
    ['get', '/api/jobs'],
    ['get', '/api/company'],
    ['get', '/api/visual-designs'],
];

describe('route protection', () => {
    it.each(PROTECTED_ENDPOINTS)('%s %s rejects a request without a token', async (method, url) => {
        const response = await request(app)[method](url);

        expect(response.status).toBe(401);
    });
});