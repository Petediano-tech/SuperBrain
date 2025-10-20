import Image from 'next/image';
import Link from 'next/link';
import { Clock, PlayCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { lessons } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LessonsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Lessons</h1>
        <p className="text-muted-foreground">
          Browse our library of lessons to learn new skills.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => {
          const lessonImage = PlaceHolderImages.find(p => p.id === lesson.imageId);
          return (
            <Card key={lesson.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="p-0">
                {lessonImage && (
                  <Link href="#" className="block">
                    <Image
                      src={lessonImage.imageUrl}
                      alt={lesson.title}
                      data-ai-hint={lessonImage.imageHint}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
                    />
                  </Link>
                )}
              </CardHeader>
              <CardContent className="p-6 flex-1">
                <CardTitle className="text-xl font-headline mb-2">
                  <Link href="#" className="hover:text-primary transition-colors">{lesson.title}</Link>
                </CardTitle>
                <CardDescription>{lesson.description}</CardDescription>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex justify-between items-center text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{lesson.duration} min</span>
                </div>
                <Link href="#" className="flex items-center gap-2 text-primary font-semibold hover:underline">
                  Start Lesson <PlayCircle className="h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
