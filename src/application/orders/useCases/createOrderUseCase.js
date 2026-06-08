import { SupabaseOrderRepository } from '../../../infrastructure/repositories/SupabaseOrderRepository.js';

export function createOrderUseCase(repository = new SupabaseOrderRepository()) {
  return {
    execute: (orderData, items) => repository.createOrder(orderData, items),
  };
}
