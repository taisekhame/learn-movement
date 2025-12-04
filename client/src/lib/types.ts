export type Lesson = {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  category: string;
  content: string;
  completed?: boolean;
};

export type Starter = {
  id: string;
  title: string;
  description: string;
  tags: string[];
};
