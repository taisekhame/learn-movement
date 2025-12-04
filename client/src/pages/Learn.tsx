import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LessonCard } from "@/components/ui/LessonCard";
import { mockLessons } from "@/lib/mockData";

export default function Learn() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container px-4 md:px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Course Index</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            From "Hello World" to complex DeFi protocols. Follow our structured path to mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockLessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
