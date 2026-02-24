import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import ProjectSummary from '../components/ProjectSummary';

export default function ProjectSummaryPage() {
  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Catalog
            </Button>
          </Link>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Project</h1>
          <p className="text-muted-foreground">
            Review your selected items and manage your budget
          </p>
        </div>

        <ProjectSummary />
      </div>
    </div>
  );
}
