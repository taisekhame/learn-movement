import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, ExternalLink, Copy } from "lucide-react";
import { Starter } from "@/lib/types";

export function StarterCard({ starter }: { starter: Starter }) {
  return (
    <Card className="flex flex-col h-full bg-card border border-border hover:border-primary transition-all duration-300 rounded-none">
      <CardHeader>
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-primary text-black rounded-none">
            <Rocket className="h-5 w-5" />
          </div>
        </div>
        <CardTitle className="text-xl font-bold uppercase">{starter.title}</CardTitle>
        <CardDescription className="text-gray-400">{starter.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {starter.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="rounded-none border-border text-gray-400 uppercase text-[10px] tracking-wider">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex gap-3 pt-4 border-t border-border">
        <Button variant="outline" size="sm" className="flex-1 rounded-none border-white/20 hover:border-primary hover:text-primary hover:bg-transparent">
          <Copy className="h-4 w-4 mr-2" /> Copy
        </Button>
        <Button size="sm" className="flex-1 rounded-none bg-white text-black hover:bg-primary font-bold">
          <ExternalLink className="h-4 w-4 mr-2" /> Replit
        </Button>
      </CardFooter>
    </Card>
  );
}
