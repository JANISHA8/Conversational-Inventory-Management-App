import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { generateToken } from './controllers/agoraTokenController';
import { getRecommendations } from './controllers/recommendationsController';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// --- API Routes ---
app.get('/api/agora/token', generateToken);
app.get('/api/recommendations', getRecommendations);
// ... other routes for auth, suppliers

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});