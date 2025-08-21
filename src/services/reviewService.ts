import { Review } from '../models/review';
import { ErrorHandler } from '../middlewares/errorHandler';

export class ReviewService {
  async createReview(data: { productId: string; userId: string; rating: number; comment: string; }) {
    try {
      const review = new Review(data);
      await review.save();
      return review;
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Error creating review');
    }
  }

  async getReviewById(id: string) {
    try {
      const review = await Review.findById(id);
      if (!review) throw new Error('Review not found');
      return review;
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Error retrieving review');
    }
  }

  async updateReview(id: string, updates: Partial<{ rating: number; comment: string; }>) {
    try {
      const review = await Review.findByIdAndUpdate(id, updates, { new: true });
      if (!review) throw new Error('Review not found');
      return review;
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Error updating review');
    }
  }
}