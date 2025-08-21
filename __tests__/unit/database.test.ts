import { db } from '../src/db';
import { User, Project, Task } from '../src/models';

describe('Database Unit Tests', () => {
  beforeAll(async () => {
    await db.connect();
  });

  afterAll(async () => {
    await db.disconnect();
  });

  test('User model should have correct fields', async () => {
    const user = new User({ name: 'John Doe', email: 'john@example.com', password_hash: 'hashed_password', role: 'admin' });
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('password_hash');
    expect(user).toHaveProperty('role');
  });

  test('Project model should have correct fields', async () => {
    const project = new Project({ name: 'Project A', description: 'Description of Project A', start_date: new Date(), end_date: new Date(), status: 'active' });
    expect(project).toHaveProperty('name');
    expect(project).toHaveProperty('description');
    expect(project).toHaveProperty('start_date');
    expect(project).toHaveProperty('end_date');
    expect(project).toHaveProperty('status');
  });

  test('Task model should have correct fields', async () => {
    const task = new Task({ project_id: 1, assigned_to: 1, title: 'Task 1', description: 'Task description', status: 'open', priority: 'high', due_date: new Date() });
    expect(task).toHaveProperty('title');
    expect(task).toHaveProperty('status');
    expect(task).toHaveProperty('priority');
  });
});