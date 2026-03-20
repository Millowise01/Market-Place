const request = require('supertest');
const app = require('../src/app');
const mongoose = require('mongoose');
const Vendor = require('../src/models/Vendor');

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
});

afterAll(async () => {
    await mongoose.connection.close();
});

describe('Vendor API', () => {
    beforeEach(async () => {
        await Vendor.deleteMany({});
    });

    it('should create a new vendor', async () => {
        const res = await request(app)
            .post('/api/vendors')
            .send({
                name: 'Test Vendor',
                city: 'Kigali'
            });
        expect(res.statusCode).toEqual(201);
        expect(res.body.name).toBe('Test Vendor');
    });

    it('should get all vendors', async () => {
        const vendor = new Vendor({ name: 'Test Vendor', city: 'Kigali' });
        await vendor.save();

        const res = await request(app).get('/api/vendors');
        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].name).toBe('Test Vendor');
    });
});
