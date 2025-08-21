import prisma from '../lib/database';

export async function createUser(name: string, email: string, passwordHash: string, role: string) {
  return await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      role,
    },
  });
}

export async function findUserByEmail(email: string) {
  return await prisma.user.findUnique({
    where: {
      email,
    },
  });
}

export async function findAllUsers() {
  return await prisma.user.findMany();
}
