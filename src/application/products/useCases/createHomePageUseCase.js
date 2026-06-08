import { SupabaseProductRepository } from '../../../infrastructure/repositories/SupabaseProductRepository.js';

export function createHomePageUseCase(repository = new SupabaseProductRepository()) {
  return {
    execute: () => repository.getHomePageContent(),
  };
}