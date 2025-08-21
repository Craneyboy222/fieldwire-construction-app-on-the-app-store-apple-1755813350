import { UserService } from '../src/services/userService';
describe('User Service Unit Tests', () => {
  const userService = new UserService();
  it('should retrieve user by ID', async () => {
    const userId = 1;
    const user = await userService.getUserById(userId);
    expect(user).toHaveProperty('id', userId);
  });
  it('should update user information', async () => {
    const userId = 1;
    const updates = { name: 'Updated Name' };
    const updatedUser = await userService.updateUser(userId, updates);
    expect(updatedUser).toHaveProperty('name', 'Updated Name');
  });
});