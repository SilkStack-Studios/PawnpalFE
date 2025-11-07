import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full h-full flex flex-col">
      {/* first view (landing view) */}
      <div className="w-full flex flex-col items-center gap-[60px] px-28 py-20">

        <div className="w-full flex flex-col items-center gap-10">
          {/* Avatars and Join Text */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <Avatar className="w-8 h-8 border-2 border-white">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=1" alt="Trader 1" />
                <AvatarFallback>U1</AvatarFallback>
              </Avatar>
              <Avatar className="w-8 h-8 border-2 border-white">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=2" alt="Trader 2" />
                <AvatarFallback>U2</AvatarFallback>
              </Avatar>
              <Avatar className="w-8 h-8 border-2 border-white">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=3" alt="Trader 3" />
                <AvatarFallback>U3</AvatarFallback>
              </Avatar>
              <Avatar className="w-8 h-8 border-2 border-white">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=4" alt="Trader 4" />
                <AvatarFallback>U4</AvatarFallback>
              </Avatar>
            </div>
            <p className="text-sm font-normal whitespace-nowrap" style={{ color: "rgba(4, 90, 136, 1)" }}>
              Join 25,000+ Happy Traders
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl font-bold text-[#1F2937] text-center leading-[1.1] tracking-tight">
            Buy, Sell & Exchange
            <br />
            Items with Ease
          </h1>

          {/* Description */}
          <p className="text-base text-[#1F2937] text-center max-w-2xl leading-relaxed">
            Join thousands of users trading everything from electronics to fashion on
            <br />
            Nigeria's most trusted marketplace.
          </p>

          {/* Join Waitlist Button */}
          <Button className="px-6 h-11 text-sm font-medium bg-[#045A88] hover:bg-[#045A88]/90 text-white rounded-md">
            Join Waitlist
            <p className="text-sm font-medium" style={{ color: "rgb(211, 47, 47)" }}>a</p>
          </Button>
        </div>

        {/* Big image of exchange of shoe for money - Placeholder */}
        <div className="w-full max-w-4xl h-[400px] bg-black rounded-lg flex items-center justify-center">
          <span className="text-white text-sm opacity-50">Image Placeholder</span>
        </div>

        {/* Trusted And Partnered By */}
        <div className="w-full flex flex-col items-center gap-6">
          <p className="text-sm text-[#1F2937] font-normal text-center">
            Trusted And Partnered By
          </p>
          <div className="flex items-center justify-center gap-8">
            {/* JIGGLE Logo */}
            <div className="flex items-center gap-2 text-[#1F2937]">
              <div className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center">
                <div className="w-4 h-4 flex gap-0.5">
                  <div className="w-0.5 h-full bg-gray-600"></div>
                  <div className="w-0.5 h-full bg-gray-600"></div>
                  <div className="w-0.5 h-full bg-gray-600"></div>
                  <div className="w-0.5 h-full bg-gray-600"></div>
                </div>
              </div>
              <span className="text-sm font-medium">JIGGLE</span>
            </div>

            {/* Wishelp Logo */}
            <div className="flex items-center gap-2 text-[#1F2937]">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-gray-600 rounded-full"></div>
              </div>
              <span className="text-sm font-medium">Wishelp</span>
            </div>

            {/* resecurb Logo */}
            <div className="flex items-center gap-2 text-[#1F2937]">
              <div className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs font-bold text-gray-600">R</span>
              </div>
              <span className="text-sm font-medium">resecurb</span>
            </div>

            {/* WELYTICS Logo */}
            <div className="flex items-center gap-2 text-[#1F2937]">
              <div className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center">
                <div className="w-4 h-4 flex items-end gap-0.5">
                  <div className="w-1 h-2 bg-gray-600"></div>
                  <div className="w-1 h-3 bg-gray-600"></div>
                  <div className="w-1 h-2 bg-gray-600"></div>
                  <div className="w-1 h-1 bg-gray-600"></div>
                </div>
              </div>
              <span className="text-sm font-medium">WELYTICS</span>
            </div>
          </div>
        </div>
      </div>

      {/* A smarter way to swap, sell, and Trade */}
      <div className="w-full flex flex-col items-center gap-12 px-[108px] py-20">
        {/* How it works label */}
        <div className="flex items-center justify-center gap-2 bg-[#045A88] px-4 py-1.5 rounded-full">
          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          <span className="text-sm text-white font-medium">How it works</span>
        </div>

        {/* Heading */}
        <h2 className="text-5xl md:text-6xl font-bold text-[#1F2937] text-center leading-tight">
          A smarter way to
          <br />
          swap, sell, and Trade
        </h2>

        <div>{/* Designed Cards */}</div>
      </div>

      {/* We designed Pawnpal for people who trade with trust.  */}
      <div className="w-full flex flex-col items-start gap-12 px-28 py-20">
        <div>{/* We designed Pawnpal for people who trade with trust. */}</div>
        <div>{/* Profile Cards */}</div>
      </div>

      {/* Everything you need to know */}
      <div className="w-full flex flex-col items-center gap-12 px-28 py-20">
        <div>{/* Everything you need to know */}</div>
        <div>{/* Accordion, Use ShadCn */}</div>
      </div>

      {/* Looking for a better way to swap */}
      <div className="w-full flex items-center px-28 py-20">
        {/* Looking for a better way to swap */}
      </div>
    </div>
  );
}
