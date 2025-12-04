import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { useParams } from "wouter";
import { mockLessons } from "@/lib/mockData";
import ReactMarkdown from "react-markdown";
import { ScrollArea } from "@/components/ui/scroll-area";
import { RefreshCw, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Lesson() {
  const { id } = useParams();
  const lesson = mockLessons.find((l) => l.id === id);
  const { toast } = useToast();
  const isMobile = useIsMobile();

  if (!lesson) {
    return <div>Lesson not found</div>;
  }

  const handleDeploy = () => {
    toast({
      title: "Deploying to Testnet...",
      description: "Compiling Move module and submitting transaction.",
    });
    // Simulation
    setTimeout(() => {
      toast({
        title: "Success!",
        description: "Module published to address 0x123...abc",
        variant: "default",
      });
    }, 2000);
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-black text-white">
      <Navbar />
      <div className="flex-grow flex flex-col overflow-hidden">
        <ResizablePanelGroup direction={isMobile ? "vertical" : "horizontal"} className="flex-grow">
          
          {/* Content Panel */}
          <ResizablePanel defaultSize={40} minSize={30} className="bg-black border-b md:border-b-0 md:border-r border-border">
            <ScrollArea className="h-full">
              <div className="p-6 md:p-8 prose prose-invert max-w-none prose-headings:font-bold prose-headings:uppercase prose-a:text-primary prose-code:text-primary">
                <ReactMarkdown>{lesson.content}</ReactMarkdown>
              </div>
            </ScrollArea>
          </ResizablePanel>
          
          <ResizableHandle className="bg-border hover:bg-primary transition-colors" />
          
          {/* Code/Replit Embed Panel */}
          <ResizablePanel defaultSize={60}>
             <div className="h-full flex flex-col">
               {/* Toolbar */}
               <div className="h-12 border-b border-border flex items-center px-4 justify-between bg-card">
                 <div className="flex items-center gap-2">
                   <span className="font-mono text-sm text-primary font-bold">main.move</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <Button variant="ghost" size="sm" onClick={() => toast({ title: "Resetting workspace..." })} className="text-xs hover:text-primary hover:bg-transparent">
                      <RefreshCw className="h-3 w-3 mr-2" /> RESET
                   </Button>
                   <Button size="sm" onClick={handleDeploy} className="bg-primary text-black hover:bg-white text-xs font-bold rounded-none h-8">
                      <Upload className="h-3 w-3 mr-2" /> DEPLOY
                   </Button>
                 </div>
               </div>
               
               {/* Replit Embed Placeholder */}
               <div className="flex-grow bg-[#1c2333] relative">
                 <iframe 
                   src="https://replit.com/@replit/Nodejs?embed=true" 
                   width="100%" 
                   height="100%" 
                   className="border-0"
                   title="Replit Embed"
                 />
               </div>
             </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
