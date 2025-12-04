import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockLessons } from "@/lib/mockData";

export function DocSidebar() {
  const [location] = useLocation();

  // Group lessons by category
  const groupedLessons = mockLessons.reduce((acc, lesson) => {
    if (!acc[lesson.category]) {
      acc[lesson.category] = [];
    }
    acc[lesson.category].push(lesson);
    return acc;
  }, {} as Record<string, typeof mockLessons>);

  const categories = ["Getting Started", "Basics", "Advanced"]; // Ordered keys

  return (
    <div className="w-full h-full bg-[#0f0f0f] border-r border-border flex flex-col">
      <div className="p-6 border-b border-border/50">
        <h2 className="font-bold uppercase tracking-wider text-sm text-muted-foreground">Documentation</h2>
      </div>
      <ScrollArea className="flex-grow">
        <div className="p-4 space-y-6">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="px-2 mb-2 text-xs font-bold text-primary uppercase tracking-widest opacity-80">
                {category}
              </h3>
              <div className="space-y-1">
                {groupedLessons[category]?.map((lesson) => {
                  const isActive = location === `/learn/${lesson.id}`;
                  return (
                    <Link key={lesson.id} href={`/learn/${lesson.id}`}>
                      <div
                        className={cn(
                          "px-3 py-2 text-sm rounded-sm transition-colors cursor-pointer font-medium",
                          isActive
                            ? "bg-primary/10 text-primary border-l-2 border-primary"
                            : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                        )}
                      >
                        {lesson.title}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
