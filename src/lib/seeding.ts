import { seedDatabase } from '../utils/seeding';

(async () => {
  try {
    await seedDatabase();
    console.log('Database seeding completed successfully');
  } catch (err) {
    console.error('Database seeding failed:', err);
  }
})();