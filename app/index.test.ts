import { server } from './index';
import { PrismaClient } from '@prisma/client';

jest.mock('@prisma/client', () => {
  const mPrismaClient = {
    counter: {
      create: jest.fn().mockResolvedValue({}),
      count: jest.fn().mockResolvedValue(1),
    },
  };
  return { PrismaClient: jest.fn(() => mPrismaClient) };
});

describe('GET /ping', () => {
  it('should return 200 and the count', async () => {
    const response = await server.inject({
      method: 'GET',
      url: '/ping',
    });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual({ count: 1 });
  });
});
