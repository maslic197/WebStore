import { SupabaseProductRepository } from '../../../infrastructure/repositories/SupabaseProductRepository.js';

export function createCategoryPageUseCase(repository = new SupabaseProductRepository()) {
  return {
    execute: (categoryId) => repository.getCategoryPageData(categoryId),
  };
}
