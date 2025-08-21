import { Queue, Worker } from 'bullmq';

const queue = new Queue('tasks');

export const addToQueue = async (taskName: string, data: any) => {
  try {
    await queue.add(taskName, data);
  } catch (error) {
    console.error('Error adding to queue:', error);
  }
};

export const processQueue = (taskName: string, processor: Function) => {
  try {
    const worker = new Worker(taskName, async job => {
      await processor(job);
    });
  } catch (error) {
    console.error('Error processing queue:', error);
  }
};
