import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { useParams } from "wouter";
import { mockLessons } from "@/lib/mockData";
import ReactMarkdown from "react-markdown";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Play, RefreshCw, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Lesson() {
  const { id } = useParams();
  const lesson = mockLessons.find((l) => l.id === id);
  const { toast } = useToast();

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
    <div className="h-screen flex flex-col overflow-hidden">
      <Navbar />
      <div className="flex-grow flex flex-col overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="flex-grow">
          
          {/* Left: Content */}
          <ResizablePanel defaultSize={40} minSize={30} className="bg-background border-r border-border/40">
            <ScrollArea className="h-full">
              <div className="p-8 prose prose-slate dark:prose-invert max-w-none">
                <ReactMarkdown>{lesson.content}</ReactMarkdown>
              </div>
            </ScrollArea>
          </ResizablePanel>
          
          <ResizableHandle />
          
          {/* Right: Code/Replit Embed */}
          <ResizablePanel defaultSize={60}>
             <div className="h-full flex flex-col">
               {/* Toolbar */}
               <div className="h-12 border-b border-border/40 flex items-center px-4 justify-between bg-muted/20">
                 <div className="flex items-center gap-2">
                   <span className="font-mono text-sm text-muted-foreground">main.move</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <Button variant="ghost" size="sm" onClick={() => toast({ title: "Resetting workspace..." })}>
                      <RefreshCw className="h-4 w-4 mr-2" /> Reset
                   </Button>
                   <Button variant="default" size="sm" onClick={handleDeploy}>
                      <Upload className="h-4 w-4 mr-2" /> Deploy to Testnet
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
                 {/* Overlay for demo purposes if needed, but iframe should work */}
               </div>
             </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
