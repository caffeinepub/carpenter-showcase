import { useState, useMemo } from 'react';
import CategoryNav from '../components/CategoryNav';
import ProductGrid from '../components/ProductGrid';
import BudgetTracker from '../components/BudgetTracker';
import { useGetAllProducts, useGetCart } from '../hooks/useQueries';

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { data: products = [], isLoading } = useGetAllProducts();
  const { data: cartData } = useGetCart();

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());
  }, [products, activeCategory]);

  const budget = cartData?.budget || BigInt(0);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative h-[400px] w-full overflow-hidden bg-muted">
        <img
          src="/assets/generated/hero-carpenter.dim_1920x600.png"
          alt="Artisan Woodworks"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4 px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
              Handcrafted Excellence
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
              Discover our collection of premium furniture, crafted with passion and precision
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Budget Tracker */}
          <div className="lg:col-span-1">
            <BudgetTracker />
          </div>

          {/* Main Content - Products */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Browse Our Collection</h2>
              <CategoryNav
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            </div>

            <ProductGrid
              products={filteredProducts}
              isLoading={isLoading}
              budget={budget}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
