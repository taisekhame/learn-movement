import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, ExternalLink, Github, Code2 } from "lucide-react";
import { Starter } from "@/lib/types";

export function StarterCard({ starter }: { starter: Starter }) {
  return (
    <Card className="flex flex-col h-full bg-[#0a0a0a] border border-white/10 hover:border-primary transition-all duration-300 rounded-xl overflow-hidden group">
      <CardHeader className="bg-white/5 pb-6">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-primary/20 text-primary rounded-lg">
            <Code2 className="h-6 w-6" />
          </div>
          <div className="flex gap-2">
             {starter.tags.slice(0, 1).map(tag => (
               <Badge key={tag} variant="secondary" className="bg-white/10 text-white hover:bg-primary hover:text-black transition-colors uppercase text-[10px] tracking-wider font-bold border-0">
                 {tag}
               </Badge>
             ))}
          </div>
        </div>
        <CardTitle className="text-xl font-bold uppercase tracking-tight group-hover:text-primary transition-colors">
          {starter.title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-grow pt-6">
         <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
           {starter.description}
         </p>
      </CardContent>
      
      <CardFooter className="flex gap-3 pt-4 pb-6 px-6 border-t border-white/5">
        <Button variant="outline" size="sm" className="flex-1 rounded-lg border-white/20 hover:border-white hover:bg-transparent text-white font-bold">
          <Github className="h-4 w-4 mr-2" /> GitHub
        </Button>
        <Button size="sm" className="flex-1 rounded-lg bg-primary text-black hover:bg-white font-bold">
          <ExternalLink className="h-4 w-4 mr-2" /> Replit
        </Button>
      </CardFooter>
    </Card>
  );
}
