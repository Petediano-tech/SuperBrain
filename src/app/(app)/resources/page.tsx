import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { resources } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ResourcesPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Resource Library</h1>
        <p className="text-muted-foreground">
          A curated list of helpful articles, videos, and tools to supplement your learning.
        </p>
      </div>
      <div className="grid gap-4">
        {resources.map((resource) => {
          const resourceImage = PlaceHolderImages.find(p => p.id === resource.imageId);
          return (
            <Card key={resource.id} className="hover:shadow-md transition-shadow duration-200">
              <Link href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center p-4">
                {resourceImage && (
                  <Image
                    src={resourceImage.imageUrl}
                    alt={resource.title}
                    data-ai-hint={resourceImage.imageHint}
                    width={100}
                    height={66}
                    className="rounded-md object-cover mr-6 hidden sm:block"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                       <Badge 
                         variant={resource.type === 'Video' ? 'default' : resource.type === 'Tool' ? 'destructive' : 'secondary'} 
                         className="mb-1"
                       >
                         {resource.type}
                       </Badge>
                      <CardTitle className="text-lg font-headline truncate">{resource.title}</CardTitle>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground ml-4 shrink-0" />
                  </div>
                  <CardDescription className="mt-1">{resource.description}</CardDescription>
                </div>
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
