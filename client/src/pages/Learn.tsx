import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { mockLessons } from "@/lib/mockData";
import { Link } from "wouter";
import { ArrowRight, Book } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Learn() {
  // Group for display
  const groupedLessons = mockLessons.reduce((acc, lesson) => {
    if (!acc[lesson.category]) {
      acc[lesson.category] = [];
    }
    acc[lesson.category].push(lesson);
    return acc;
  }, {} as Record<string, typeof mockLessons>);

  const categories = ["Getting Started", "Basics", "Advanced"];

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navbar />
      
      <div className="container px-4 md:px-6 py-16 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter uppercase mb-6">
            Movement <span className="text-primary">Academy</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            The official handbook for building on the Movement Network. 
            Start from zero and become a Move expert.
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category}>
              <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-black font-bold">
                  {category[0]}
                </div>
                <h2 className="text-2xl font-bold uppercase tracking-wide">{category}</h2>
              </div>

              <div className="grid gap-4">
                {groupedLessons[category]?.map((lesson) => (
                  <Link key={lesson.id} href={`/learn/${lesson.id}`}>
                    <div className="group bg-card border border-border hover:border-primary p-6 cursor-pointer transition-all duration-200 flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold uppercase mb-2 group-hover:text-primary transition-colors">
                          {lesson.title}
                        </h3>
                        <p className="text-gray-400 text-sm">{lesson.description}</p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-gray-600 group-hover:text-primary transform group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
