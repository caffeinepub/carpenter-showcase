import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Check } from 'lucide-react';
import type { Product } from '../backend';
import { useAddToCart } from '../hooks/useQueries';
import AffordabilityBadge from './AffordabilityBadge';

interface ProductDetailModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  budget?: bigint;
}

export default function ProductDetailModal({ product, isOpen, onClose, budget }: ProductDetailModalProps) {
  const addToCart = useAddToCart();
  const [isAdded, setIsAdded] = useState(false);

  const formatPrice = (price: bigint) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(Number(price));
  };

  const handleAddToProject = async () => {
    try {
      await addToCart.mutateAsync(product.id);
      setIsAdded(true);
      setTimeout(() => {
        setIsAdded(false);
        onClose();
      }, 1000);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  const imageUrl = product.imageUrls[0] || '/assets/generated/door-model-1.dim_800x800.png';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-2xl mb-2">{product.name}</DialogTitle>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="capitalize">
                  {product.category}
                </Badge>
                {budget && budget > BigInt(0) && (
                  <AffordabilityBadge 
                    minPrice={product.minPrice} 
                    maxPrice={product.maxPrice} 
                    budget={budget} 
                  />
                )}
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
            <img
              src={imageUrl}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-2">Description</h3>
            <DialogDescription className="text-base leading-relaxed">
              {product.description}
            </DialogDescription>
          </div>

          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-2">Price Range</h3>
            <p className="text-2xl font-bold text-foreground">
              {formatPrice(product.minPrice)} - {formatPrice(product.maxPrice)}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Final price depends on customization and materials
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button 
            onClick={handleAddToProject}
            disabled={addToCart.isPending || isAdded}
            className="min-w-[140px]"
          >
            {isAdded ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Added!
              </>
            ) : addToCart.isPending ? (
              'Adding...'
            ) : (
              <>
                <Plus className="mr-2 h-4 w-4" />
                Add to Project
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
