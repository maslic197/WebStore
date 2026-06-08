import { SupabaseProductRepository } from '../../../infrastructure/repositories/SupabaseProductRepository.js';

export function createSearchUseCase(repository = new SupabaseProductRepository()) {
  return {
    execute: (query) => repository.searchProducts(query),
  };
}
