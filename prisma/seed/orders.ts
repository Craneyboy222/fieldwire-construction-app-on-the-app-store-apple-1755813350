import { PrismaClient } from '@prisma/client';

export async function seedTasks(prisma: PrismaClient) {
  const projects = await prisma.projects.findMany();
  if (projects.length > 0) {
    await prisma.tasks.createMany({
      data: [
        { project_id: projects[0].id, assigned_to: null, title: 'Task 1 for Project Alpha', description: 'Description for task 1', status: 'pending', priority: 'medium', due_date: new Date() },
        { project_id: projects[1].id, assigned_to: null, title: 'Task 1 for Project Beta', description: 'Description for task 1', status: 'in-progress', priority: 'high', due_date: new Date() },
      ]
    });
  }
}