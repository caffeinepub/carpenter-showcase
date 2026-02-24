import { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Product } from '../backend';
import ProductDetailModal from './ProductDetailModal';
import AffordabilityBadge from './AffordabilityBadge';

interface ProductCardProps {
  product: Product;
  budget?: bigint;
}

export default function ProductCard({ product, budget }: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatPrice = (price: bigint) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(Number(price));
  };

  const imageUrl = product.imageUrls[0] || '/assets/generated/door-model-1.dim_800x800.png';

  return (
    <>
      <Card 
        className="group cursor-pointer overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          {budget && budget > BigInt(0) && (
            <div className="absolute top-2 right-2">
              <AffordabilityBadge 
                minPrice={product.minPrice} 
                maxPrice={product.maxPrice} 
                budget={budget} 
              />
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-foreground line-clamp-1">{product.name}</h3>
            <Badge variant="secondary" className="text-xs capitalize shrink-0">
              {product.category}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {product.description}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="w-full">
            <p className="text-xs text-muted-foreground mb-1">Price Range</p>
            <p className="text-lg font-bold text-foreground">
              {formatPrice(product.minPrice)} - {formatPrice(product.maxPrice)}
            </p>
          </div>
        </CardFooter>
      </Card>

      <ProductDetailModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        budget={budget}
      />
    </>
  );
}
