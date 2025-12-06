import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Playground() {
  return (
    <div className="h-screen flex flex-col bg-black">
      <Navbar />
      <div className="flex-grow bg-[#1c2333] relative">
        {/* Using Bash template as a base for Move environment until a specific one is available */}
        <iframe 
           src="https://replit.com/@replit/Bash?embed=true" 
           width="100%" 
           height="100%" 
           className="border-0"
           title="Move Playground"
         />
      </div>
    </div>
  );
}
