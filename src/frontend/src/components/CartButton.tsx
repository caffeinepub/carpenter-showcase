import { useNavigate } from '@tanstack/react-router';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useGetCart } from '../hooks/useQueries';

export default function CartButton() {
  const navigate = useNavigate();
  const { data: cartData } = useGetCart();

  const itemCount = cartData?.items?.length || 0;

  return (
    <Button
      variant="outline"
      size="sm"
      className="relative"
      onClick={() => navigate({ to: '/project-summary' })}
    >
      <ShoppingCart className="h-4 w-4 mr-2" />
      My Project
      {itemCount > 0 && (
        <Badge 
          variant="default" 
          className="ml-2 h-5 w-5 flex items-center justify-center p-0 rounded-full"
        >
          {itemCount}
        </Badge>
      )}
    </Button>
  );
}
