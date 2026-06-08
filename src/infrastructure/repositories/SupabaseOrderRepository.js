import { supabase, supabaseAvailable } from '../supabase/supabaseClient.js';

export class SupabaseOrderRepository {
  async createOrder(orderData, items) {
    if (!supabaseAvailable || !supabase) {
      console.log('Supabase not available, using mock order completion.');
      return { success: true, orderId: Math.floor(100000 + Math.random() * 900000) };
    }

    try {
      // 1. Вставляємо основний запис замовлення
      const { data: orderResult, error: orderError } = await supabase
        .from('orders')
        .insert([
          {
            customer_name: orderData.customerName,
            customer_phone: orderData.customerPhone,
            customer_email: orderData.customerEmail || null,
            delivery_method: orderData.deliveryMethod,
            delivery_address: orderData.deliveryAddress || null,
            payment_method: orderData.paymentMethod,
            total_amount: orderData.totalAmount,
            status: 'Нове'
          }
        ])
        .select()
        .single();

      if (orderError) throw orderError;
      if (!orderResult) throw new Error('Не вдалося отримати створене замовлення');

      const orderId = orderResult.id;

      // 2. Формуємо масив позицій для вставлення
      const itemsToInsert = items.map((item) => ({
        order_id: orderId,
        product_id: item.product.id,
        product_title: item.product.title,
        price: item.product.price,
        quantity: item.quantity
      }));

      // 3. Вставляємо позиції в таблицю order_items
      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(itemsToInsert);

      if (itemsError) throw itemsError;

      return { success: true, orderId };
    } catch (error) {
      console.error('Помилка при створенні замовлення в Supabase:', error);
      throw error;
    }
  }
}
