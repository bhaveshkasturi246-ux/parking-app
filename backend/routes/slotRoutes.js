import express from 'express';
import { getSlots, seedSlots, bookSlot } from '../controllers/slotController.js';

const router = express.Router();

router.get('/', getSlots);
router.post('/seed', seedSlots);
router.put('/:id/book', bookSlot);

export default router;