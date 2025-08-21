import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { Order, createOrder, updateOrder, deleteOrder, getOrderById, listOrders } from '../services/ordersService';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
};

// Validation and sanitization middleware
const orderValidationRules = [
  check('productId').isUUID().withMessage('Invalid product ID'),
  check('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  check('customerId').isUUID().withMessage('Invalid customer ID'),
];

// GET /api/orders - Retrieves a list of orders
router.get('/', authenticate, authorize(['admin', 'user']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders: Order[] = await listOrders();
    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
});

// POST /api/orders - Creates a new order
router.post('/', authenticate, authorize(['admin', 'user']), orderValidationRules, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const orderData = req.body;
    const newOrder: Order = await createOrder(orderData);
    res.status(201).json(newOrder);
  } catch (err) {
    next(err);
  }
});

// GET /api/orders/:id - Retrieves details of a specific order
router.get('/:id', authenticate, authorize(['admin', 'user']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = req.params.id;
    const order: Order = await getOrderById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (err) {
    next(err);
  }
});

// PUT /api/orders/:id - Updates a specific order
router.put('/:id', authenticate, authorize(['admin']), orderValidationRules, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const orderId = req.params.id;
    const orderData = req.body;
    const updatedOrder: Order = await updateOrder(orderId, orderData);
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(200).json(updatedOrder);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/orders/:id - Deletes a specific order
router.delete('/:id', authenticate, authorize(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = req.params.id;
    const success = await deleteOrder(orderId);
    if (!success) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.use(errorHandler);

export default router;
