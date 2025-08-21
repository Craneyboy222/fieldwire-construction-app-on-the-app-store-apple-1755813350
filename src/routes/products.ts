import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { createProduct, getProductById, getProducts, updateProduct, deleteProduct } from '../controllers/productController';

const router = express.Router();

// Middleware for validating request body and parameters
const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to get all products
router.get('/', authenticate, authorize(['admin', 'user']), async (req: Request, res: Response) => {
  try {
    const products = await getProducts();
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get a specific product by ID
router.get('/:id', authenticate, authorize(['admin', 'user']), param('id').isInt(), validate, async (req: Request, res: Response) => {
  try {
    const product = await getProductById(parseInt(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to create a new product
router.post('/', authenticate, authorize(['admin']), [
  body('name').isString().notEmpty(),
  body('description').isString(),
  body('price').isFloat({ gt: 0 }),
], validate, async (req: Request, res: Response) => {
  try {
    const product = await createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to update an existing product
router.put('/:id', authenticate, authorize(['admin']), [
  param('id').isInt(),
  body('name').optional().isString().notEmpty(),
  body('description').optional().isString(),
  body('price').optional().isFloat({ gt: 0 }),
], validate, async (req: Request, res: Response) => {
  try {
    const updatedProduct = await updateProduct(parseInt(req.params.id), req.body);
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to delete a product
router.delete('/:id', authenticate, authorize(['admin']), param('id').isInt(), validate, async (req: Request, res: Response) => {
  try {
    const deleted = await deleteProduct(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
