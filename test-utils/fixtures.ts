import { db } from '../src/db';

export const seedDatabase = async () => {
  await db.query('INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)', ['Admin', 'admin@example.com', 'hashedpassword', 'admin']);
  await db.query('INSERT INTO projects (name, description, start_date, end_date, status) VALUES ($1, $2, $3, $4, $5)', ['Demo Project', 'Project for testing', new Date(), new Date(), 'active']);
};