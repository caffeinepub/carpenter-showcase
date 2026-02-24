import { Badge } from '@/components/ui/badge';
import { CheckCircle2, AlertCircle, XCircle } from 'lucide-react';

interface AffordabilityBadgeProps {
  minPrice: bigint;
  maxPrice: bigint;
  budget: bigint;
}

export default function AffordabilityBadge({ minPrice, maxPrice, budget }: AffordabilityBadgeProps) {
  if (budget === BigInt(0)) return null;

  const isAffordable = maxPrice <= budget;
  const isMidRange = minPrice <= budget && maxPrice > budget;
  const isExpensive = minPrice > budget;

  if (isAffordable) {
    return (
      <Badge className="bg-green-600 hover:bg-green-700 text-white border-0">
        <CheckCircle2 className="mr-1 h-3 w-3" />
        Affordable
      </Badge>
    );
  }

  if (isMidRange) {
    return (
      <Badge className="bg-amber-600 hover:bg-amber-700 text-white border-0">
        <AlertCircle className="mr-1 h-3 w-3" />
        Partial Fit
      </Badge>
    );
  }

  return (
    <Badge className="bg-red-600 hover:bg-red-700 text-white border-0">
      <XCircle className="mr-1 h-3 w-3" />
      Over Budget
    </Badge>
  );
}
