import { Category } from '../../domain/products/entities/Category.js';
import { Product } from '../../domain/products/entities/Product.js';
import { mockStoreContent } from './mockStoreContent.js';

export class MockProductRepository {
  async getHomePageContent() {
    return {
      categories: mockStoreContent.categories.map(Category.fromPlain),
      banners: mockStoreContent.banners,
      featuredProducts: mockStoreContent.featuredProducts.map(Product.fromPlain),
      trust: mockStoreContent.trust,
      stats: mockStoreContent.stats,
      brands: mockStoreContent.brands,
    };
  }

  async getCategoryPageData(categoryId) {
    const categories = mockStoreContent.categories.map(Category.fromPlain);
    const category = categories.find((c) => c.id === categoryId) || null;
    const products = mockStoreContent.featuredProducts
      .filter((p) => p.categoryId === categoryId)
      .map(Product.fromPlain);

    return {
      category,
      categories,
      products,
    };
  }

  async getProductById(productId) {
    const product = mockStoreContent.featuredProducts.find((p) => p.id === productId);
    return product ? Product.fromPlain(product) : null;
  }

  async searchProducts(query) {
    const categories = mockStoreContent.categories.map(Category.fromPlain);
    const lowercaseQuery = query.toLowerCase();
    const products = mockStoreContent.featuredProducts
      .filter(
        (p) =>
          p.title.toLowerCase().includes(lowercaseQuery) ||
          p.code.includes(lowercaseQuery)
      )
      .map(Product.fromPlain);
    return { products, categories };
  }
}