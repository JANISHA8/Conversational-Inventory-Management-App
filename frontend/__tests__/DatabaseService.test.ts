import * as SQLite from 'expo-sqlite';
import { DatabaseService } from '../services/DatabaseService';

// Mock the expo-sqlite module
jest.mock('expo-sqlite', () => ({
  openDatabase: () => ({
    transaction: jest.fn(callback => {
      const mockTx = {
        executeSql: jest.fn((query, args, successCallback, errorCallback) => {
          // Simulate a successful insert
          if (query.startsWith('INSERT')) {
            successCallback({}, { insertId: 123 });
          }
          // Simulate a successful select
          if (query.startsWith('SELECT')) {
            successCallback({}, { rows: { _array: [{ id: 1, name: 'Test Item' }] } });
          }
          // Simulate a successful create table
          if (query.startsWith('CREATE TABLE')) {
            successCallback({}, {});
          }
        }),
      };
      callback(mockTx);
    }),
  }),
}));

describe('DatabaseService', () => {

  it('should initialize the database', async () => {
    // The mock transaction is set to succeed
    await expect(DatabaseService.init()).resolves.toBe(true);
  });

  it('should add an item to the database', async () => {
    const newItem = {
      name: 'Parle G',
      quantity: 10,
      unit: 'packs',
      price: 10,
      category: 'Snacks',
    };

    const insertId = await DatabaseService.addItem(newItem);
    expect(insertId).toBe(123);
  });

  it('should get items from the database', async () => {
    const items = await DatabaseService.getItems();
    expect(items).toEqual([{ id: 1, name: 'Test Item' }]);
  });
});