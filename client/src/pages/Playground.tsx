import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Playground() {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow bg-[#1c2333]">
        <iframe 
           src="https://replit.com/@replit/Nodejs?embed=true" 
           width="100%" 
           height="100%" 
           className="border-0"
           title="Replit Playground"
         />
      </div>
    </div>
  );
}
