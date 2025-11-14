import * as SQLite from 'expo-sqlite';
import { InventoryItem } from '../types';

const db = SQLite.openDatabase('inventory.db');

const init = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          quantity INTEGER NOT NULL,
          unit TEXT,
          price REAL,
          category TEXT,
          supplier TEXT,
          notes TEXT,
          lowStockThreshold INTEGER DEFAULT 5
        );`,
        [],
        () => resolve(true),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

const addItem = (item: Omit<InventoryItem, 'id'>) => {
  const { name, quantity, unit, price, category, supplier, notes } = item;
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO items (name, quantity, unit, price, category, supplier, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, quantity, unit, price, category, supplier, notes],
        (_, result) => resolve(result.insertId),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

const getItems = (): Promise<InventoryItem[]> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM items',
        [],
        (_, { rows }) => resolve(rows._array),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

// ... other methods (updateItem, deleteItem, getLowStockItems)

export const DatabaseService = {
  init,
  addItem,
  getItems,
};