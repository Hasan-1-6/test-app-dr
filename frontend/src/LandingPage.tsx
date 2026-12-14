// src/LandingPage.tsx
import { useState } from 'react';
import Header from './Components/Header';
import HeroBanner from './Components/HeroBanner';
import CategorySection from './Components/CategorySection';
import ProductCart from './Components/ProductCart';
import Footer from './Components/Footer';
import type { Product } from './types/product'; // Adjust to your product type path

export default function LandingPage() {
  // State for categories and cart
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartCount, setCartCount] = useState(0);

  // 2. Dummy product so ProductCart has live data to render
  const sampleProduct: Product = {
    id: 'landing-1',
    name: 'Wireless Headphones',
    stock: 25,
    description: 'Immersive sound for everyday listening.',
    price: 99.99,
    originalPrice: 129.99,
    rating: 4.5,
    reviewCount: 12,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    category: 'Electronics',
  };

  // 3. Event handlers that respond to component actions
  const handleAddToCart = (product: Product) => {
    setCartCount((prev) => prev + 1);
    console.log('Added to cart:', product);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* All Header events wired */}
      <Header
        cartCount={cartCount}
      />

      <main className="flex-1">
        <HeroBanner />

        {/* Category selection events wired */}
        <CategorySection
          selectedCategory={selectedCategory}
          onCategoryChange={(cat) => setSelectedCategory(cat)}
        />

        {/* Product card with working add-to-cart event */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <ProductCart
            product={sampleProduct}
            onAddToCart={handleAddToCart}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}