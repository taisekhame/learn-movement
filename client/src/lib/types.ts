export type Lesson = {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  content: string; // Markdown content
  completed?: boolean;
};

export type Starter = {
  id: string;
  title: string;
  description: string;
  tags: string[];
};
