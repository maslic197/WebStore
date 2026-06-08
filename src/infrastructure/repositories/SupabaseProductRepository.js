import { Product } from '../../domain/products/entities/Product.js';
import { Category } from '../../domain/products/entities/Category.js';
import { supabase, supabaseAvailable } from '../supabase/supabaseClient.js';
import { MockProductRepository } from './MockProductRepository.js';

export class SupabaseProductRepository {
  constructor() {
    this.fallbackRepository = new MockProductRepository();
  }

  async getHomePageContent() {
    if (!supabaseAvailable || !supabase) {
      return this.fallbackRepository.getHomePageContent();
    }

    try {
      const [categoriesRes, productsRes] = await Promise.all([
        supabase.from('categories').select('*'),
        supabase.from('products').select('*').limit(8)
      ]);

      if (categoriesRes.error) throw categoriesRes.error;
      if (productsRes.error) throw productsRes.error;

      const categories = categoriesRes.data.map((item) =>
        Category.fromPlain({
          id: item.id,
          title: item.title,
          icon: item.icon,
          accent: item.accent
        })
      );

      const featuredProducts = productsRes.data.map((item) =>
        Product.fromPlain({
          id: item.id,
          title: item.title,
          price: Number(item.price),
          oldPrice: item.old_price ? Number(item.old_price) : null,
          code: item.code,
          badge: item.badge,
          promo: item.promo,
          color: item.color,
          categoryId: item.category_id,
          imageUrl: item.image_url,
          description: item.description,
          specifications: item.specifications
        })
      );

      const fallback = await this.fallbackRepository.getHomePageContent();

      return {
        ...fallback,
        categories: categories.length ? categories : fallback.categories,
        featuredProducts: featuredProducts.length ? featuredProducts : fallback.featuredProducts,
      };
    } catch (error) {
      console.error('Помилка завантаження даних з Supabase (використовуються локальні mock-дані):', error);
      return this.fallbackRepository.getHomePageContent();
    }
  }

  async getCategoryPageData(categoryId) {
    if (!supabaseAvailable || !supabase) {
      return this.fallbackRepository.getCategoryPageData(categoryId);
    }

    try {
      const [categoriesRes, productsRes] = await Promise.all([
        supabase.from('categories').select('*'),
        supabase.from('products').select('*').eq('category_id', categoryId)
      ]);

      if (categoriesRes.error) throw categoriesRes.error;
      if (productsRes.error) throw productsRes.error;

      const categories = categoriesRes.data.map((item) =>
        Category.fromPlain({
          id: item.id,
          title: item.title,
          icon: item.icon,
          accent: item.accent
        })
      );

      const category = categories.find((c) => c.id === categoryId) || null;

      const products = productsRes.data.map((item) =>
        Product.fromPlain({
          id: item.id,
          title: item.title,
          price: Number(item.price),
          oldPrice: item.old_price ? Number(item.old_price) : null,
          code: item.code,
          badge: item.badge,
          promo: item.promo,
          color: item.color,
          categoryId: item.category_id,
          imageUrl: item.image_url,
          description: item.description,
          specifications: item.specifications
        })
      );

      return {
        category,
        categories,
        products
      };
    } catch (error) {
      console.error('Помилка завантаження товарів категорії з Supabase, fallback на mock:', error);
      return this.fallbackRepository.getCategoryPageData(categoryId);
    }
  }

  async getProductById(productId) {
    if (!supabaseAvailable || !supabase) {
      return this.fallbackRepository.getProductById(productId);
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', productId)
        .maybeSingle(); // maybeSingle повертає null якщо запис не знайдено, без винятку

      if (error) throw error;
      if (!data) return null;

      return Product.fromPlain({
        id: data.id,
        title: data.title,
        price: Number(data.price),
        oldPrice: data.old_price ? Number(data.old_price) : null,
        code: data.code,
        badge: data.badge,
        promo: data.promo,
        color: data.color,
        categoryId: data.category_id,
        imageUrl: data.image_url,
        description: data.description,
        specifications: data.specifications
      });
    } catch (error) {
      console.error('Помилка завантаження товару з Supabase, fallback на mock:', error);
      return this.fallbackRepository.getProductById(productId);
    }
  }

  async searchProducts(query) {
    if (!supabaseAvailable || !supabase) {
      return this.fallbackRepository.searchProducts(query);
    }

    try {
      const [categoriesRes, productsRes] = await Promise.all([
        supabase.from('categories').select('*'),
        supabase
          .from('products')
          .select('*')
          .or(`title.ilike.%${query}%,code.ilike.%${query}%`)
      ]);

      if (categoriesRes.error) throw categoriesRes.error;
      if (productsRes.error) throw productsRes.error;

      const categories = categoriesRes.data.map((item) =>
        Category.fromPlain({
          id: item.id,
          title: item.title,
          icon: item.icon,
          accent: item.accent
        })
      );

      const products = productsRes.data.map((item) =>
        Product.fromPlain({
          id: item.id,
          title: item.title,
          price: Number(item.price),
          oldPrice: item.old_price ? Number(item.old_price) : null,
          code: item.code,
          badge: item.badge,
          promo: item.promo,
          color: item.color,
          categoryId: item.category_id,
          imageUrl: item.image_url,
          description: item.description,
          specifications: item.specifications
        })
      );

      return { products, categories };
    } catch (error) {
      console.error('Помилка пошуку товарів у Supabase, fallback на mock:', error);
      return this.fallbackRepository.searchProducts(query);
    }
  }
}
