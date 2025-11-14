import { useState, useEffect, useCallback } from 'react';
import { DatabaseService } from '../services/DatabaseService';
import { InventoryItem } from '../types';

// Hook to get all inventory items
export const useInventoryItems = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const data = await DatabaseService.getItems();
      setItems(data);
    } catch (e) {
      setError(e as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { items, loading, error, refetch };
};

// Hook to get low stock items
export const useLowStockItems = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  // ... similar logic, but calls DatabaseService.getLowStockItems()
  return { items };
};