import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2 } from 'lucide-react';
import { useGetCart, useRemoveFromCart } from '../hooks/useQueries';

export default function ProjectSummary() {
  const { data: cartData, isLoading } = useGetCart();
  const removeFromCart = useRemoveFromCart();

  const formatCurrency = (amount: bigint) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(Number(amount));
  };

  if (isLoading) {
    return <div className="text-center py-8">Loading your project...</div>;
  }

  const items = cartData?.items || [];
  const totalCost = cartData?.totalCost || BigInt(0);
  const budget = cartData?.budget || BigInt(0);
  const remainingBudget = cartData?.remainingBudget || BigInt(0);

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <p className="text-lg text-muted-foreground mb-4">
            Your project is empty
          </p>
          <p className="text-sm text-muted-foreground">
            Browse our catalog and add items to start planning your project
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Items List */}
      <Card>
        <CardHeader>
          <CardTitle>Selected Items ({items.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {items.map((item) => {
              const imageUrl = item.imageUrls[0] || '/assets/generated/door-model-1.dim_800x800.png';
              
              return (
                <div
                  key={Number(item.id)}
                  className="flex gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <img
                    src={imageUrl}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-md"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-foreground">{item.name}</h3>
                      <Badge variant="secondary" className="capitalize shrink-0">
                        {item.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                      {item.description}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {formatCurrency(item.minPrice)} - {formatCurrency(item.maxPrice)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart.mutate(item.id)}
                    disabled={removeFromCart.isPending}
                    className="shrink-0"
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Budget Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Budget</span>
            <span className="font-semibold">
              {budget > BigInt(0) ? formatCurrency(budget) : 'Not set'}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Estimated Cost (Min)</span>
            <span className="font-semibold">{formatCurrency(totalCost)}</span>
          </div>
          {budget > BigInt(0) && (
            <>
              <div className="flex justify-between text-sm pt-3 border-t">
                <span className="text-muted-foreground">Remaining Budget</span>
                <span className={`font-bold text-lg ${
                  remainingBudget >= BigInt(0) ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrency(remainingBudget >= BigInt(0) ? remainingBudget : -remainingBudget)}
                </span>
              </div>
              {remainingBudget < BigInt(0) && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
                  ⚠️ Your selection exceeds your budget
                </div>
              )}
              {remainingBudget >= BigInt(0) && (
                <div className="bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 text-sm p-3 rounded-md">
                  ✓ Your selection fits within your budget
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
