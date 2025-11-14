import { Request, Response } from 'express';
import mockRecommendations from '../data/mockRecommendations.json';
import mockSuppliers from '../data/mockSuppliers.json';

// Get all AI-driven insights and recommendations
export const getAiInsights = (req: Request, res: Response) => {
  // In a real app, this would run a model or query a service
  res.status(200).json(mockRecommendations);
};

// Get supplier info for a specific item (for reordering)
export const getSupplierInfo = (req: Request, res: Response) => {
  const { itemId } = req.params;
  const supplier = mockSuppliers.find(s => s.supplies.includes(itemId));

  if (supplier) {
    res.status(200).json(supplier);
  } else {
    res.status(404).json({ message: 'No supplier found for this item' });
  }
};