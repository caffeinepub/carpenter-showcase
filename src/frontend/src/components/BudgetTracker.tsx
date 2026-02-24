import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { useSetBudget, useGetCart } from '../hooks/useQueries';

export default function BudgetTracker() {
  const [budgetInput, setBudgetInput] = useState('');
  const setBudget = useSetBudget();
  const { data: cartData } = useGetCart();

  const handleSetBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(budgetInput);
    if (amount > 0) {
      await setBudget.mutateAsync(BigInt(Math.floor(amount)));
      setBudgetInput('');
    }
  };

  const formatCurrency = (amount: bigint) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(Number(amount));
  };

  const budget = cartData?.budget || BigInt(0);
  const totalCost = cartData?.totalCost || BigInt(0);
  const remainingBudget = cartData?.remainingBudget || BigInt(0);
  const itemCount = cartData?.items?.length || 0;

  const budgetUsagePercent = budget > BigInt(0) 
    ? Math.min((Number(totalCost) / Number(budget)) * 100, 100)
    : 0;

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Budget Tracker
        </CardTitle>
        <CardDescription>
          Set your budget and track your project costs
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSetBudget} className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="budget">Your Budget</Label>
            <div className="flex gap-2">
              <Input
                id="budget"
                type="number"
                placeholder="Enter amount"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                min="0"
                step="100"
              />
              <Button type="submit" disabled={setBudget.isPending}>
                Set
              </Button>
            </div>
          </div>
        </form>

        {budget > BigInt(0) && (
          <div className="space-y-4 pt-4 border-t">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Budget</span>
                <span className="font-semibold">{formatCurrency(budget)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Selected Items ({itemCount})</span>
                <span className="font-semibold">{formatCurrency(totalCost)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Remaining</span>
                <span className={`font-semibold flex items-center gap-1 ${
                  remainingBudget >= BigInt(0) ? 'text-green-600' : 'text-red-600'
                }`}>
                  {remainingBudget >= BigInt(0) ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {formatCurrency(remainingBudget >= BigInt(0) ? remainingBudget : -remainingBudget)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Budget Usage</span>
                <span>{budgetUsagePercent.toFixed(0)}%</span>
              </div>
              <Progress 
                value={budgetUsagePercent} 
                className="h-2"
              />
            </div>

            {remainingBudget < BigInt(0) && (
              <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
                ⚠️ You're over budget by {formatCurrency(-remainingBudget)}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
