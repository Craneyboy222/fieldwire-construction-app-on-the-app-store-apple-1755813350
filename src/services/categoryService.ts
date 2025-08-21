import { Category } from '../models/category';
import { ErrorHandler } from '../middlewares/errorHandler';

export class CategoryService {
  async createCategory(data: { name: string; description: string; }) {
    try {
      const category = new Category(data);
      await category.save();
      return category;
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Error creating category');
    }
  }

  async getCategoryById(id: string) {
    try {
      const category = await Category.findById(id);
      if (!category) throw new Error('Category not found');
      return category;
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Error retrieving category');
    }
  }

  async updateCategory(id: string, updates: Partial<{ name: string; description: string; }>) {
    try {
      const category = await Category.findByIdAndUpdate(id, updates, { new: true });
      if (!category) throw new Error('Category not found');
      return category;
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Error updating category');
    }
  }
}