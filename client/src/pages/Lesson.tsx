import { Navbar } from "@/components/layout/Navbar";
import { useParams, Link } from "wouter";
import { mockLessons } from "@/lib/mockData";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useIsMobile } from "@/hooks/use-mobile";
import { DocSidebar } from "@/components/layout/DocSidebar";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";

export default function Lesson() {
  const { id } = useParams();
  const lessonIndex = mockLessons.findIndex((l) => l.id === id);
  const lesson = mockLessons[lessonIndex];
  const prevLesson = mockLessons[lessonIndex - 1];
  const nextLesson = mockLessons[lessonIndex + 1];
  
  const isMobile = useIsMobile();

  // Save scroll position on unmount
  useEffect(() => {
    return () => {
      const scrollArea = document.querySelector('[data-testid="lesson-scroll-area"]');
      if (scrollArea) {
        localStorage.setItem(`lesson-${id}-scroll`, scrollArea.scrollTop.toString());
      }
    };
  }, [id]);

  // Restore scroll position on mount
  useEffect(() => {
    setTimeout(() => {
      const scrollArea = document.querySelector('[data-testid="lesson-scroll-area"]');
      if (scrollArea) {
        const saved = localStorage.getItem(`lesson-${id}-scroll`);
        if (saved) {
          scrollArea.scrollTop = parseInt(saved, 10);
        }
      }
    }, 0);
  }, [id]);

  if (!lesson) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Lesson not found</div>;
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-black text-white">
      <Navbar />
      <div className="flex-grow flex flex-col overflow-hidden">
        {/* Main Layout: Sidebar | Content */}
        <div className="flex h-full overflow-hidden">
          {/* Sidebar - Hidden on Mobile */}
          {!isMobile && (
            <div className="w-64 flex-shrink-0 h-full">
              <DocSidebar />
            </div>
          )}

          {/* Content Area - Full width on mobile */}
          <div className="flex-grow flex flex-col h-full overflow-hidden">
            <ScrollArea data-testid="lesson-scroll-area" className="flex-grow">
              <div className="max-w-3xl mx-auto p-8 md:p-12">
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6 font-mono uppercase tracking-wider">
                  <span>Learn</span>
                  <span>/</span>
                  <span className="text-primary">{lesson.category}</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold mb-6 uppercase tracking-tight">{lesson.title}</h1>
                
                <div className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:uppercase prose-headings:tracking-tight prose-p:text-gray-300 prose-a:text-primary prose-code:text-primary prose-code:bg-primary/10 prose-code:px-1 prose-code:py-0.5 prose-code:rounded-sm prose-pre:bg-[#111] prose-pre:border prose-pre:border-white/10 prose-pre:p-0">
                  <ReactMarkdown
                    components={{
                      code({ node, inline, className, children, ...props }: any) {
                        const match = /language-(\w+)/.exec(className || "");
                        const language = match ? match[1] : null;
                        
                        const highlightLang = language === 'move' ? 'rust' : language;

                        return !inline && match ? (
                          <SyntaxHighlighter
                            style={vscDarkPlus}
                            language={highlightLang}
                            PreTag="div"
                            customStyle={{ margin: 0, borderRadius: 0, background: '#0a0a0a' }}
                            {...props}
                          >
                            {String(children).replace(/\n$/, "")}
                          </SyntaxHighlighter>
                        ) : (
                          <code className={className} {...props}>
                            {children}
                          </code>
                        );
                      },
                    }}
                  >
                    {lesson.content}
                  </ReactMarkdown>
                </div>

                {/* Navigation Footer */}
                <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 gap-4">
                  {prevLesson ? (
                    <Link href={`/learn/${prevLesson.id}`}>
                      <div className="group p-4 border border-white/10 hover:border-primary cursor-pointer transition-all">
                        <div className="text-xs text-muted-foreground mb-1 uppercase font-bold">Previous</div>
                        <div className="font-bold text-lg group-hover:text-primary flex items-center gap-2">
                          <ChevronLeft className="h-4 w-4" /> {prevLesson.title}
                        </div>
                      </div>
                    </Link>
                  ) : <div />}
                  
                  {nextLesson ? (
                    <Link href={`/learn/${nextLesson.id}`}>
                      <div className="group p-4 border border-white/10 hover:border-primary cursor-pointer transition-all text-right">
                        <div className="text-xs text-muted-foreground mb-1 uppercase font-bold">Next</div>
                        <div className="font-bold text-lg group-hover:text-primary flex items-center justify-end gap-2">
                          {nextLesson.title} <ChevronRight className="h-4 w-4" />
                        </div>
                      </div>
                    </Link>
                  ) : <div />}
                </div>
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>
    </div>
  );
}
