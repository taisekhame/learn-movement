import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Activity } from "lucide-react";

export default function TestnetTools() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container px-4 md:px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Testnet Explorer</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            View transactions, blocks, and account states on the Movement Testnet.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Search Chain</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input placeholder="Search by Address / Tx Hash / Block Height" className="flex-grow font-mono" />
              <Button>
                <Search className="h-4 w-4 mr-2" /> Search
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                <CardTitle>Recent Transactions</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between border-b border-border/40 pb-4 last:border-0 last:pb-0">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-sm text-primary">0x123...abc</span>
                      <span className="text-xs text-muted-foreground">2 mins ago</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 text-xs px-2 py-1 rounded-full">Success</span>
                      <span className="font-mono text-sm">Script::run</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
