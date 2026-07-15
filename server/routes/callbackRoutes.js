import express from 'express';
import callbackController from '../controllers/callbackController.js';

const router = express.Router();

router.get('/payments/bkash/callback', callbackController.bkashCallback);

export default router;