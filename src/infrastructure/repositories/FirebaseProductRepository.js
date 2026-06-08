import { collection, getDocs } from 'firebase/firestore';
import { Product } from '../../domain/products/entities/Product.js';
import { Category } from '../../domain/products/entities/Category.js';
import { firestoreDb, firebaseAvailable } from '../firebase/firebaseClient.js';
import { MockProductRepository } from './MockProductRepository.js';

export class FirebaseProductRepository {
  constructor() {
    this.fallbackRepository = new MockProductRepository();
  }

  async getHomePageContent() {
    if (!firebaseAvailable || !firestoreDb) {
      return this.fallbackRepository.getHomePageContent();
    }

    try {
      const [categoriesSnapshot, productsSnapshot] = await Promise.all([
        getDocs(collection(firestoreDb, 'categories')),
        getDocs(collection(firestoreDb, 'featuredProducts')),
      ]);

      const categories = categoriesSnapshot.docs.map((doc) =>
        Category.fromPlain({ id: doc.id, ...doc.data() }),
      );
      const featuredProducts = productsSnapshot.docs.map((doc) =>
        Product.fromPlain({ id: doc.id, ...doc.data() }),
      );

      const fallback = await this.fallbackRepository.getHomePageContent();

      return {
        ...fallback,
        categories: categories.length ? categories : fallback.categories,
        featuredProducts: featuredProducts.length ? featuredProducts : fallback.featuredProducts,
      };
    } catch {
      return this.fallbackRepository.getHomePageContent();
    }
  }
}