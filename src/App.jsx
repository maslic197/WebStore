import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './presentation/context/CartContext.jsx';
import { MainLayout } from './presentation/components/layout/MainLayout.jsx';
import { HomePage } from './presentation/pages/home/HomePage.jsx';
import { CategoryPage } from './presentation/pages/category/CategoryPage.jsx';
import { ProductDetailPage } from './presentation/pages/product/ProductDetailPage.jsx';
import { CartPage } from './presentation/pages/cart/CartPage.jsx';
import { ContactsPage } from './presentation/pages/static/ContactsPage.jsx';
import { DeliveryPaymentPage } from './presentation/pages/static/DeliveryPaymentPage.jsx';
import { WarrantyPage } from './presentation/pages/static/WarrantyPage.jsx';
import { SearchPage } from './presentation/pages/search/SearchPage.jsx';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:id" element={<CategoryPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/delivery-payment" element={<DeliveryPaymentPage />} />
            <Route path="/warranty" element={<WarrantyPage />} />
            <Route path="/search" element={<SearchPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}