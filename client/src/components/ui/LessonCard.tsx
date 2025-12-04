import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { Lesson } from "@/lib/types";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  const difficultyColor = {
    Beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
    Intermediate: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100",
    Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
  };

  return (
    <Card className="group hover:border-primary/50 transition-all duration-300 hover:shadow-lg overflow-hidden">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary" className={difficultyColor[lesson.difficulty]}>
            {lesson.difficulty}
          </Badge>
          {lesson.completed && <CheckCircle2 className="h-5 w-5 text-green-500" />}
        </div>
        <CardTitle className="group-hover:text-primary transition-colors">{lesson.title}</CardTitle>
        <CardDescription className="line-clamp-2">{lesson.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center text-sm text-muted-foreground">
          <Clock className="h-4 w-4 mr-1" />
          {lesson.duration}
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/learn/${lesson.id}`} className="w-full">
          <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            Start Lesson <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
