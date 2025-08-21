import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Pool } from 'pg';
import { Order, OrderStatus } from '../types/order';
import { validateOrder, validateOrderUpdate } from '../validators/orderValidator';
import { logger } from '../utils/logger';

const pool = new Pool();

// Middleware for order authentication and authorization
export const orderAuth = (req: Request, res: Response, next: NextFunction) => {
  const userRole = req.user?.role;
  if (userRole !== 'admin' && userRole !== 'manager') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
};

// Create a new order
export const createOrder = async (req: Request, res: Response) => {
  const { error } = validateOrder(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  const newOrder: Order = {
    id: uuidv4(),
    ...req.body,
    status: OrderStatus.PENDING,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  try {
    const client = await pool.connect();
    const query = 'INSERT INTO orders (id, project_id, status, created_at, updated_at) VALUES ($1, $2, $3, $4, $5)';
    await client.query(query, [newOrder.id, newOrder.project_id, newOrder.status, newOrder.createdAt, newOrder.updatedAt]);
    client.release();
    res.status(201).json(newOrder);
  } catch (err) {
    logger.error('Error creating order:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Update an existing order
export const updateOrder = async (req: Request, res: Response) => {
  const { error } = validateOrderUpdate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  const orderId = req.params.id;

  try {
    const client = await pool.connect();
    const query = 'UPDATE orders SET status = $1, updated_at = $2 WHERE id = $3';
    const result = await client.query(query, [req.body.status, new Date(), orderId]);
    client.release();
    if (result.rowCount === 0) return res.status(404).json({ error: 'Order not found' });
    res.status(200).json({ message: 'Order updated successfully' });
  } catch (err) {
    logger.error('Error updating order:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Fetch an order
export const getOrder = async (req: Request, res: Response) => {
  const orderId = req.params.id;

  try {
    const client = await pool.connect();
    const query = 'SELECT * FROM orders WHERE id = $1';
    const result = await client.query(query, [orderId]);
    client.release();
    if (result.rows.length === 0) return res.status(404).json({ error: 'Order not found' });
    res.status(200).json(result.rows[0]);
  } catch (err) {
    logger.error('Error fetching order:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete an order
export const deleteOrder = async (req: Request, res: Response) => {
  const orderId = req.params.id;

  try {
    const client = await pool.connect();
    const query = 'DELETE FROM orders WHERE id = $1';
    const result = await client.query(query, [orderId]);
    client.release();
    if (result.rowCount === 0) return res.status(404).json({ error: 'Order not found' });
    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (err) {
    logger.error('Error deleting order:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
