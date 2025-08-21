import { PrismaClient } from '@prisma/client';

export async function seedUsers(prisma: PrismaClient) {
  await prisma.users.createMany({
    data: [
      { name: 'Admin User', email: 'admin@example.com', password_hash: 'adminhashedpassword', role: 'admin' },
      { name: 'Manager User', email: 'manager@example.com', password_hash: 'managerhashedpassword', role: 'manager' },
      { name: 'Regular User', email: 'user@example.com', password_hash: 'userhashedpassword', role: 'user' }
    ]
  });
}