import { query } from './database';

export async function seedDatabase() {
  const seedQueries = [
    {
      text: 'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
      params: ['Admin User', 'admin@example.com', 'hashed_password', 'admin']
    },
    {
      text: 'INSERT INTO projects (name, description, start_date, end_date, status) VALUES ($1, $2, $3, $4, $5)',
      params: ['Project Alpha', 'A sample project', '2023-01-01', '2023-12-31', 'active']
    }
    // Add more seed data here
  ];

  for (let { text, params } of seedQueries) {
    try {
      await query(text, params);
    } catch (err) {
      console.error('Error seeding database:', err);
      throw err;
    }
  }
}