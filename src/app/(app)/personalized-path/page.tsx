'use client';

import * as React from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { handleGeneratePath, FormState } from './actions';

const formSchema = z.object({
  learningTopic: z.string().min(3, { message: 'Learning topic must be at least 3 characters.' }),
  learningStyle: z.string().min(1, { message: 'Please select a learning style.' }),
  userProgress: z.string().min(10, { message: 'Please describe your progress in at least 10 characters.' }),
  knowledgeGaps: z.string().min(10, { message: 'Please describe your knowledge gaps in at least 10 characters.' }),
});

const initialState: FormState = {
  message: '',
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Path
        </>
      )}
    </Button>
  );
}

export default function PersonalizedPathPage() {
  const [state, formAction] = useFormState(handleGeneratePath, initialState);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      learningTopic: '',
      learningStyle: '',
      userProgress: '',
      knowledgeGaps: '',
    },
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">AI-Powered Learning Path</h1>
        <p className="text-muted-foreground">
          Tell us about your goals, and our AI will generate a personalized learning path just for you.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Create Your Path</CardTitle>
          <CardDescription>Fill out the details below to get started.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form action={formAction} className="space-y-6">
              <FormField
                control={form.control}
                name="learningTopic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Learning Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Advanced TypeScript" {...field} />
                    </FormControl>
                    <FormDescription>What skill do you want to master?</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="learningStyle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferred Learning Style</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your learning style" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="visual">Visual (diagrams, videos)</SelectItem>
                        <SelectItem value="auditory">Auditory (lectures, discussions)</SelectItem>
                        <SelectItem value="kinesthetic">Kinesthetic (hands-on practice)</SelectItem>
                        <SelectItem value="reading-writing">Reading/Writing (articles, notes)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>How do you learn best?</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="userProgress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Progress</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., I've built a few small projects with React..." {...field} />
                    </FormControl>
                    <FormDescription>Describe your current knowledge level and experience.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="knowledgeGaps"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Identified Knowledge Gaps</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., I struggle with state management and React Hooks..." {...field} />
                    </FormControl>
                    <FormDescription>What specific areas do you find challenging?</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <SubmitButton />
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {state.path && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-primary h-6 w-6" /> Your Personalized Path
            </CardTitle>
            <CardDescription>Follow these steps to achieve your learning goals.</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className="space-y-4 text-sm leading-relaxed"
              dangerouslySetInnerHTML={{ __html: state.path.replace(/\n/g, '<br />') }}
            />
          </CardContent>
        </Card>
      )}

      {!state.success && state.message && (
        <p className="mt-4 text-sm font-medium text-destructive">{state.message}</p>
      )}

    </div>
  );
}
