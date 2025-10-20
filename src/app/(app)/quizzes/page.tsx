import Link from 'next/link';
import { HelpCircle, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { quizzes, lessons } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';

export default function QuizzesPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Quizzes</h1>
        <p className="text-muted-foreground">
          Test your knowledge and reinforce what you've learned.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((quiz) => {
          const relatedLesson = lessons.find(l => l.id === quiz.lessonId);
          return (
            <Card key={quiz.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg">
                    <HelpCircle className="h-6 w-6" />
                  </div>
                  <div>
                    {relatedLesson && (
                      <Badge variant="secondary" className="mb-2">
                        {relatedLesson.title}
                      </Badge>
                    )}
                    <CardTitle className="text-xl font-headline">
                      {quiz.title}
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>
                  A quiz with {quiz.questions.length} questions to test your understanding of {relatedLesson ? relatedLesson.title : 'the concepts'}.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant="outline">
                  <Link href="#">
                    Take Quiz
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
