import { Request, Response } from 'express';
// In a real app, you'd import a User model and talk to a database
// const User = require('../models/userModel');

// Mock login
export const login = async (req: Request, res: Response) => {
  const { mobile, password } = req.body;

  if (!mobile || !password) {
    return res.status(400).json({ message: 'Mobile and password are required' });
  }

  // MOCK: Simulate finding a user
  if (mobile === '9876543210' && password === 'password123') {
    return res.status(200).json({
      token: 'mock-jwt-token-xyz',
      user: {
        uid: 'user-123',
        name: 'Rajesh Sharma',
        mobile: '9876543210',
        businessName: 'Sharma General Store',
      },
    });
  } else {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
};

// Mock signup
export const signup = async (req: Request, res: Response) => {
  const { mobile, name, address, password } = req.body;

  if (!mobile || !name || !password) {
    return res.status(400).json({ message: 'Mobile, name, and password are required' });
  }

  // MOCK: Simulate creating a new user
  const newUser = {
    uid: `user-${Math.floor(Math.random() * 1000)}`,
    name: name,
    mobile: mobile,
    businessName: address, // Assuming address is the business name for simplicity
  };

  return res.status(201).json({
    token: 'mock-jwt-token-abc',
    user: newUser,
  });
};