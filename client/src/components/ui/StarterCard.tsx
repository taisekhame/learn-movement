import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, ExternalLink, Copy } from "lucide-react";
import { Starter } from "@/lib/types";

export function StarterCard({ starter }: { starter: Starter }) {
  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Rocket className="h-5 w-5 text-primary" />
          </div>
        </div>
        <CardTitle className="text-xl">{starter.title}</CardTitle>
        <CardDescription>{starter.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {starter.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs font-normal">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 pt-4 border-t border-border/40">
        <Button variant="outline" size="sm" className="flex-1">
          <Copy className="h-4 w-4 mr-2" /> Copy
        </Button>
        <Button size="sm" className="flex-1">
          <ExternalLink className="h-4 w-4 mr-2" /> Open in Replit
        </Button>
      </CardFooter>
    </Card>
  );
}
