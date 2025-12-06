import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Learn from "@/pages/Learn";
import Lesson from "@/pages/Lesson";
import Starters from "@/pages/Starters";
import Playground from "@/pages/Playground";
import TestnetTools from "@/pages/TestnetTools";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/learn" component={Learn} />
      <Route path="/learn/:id" component={Lesson} />
      <Route path="/starters" component={Starters} />
      <Route path="/playground" component={Playground} />
      <Route path="/testnet-tools" component={TestnetTools} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
