const request = require('supertest');

function buildAppWithPrismaMock(prismaMock) {
  jest.resetModules();

  jest.doMock('@prisma/client', () => ({
    PrismaClient: jest.fn(() => prismaMock),
  }));

  // eslint-disable-next-line global-require
  const { app } = require('../index');
  return app;
}

describe('cine-api endpoints', () => {
  test('GET /api/premieres returns a list of premieres', async () => {
    const prismaMock = { transaction: { create: jest.fn() } };
    const app = buildAppWithPrismaMock(prismaMock);

    const res = await request(app).get('/api/premieres');

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0]).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        title: expect.any(String),
      })
    );
  });

  test('GET /api/candystore returns a list of candy store products', async () => {
    const prismaMock = { transaction: { create: jest.fn() } };
    const app = buildAppWithPrismaMock(prismaMock);

    const res = await request(app).get('/api/candystore');

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0]).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        price: expect.any(Number),
      })
    );
  });

  test('POST /api/payu/payment processes a payment successfully with valid card details', async () => {
    const prismaMock = { transaction: { create: jest.fn() } };
    const app = buildAppWithPrismaMock(prismaMock);

    const payload = {
      cardNumber: '4111111111111111',
      expiry: '12/30',
      cvv: '123',
      email: 'test@example.com',
      name: 'Test User',
    };

    const res = await request(app).post('/api/payu/payment').send(payload);

    expect(res.status).toBe(200);
    expect(res.body).toEqual(
      expect.objectContaining({
        status: 'SUCCESS',
        transactionId: expect.stringMatching(/^TRX-\d+$/),
        message: 'Pago procesado correctamente',
      })
    );
  });

  test('POST /api/payu/payment returns an error with invalid card number', async () => {
    const prismaMock = { transaction: { create: jest.fn() } };
    const app = buildAppWithPrismaMock(prismaMock);

    const payload = {
      cardNumber: '123',
      expiry: '12/30',
      cvv: '123',
      email: 'test@example.com',
      name: 'Test User',
    };

    const res = await request(app).post('/api/payu/payment').send(payload);

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ status: 'REJECTED', message: 'Tarjeta inválida' });
  });

  test('POST /api/complete successfully creates a new transaction in the database', async () => {
    const prismaMock = { transaction: { create: jest.fn() } };
    const app = buildAppWithPrismaMock(prismaMock);

    const operationDate = '2026-02-21T00:00:00.000Z';

    const payload = {
      email: 'buyer@example.com',
      nombres: 'Buyer Name',
      dni: '0102030405',
      operationDate,
      transactionId: 'TRX-123456',
    };

    prismaMock.transaction.create.mockResolvedValueOnce({
      id: 'tx_1',
      email: payload.email,
      name: payload.nombres,
      dni: payload.dni,
      transactionId: payload.transactionId,
      operationDate: new Date(operationDate),
    });

    const res = await request(app).post('/api/complete').send(payload);

    expect(res.status).toBe(201);
    expect(res.body).toEqual(
      expect.objectContaining({
        message: 'Registro completado',
        data: expect.objectContaining({
          id: 'tx_1',
          email: payload.email,
          name: payload.nombres,
          dni: payload.dni,
          transactionId: payload.transactionId,
          operationDate,
        }),
      })
    );

    expect(prismaMock.transaction.create).toHaveBeenCalledTimes(1);
    const arg = prismaMock.transaction.create.mock.calls[0][0];

    expect(arg).toHaveProperty('data');
    expect(arg.data).toEqual(
      expect.objectContaining({
        email: payload.email,
        name: payload.nombres,
        dni: payload.dni,
        transactionId: payload.transactionId,
        operationDate: expect.any(Date),
      })
    );
    expect(arg.data.operationDate.toISOString()).toBe(operationDate);
  });
});
