export type Lesson = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  duration: number; // in minutes
  content: string;
};

export type Quiz = {
  id: string;
  title: string;
  lessonId: string;
  questions: Question[];
};

export type Question = {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
};

export type Resource = {
  id: string;
  title:string;
  type: 'Article' | 'Video' | 'Tool';
  url: string;
  description: string;
  imageId: string;
};

export type ProgressData = {
  month: string;
  lessonsCompleted: number;
  quizzesTaken: number;
};
