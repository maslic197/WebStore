import { SupabaseProductRepository } from '../../../infrastructure/repositories/SupabaseProductRepository.js';

export function createProductDetailsUseCase(repository = new SupabaseProductRepository()) {
  return {
    execute: (productId) => repository.getProductById(productId),
  };
}
