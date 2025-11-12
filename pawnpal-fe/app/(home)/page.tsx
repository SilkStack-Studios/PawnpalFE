import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
            <i className="arrow_right_up w-6 h-5" />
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
          <div className="flex flex-wrap items-center justify-center gap-10">
            {/* JIGGLE Logo */}
            <div className="flex items-center gap-3 text-[#1F2937] opacity-70">
              <i className="jiggle_logo w-6 h-6" aria-hidden />
              <i className="jiggle_name w-24 h-6" aria-hidden />
            </div>

            {/* Wishelp Logo */}
            <div className="flex items-center gap-3 text-[#1F2937] opacity-70">
              <i className="wishelp_logo w-6 h-6" aria-hidden />
              <i className="wishelp w-28 h-6" aria-hidden />
            </div>

            {/* resecurb Logo */}
            <div className="flex items-center gap-3 text-[#1F2937] opacity-70">
              <i className="resecurb_logo w-7 h-6" aria-hidden />
              <i className="resecurb w-30 h-6" aria-hidden />
            </div>

            {/* WELYTICS Logo */}
            <div className="flex items-center gap-3 text-[#1F2937] opacity-70">
              <i className="welytics_logo w-6 h-6" aria-hidden />
              <i className="welytics w-28 h-6" aria-hidden />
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

        <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Buy */}
          <Card
            className="bg-[#0B5C7E] text-white border-none rounded-[18px] p-8 md:p-10 min-h-[400px] transform transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl relative rotate-[-2deg]"
          >
            <CardContent className="p-0">
              <div className="text-white/80 text-2xl font-semibold mb-6">1</div>
              <CardTitle className="text-white text-2xl mb-4">Buy</CardTitle>
              <p className="text-white/85 leading-relaxed">
                Find What You Need. Browse verified listings from trusted sellers across
                Africa. From gadgets to fashion, get quality items at fair prices.
              </p>
            </CardContent>
          </Card>

          {/* Sell */}
          <Card
            className="bg-[#0B5C7E] text-white border-none rounded-[18px] p-8 md:p-10 min-h-[380px] transform transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl relative rotate-[1deg] md:mt-10"
          >
            <CardContent className="p-0">
              <div className="text-white/80 text-2xl font-semibold mb-6">2</div>
              <CardTitle className="text-white text-2xl mb-4">Sell</CardTitle>
              <p className="text-white/85 leading-relaxed">
                Turn Items into Cash. List your items in minutes and reach serious
                buyers. Spotlight your listing for faster sales and more visibility.
              </p>
            </CardContent>
          </Card>

          {/* Swap */}
          <Card
            className="bg-[#0B5C7E] text-white border-none rounded-[18px] p-8 md:p-10 min-h-[340px] transform transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl relative rotate-[-1deg] md:-mt-8"
          >
            <CardContent className="p-0">
              <div className="text-white/80 text-2xl font-semibold mb-6">3</div>
              <CardTitle className="text-white text-2xl mb-4">Swap</CardTitle>
              <p className="text-white/85 leading-relaxed">
                Trade What You Have. Exchange items with others easily, no cash
                needed. It’s the smarter, sustainable way to get what you want.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* We designed Pawnpal for people who trade with trust.  */}
      <div className="w-full flex flex-col items-center gap-10 px-28 py-24">

        <div className="flex items-center gap-2 bg-[#045A88] px-3 py-1 rounded-full self-start">
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
          <span className="text-white text-sm font-medium">Features</span>
        </div>

        <h3 className="text-5xl md:text-6xl font-bold text-[#1F2937] leading-tight self-start">
          We are designing Pawnpal for
          <br />
          people who trade with trust.
        </h3>

        {/* Features grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-3 auto-rows-fr">
          {/* Verified & Trusted Users */}
          <div className="md:col-span-4 [grid-row:span_2] bg-[#F3F4F6] rounded-xl border p-6 md:p-8 flex flex-col gap-4 hover:shadow-md transition">
            <div className="flex-1 w-full min-h-[320px] rounded-lg bg-gradient-to-br from-[#e7edf3] to-[#dfe7ee] relative overflow-hidden flex items-center justify-center">
              {/* ID Badge Illustration Placeholder */}
              <div className="relative w-48 h-64 bg-[#0B5C7E] rounded-xl shadow-lg border-2 border-white/20">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-20 bg-white/20 rounded-full border-2 border-white/30" />
                <div className="absolute top-28 left-1/2 -translate-x-1/2 w-32 h-40 bg-white/10 rounded-lg" />
                <div className="absolute top-6 right-6 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-8 bg-white/30 rounded-t-full" />
              </div>
            </div>
            <h4 className="text-xl font-semibold text-[#1F2937]">Verified &</h4>
            <h4 className="text-xl font-semibold text-[#1F2937] -mt-2">Trusted Users</h4>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              Every member is verified, so you always know who you're dealing with before the
              trade starts.
            </p>
          </div>

          {/* Multi-Trade Options (top right) */}
          <div className="md:col-span-7 bg-[#F3F4F6] rounded-xl border p-6 md:p-8 flex items-center justify-between hover:shadow-md transition">
            <div className="max-w-[60%]">
              <h4 className="text-xl font-semibold text-[#1F2937]">Multi-Trade</h4>
              <h4 className="text-xl font-semibold text-[#1F2937] -mt-2">Options</h4>
              <p className="text-sm text-[#6B7280] mt-2 leading-relaxed">
                Trade items, exchange services, or just help someone out. Pawnpal supports every kind
                of value.
              </p>
            </div>
            <div className="w-36 h-28 md:w-44 md:h-32 bg-gradient-to-br from-[#e7edf3] to-[#dfe7ee] rounded-lg border relative overflow-hidden flex items-center justify-center">
              <i className="trade w-full h-full" aria-hidden />
            </div>
          </div>

          {/* Ratings & Reviews (middle right) */}
          <div className="md:col-span-4 bg-[#F3F4F6] rounded-xl border p-6 md:p-8 flex flex-col gap-3 hover:shadow-md transition">
            <div className="w-full h-32 rounded-lg bg-gradient-to-br from-[#e7edf3] to-[#dfe7ee] relative flex items-center justify-center">
              <i className="review w-full h-full" aria-hidden />
            </div>
            <h4 className="text-xl font-semibold text-[#1F2937]">Ratings &</h4>
            <h4 className="text-xl font-semibold text-[#1F2937] -mt-2">Reviews</h4>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              Every successful trade adds to your rep, so great service, honesty, and trust actually matter here.
            </p>
          </div>
          
          {/* Escrow Protection (middle right) */}
          <div className="md:col-span-3 bg-[#F3F4F6] rounded-xl border p-6 md:p-8 flex flex-col gap-3 hover:shadow-md transition">
            <div className="w-full h-32 rounded-lg bg-gradient-to-br from-[#e7edf3] to-[#dfe7ee] relative flex items-center justify-center">
              {/* Wallet with padlock placeholder */}
              <div className="w-16 h-12 bg-[#0B5C7E]/20 rounded border border-[#0B5C7E]/30 relative">
                <div className="absolute top-1 right-1 w-4 h-4 bg-gray-400 rounded" />
              </div>
            </div>
            <h4 className="text-xl font-semibold text-[#1F2937]">Escrow</h4>
            <h4 className="text-xl font-semibold text-[#1F2937] -mt-2">Protection</h4>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              Pawnpal holds payments securely until both sides are happy. No scams, no stress, just fair trade.
            </p>
          </div>

          

          {/* Chat & Negotiate (bottom right) */}
          <div className="md:col-span-8 bg-[#F3F4F6] rounded-xl border p-6 md:p-12 flex items-center justify-between hover:shadow-md transition">
            <div className="max-w-[60%]">
              <h4 className="text-xl font-semibold text-[#1F2937]">Chat &</h4>
              <h4 className="text-xl font-semibold text-[#1F2937] -mt-2">Negotiate</h4>
              <p className="text-sm text-[#6B7280] mt-2 leading-relaxed">
                Instant chat lets you discuss deals, swap ideas, and agree on fair terms—like you're texting a friend.
              </p>
            </div>
            <div className="w-40 h-28 md:w-56 md:h-36 bg-gradient-to-br from-[#e7edf3] to-[#dfe7ee] rounded-lg border relative flex items-center justify-center">
              <i className="chat w-full h-full" />
            </div>
          </div>

          {/* Spotlight Listings (bottom right) */}
          <div className="md:col-span-3 bg-[#F3F4F6] rounded-xl border p-6 md:p-8 flex flex-col gap-3 hover:shadow-md transition">
            <div className="w-full h-32 rounded-lg bg-gradient-to-br from-[#e7edf3] to-[#dfe7ee] relative flex items-center justify-center">
              <i className="spotlight_listings w-full h-full"  />
            </div>
            <h4 className="text-xl font-semibold text-[#1F2937]">Spotlight</h4>
            <h4 className="text-xl font-semibold text-[#1F2937] -mt-2">Listings</h4>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              Boost visibility with Spotlight, the easiest way to put your listing in front of the right eyes, faster.
            </p>
          </div>
        </div>
      </div>

      {/* Everything you need to know */}
      <div className="w-full flex flex-col items-center gap-12 px-28 py-20">
        {/* FAQ Badge */}
        <div className="flex items-center gap-2 bg-[#045A88] px-3 py-1 rounded-full">
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
          <span className="text-white text-sm font-medium">FAQ</span>
        </div>

        <h2 className="text-5xl md:text-6xl font-bold text-[#1F2937] text-center leading-tight">
          Everything you need to know
        </h2>

        {/* Accordion */}
        <div className="w-full max-w-3xl">
          <Accordion type="multiple" defaultValue={["item-1", "item-2", "item-4"]} className="w-full">
            <AccordionItem value="item-1" className="border-b border-[#E5E7EB]">
              <AccordionTrigger className="text-left text-base font-semibold text-[#1F2937] hover:no-underline py-5">
                What exactly is Pawnpal?
              </AccordionTrigger>
              <AccordionContent className="text-[#4B5563] leading-relaxed pb-5">
                A community marketplace where people can buy, sell, or swap items and services. Think of it as a space to exchange value, whether that's a phone for a pair of sneakers or a skill for a fee.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-b border-[#E5E7EB]">
              <AccordionTrigger className="text-left text-base font-semibold text-[#1F2937] hover:no-underline py-5">
                How do I start trading?
              </AccordionTrigger>
              <AccordionContent className="text-[#4B5563] leading-relaxed pb-5">
                Just sign up, create a profile, and post what you're offering or what you need. Others can find your post, chat with you, and agree on a deal. You can also browse and message people directly from their listings.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-b border-[#E5E7EB]">
              <AccordionTrigger className="text-left text-base font-semibold text-[#1F2937] hover:no-underline py-5">
                Is it safe to trade on Pawnpal?
              </AccordionTrigger>
              <AccordionContent className="text-[#4B5563] leading-relaxed pb-5">
                Yes, Pawnpal is designed with safety in mind. Every member is verified, and our escrow system protects both buyers and sellers throughout the transaction process.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border-b border-[#E5E7EB]">
              <AccordionTrigger className="text-left text-base font-semibold text-[#1F2937] hover:no-underline py-5">
                What if someone doesn't deliver their end of the deal?
              </AccordionTrigger>
              <AccordionContent className="text-[#4B5563] leading-relaxed pb-5">
                Our escrow system ensures fairness. If something goes wrong, the payment stays secure until the issue is resolved. You can also report disputes, and our support team will step in to mediate.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="border-b border-[#E5E7EB]">
              <AccordionTrigger className="text-left text-base font-semibold text-[#1F2937] hover:no-underline py-5">
                How do I get my listing noticed?
              </AccordionTrigger>
              <AccordionContent className="text-[#4B5563] leading-relaxed pb-5">
                Use Spotlight Listings to boost your visibility. Spotlight puts your listing in front of the right eyes faster, helping you connect with serious buyers and traders more quickly.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      <div className="w-full px-28 py-20">
        <div className="w-full max-w-6xl mx-auto bg-[#045A88] rounded-2xl p-12 md:p-16 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border-2 border-white/20" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border-2 border-white/20" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-2 border-white/20" />
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-6 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Looking for a better way to sell or swap?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl">
              Pawnpal helps you connect, negotiate, and trade safely
            </p>
            <Button className="bg-white text-[#045A88] hover:bg-white/90 px-8 h-12 text-base font-medium rounded-md border border-[#045A88]">
              Join Waitlist
              <i className="arrow_right_up w-6 h-5" />
              </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
