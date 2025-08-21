import { PrismaClient } from '@prisma/client';

export async function seedProjects(prisma: PrismaClient) {
  await prisma.projects.createMany({
    data: [
      { name: 'Project Alpha', description: 'Description for project alpha', start_date: new Date(), end_date: null, status: 'planned' },
      { name: 'Project Beta', description: 'Description for project beta', start_date: new Date(), end_date: null, status: 'in-progress' }
    ]
  });
}