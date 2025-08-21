import { login, register } from '../src/auth';
import { User } from '../src/models/user';
describe('Authentication Unit Tests', () => {
  it('should authenticate user with correct credentials', async () => {
    const user = new User('test@example.com', 'password123');
    const result = await login(user.email, user.password);
    expect(result).toBeTruthy();
  });
  it('should not authenticate user with incorrect credentials', async () => {
    const result = await login('test@example.com', 'wrongpassword');
    expect(result).toBeFalsy();
  });
  it('should register a new user', async () => {
    const user = new User('newuser@example.com', 'password123');
    const result = await register(user.email, user.password);
    expect(result).toHaveProperty('id');
  });
});