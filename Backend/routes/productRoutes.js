import express from 'express';
import { createProduct, getProducts, deleteProduct } from '../contoller/productContoller.js';

const router = express.Router();

router.post('/add', createProduct);
router.get('/', getProducts);
router.delete('/delete/:id', deleteProduct);

export default router;
