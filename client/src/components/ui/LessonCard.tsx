import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { Lesson } from "@/lib/types";
import { useProgress } from "@/lib/auth";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  const { isLessonCompleted } = useProgress();
  const completed = isLessonCompleted(lesson.id);

  const difficultyColor = {
    Beginner: "border-green-500 text-green-500",
    Intermediate: "border-yellow-500 text-yellow-500",
    Advanced: "border-red-500 text-red-500",
  };

  return (
    <Card className="group bg-card border border-border hover:border-primary transition-all duration-300 rounded-none overflow-hidden flex flex-col h-full">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start mb-4">
          <Badge variant="outline" className={`${difficultyColor[lesson.difficulty]} rounded-none uppercase text-xs tracking-wider bg-transparent font-bold px-2 py-1`}>
            {lesson.difficulty}
          </Badge>
          {completed && <CheckCircle2 className="h-5 w-5 text-primary" />}
        </div>
        <CardTitle className="group-hover:text-primary transition-colors text-2xl font-bold uppercase">{lesson.title}</CardTitle>
        <CardDescription className="text-gray-400 line-clamp-2 mt-2">{lesson.description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto pb-4">
        <div className="flex items-center text-sm text-gray-500 font-mono">
          <Clock className="h-4 w-4 mr-2" />
          {lesson.duration}
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <Link href={`/learn/${lesson.id}`} className="w-full">
          <Button className="w-full bg-secondary text-white hover:bg-primary hover:text-black rounded-none uppercase font-bold tracking-wide transition-colors border border-border group-hover:border-primary">
            {completed ? "Review" : "Start"} Lesson <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
