import { Queue, Worker } from 'bull';

export class QueueService {
  private queue: Queue;

  constructor() {
    this.queue = new Queue('jobQueue');
    this.processJobs();
  }

  addJob(data: object) {
    this.queue.add(data);
  }

  private processJobs() {
    const worker = new Worker('jobQueue', async job => {
      try {
        console.log('Processing job:', job.data);
        // Job processing logic here
      } catch (error) {
        console.error('Error processing job:', error);
      }
    });
  }
}
