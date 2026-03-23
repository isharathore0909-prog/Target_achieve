import express from 'express';
import { getHealth } from '../controllers/healthController.js';
import { getData } from '../controllers/dataController.js';

const router = express.Router();

router.get('/health', getHealth);
router.get('/data', getData);

export default router;
