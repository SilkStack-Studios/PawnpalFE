import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";
import cardImg from "@/public/images/card-image.png";
import exchangeImg from "@/public/images/exchange-img.png";
import walletImg from "@/public/images/wallet-image.png";
import ratingImg from "@/public/images/rating-image.png";
import chatImg from "@/public/images/chat-image.png";
import arrowImage from "@/public/images/arrow-image.png";

import vector1 from "@/public/images/vector1.png";
import vector2 from "@/public/images/vector2.png";
import vector3 from "@/public/images/vector3.png";
import bannerImg from "@/public/images/bannerImg.png";
import rightArrowCurved from "@/public/images/right-arrow-curved.png";
import rightArrowCurvedInverted from "@/public/images/right-arrow-curved-invert.png";
import downArrowCurved from "@/public/images/down-arrow-curved.png";
import downArrowCurvedInverted from "@/public/images/down-arrow-curved-inverted.png";
import { WaitlistDialog } from "@/components/common/WaitlistDialog";

// to-do: remove all placeholder images and replace with actual images  
export default function Home() {
  return (
    <div className="w-full h-full flex flex-col">
      {/* first view (landing view) */}
      <div className="w-full flex flex-col items-center gap-[60px] max-sm:gap-7 px-28 max-sm:px-6 py-20 max-sm:py-12">
        <div className="w-full flex flex-col items-center">
          {/* Avatars and Join Text */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-4">
              <Avatar className="w-8 h-8 border-2 border-white">
                <AvatarImage
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=1"
                  alt="Trader 1"
                />
                <AvatarFallback>U1</AvatarFallback>
              </Avatar>
              <Avatar className="w-8 h-8 border-2 border-white">
                <AvatarImage
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=2"
                  alt="Trader 2"
                />
                <AvatarFallback>U2</AvatarFallback>
              </Avatar>
              <Avatar className="w-8 h-8 border-2 border-white">
                <AvatarImage
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=3"
                  alt="Trader 3"
                />
                <AvatarFallback>U3</AvatarFallback>
              </Avatar>
              <Avatar className="w-8 h-8 border-2 border-white">
                <AvatarImage
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=4"
                  alt="Trader 4"
                />
                <AvatarFallback>U4</AvatarFallback>
              </Avatar>
            </div>
            <p
              className="text-sm font-normal whitespace-nowrap"
              style={{ color: "rgba(4, 90, 136, 1)" }}
            >
              Join 25,000+ Happy Traders
            </p>
          </div>

          <div className="flex flex-col items-center gap-6 max-sm:gap-3 mt-5 max-sm:mt-3">
            {/* Main Heading */}
            <h1 className="text-[70px] max-sm:text-[30px]/[38.4px] max-md:text-[48px]/[60px] font-bold text-[#1F2937] text-center leading-[84px]">
              Buy, Sell & Exchange
              <br />
              Items with Ease
            </h1>

            {/* Description */}
            <p className="text-[20px]/[30px] max-md:text-base/[25px] max-sm:text-sm/[20px] text-[##000000] max-w-[740px] text-center">
              Join thousands of users trading everything from electronics to
              fashion on Nigeria&apos;s most trusted marketplace.
            </p>
          </div>

          {/* Join Waitlist Button */}
          <WaitlistDialog
            trigger={
              <Button className="px-6 h-11 max-sm:h-[39px] mt-8 max-sm:mt-5 text-base max-sm:text-sm font-medium bg-[#045A88] hover:bg-[#045A88]/90 text-white rounded-md whitespace-nowrap">
                Join Waitlist
                <i className="arrow_right_up size-[18px] shrink-0" />
              </Button>
            }
          />
        </div>

        {/* Big image of exchange of shoe for money - Placeholder */}
        <div className="w-full max-w-[1216px] h-[525px] relative max-md:h-[400px] max-sm:h-[246px] bg-[#045A88] rounded-lg flex items-center justify-center overflow-hidden">
          <div className="w-[212px] max-sm:w-[99.13px] h-[212px] max-sm:h-[99.13px] absolute left-0 top-0">
            <Image
              src={vector1}
              alt="vector1"
              fill
              className="object-contain"
            />
          </div>
          <div className="w-[636px] h-full absolute">
            <Image
              src={vector2}
              alt="vector2"
              fill
              className="object-contain"
            />
          </div>
          <div className="w-[212px] max-sm:w-[99.13px] h-[212px] max-sm:h-[99.13px] absolute right-0 bottom-0">
            <Image
              src={vector3}
              alt="vector3"
              fill
              className="object-contain"
            />
          </div>
          <div className="w-full h-[299px] absolute">
            <Image
              src={bannerImg}
              alt="bannerImg"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Trusted And Partnered By */}
        <div className="w-full flex flex-col items-center gap-6 max-sm:gap-2">
          <p className="text-base/[19.2px] max-sm:text-[8px]/[7.04px] text-[#00000080] font-medium text-center">
            Trusted And Partnered By
          </p>
          <div className="w-full flex sm:flex-wrap max-sm:flex-row items-center justify-center gap-[52px] max-sm:gap-[19px]">
            {/* JIGGLE Logo */}
            <i
              className="jiggle_logo w-[184px] h-12 max-sm:w-[67.45px] max-sm:h-[17.6px]"
              aria-hidden
            />

            {/* Wishelp Logo */}
            <i
              className="wishelp_logo w-[184px] h-12 max-sm:w-[67.45px] max-sm:h-[17.6px]"
              aria-hidden
            />

            {/* resecurb Logo */}
            <i
              className="resecurb_logo w-[184px] h-12 max-sm:w-[67.45px] max-sm:h-[17.6px]"
              aria-hidden
            />

            {/* WELYTICS Logo */}
            <i
              className="welytics_logo w-[184px] h-12 max-sm:w-[67.45px] max-sm:h-[17.6px]"
              aria-hidden
            />
          </div>
        </div>
      </div>

      {/* A smarter way to swap, sell, and Trade */}
      <div className="w-full flex flex-col items-center gap-12 px-28 py-20 max-sm:px-6 max-sm:py-12">
        {/* How it works label */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-2 bg-[#045A88] px-4 py-1.5 rounded-full">
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            <span className="text-xs text-white font-medium">How it works</span>
          </div>

          {/* Heading */}
          <h2 className="text-[56px] max-sm:text-[24px]/[30px] max-md:text-[48px]  max-w-[650px] leading-[62px] font-semibold text-[#000000] text-center">
            A smarter way to swap, sell, and Trade
          </h2>
        </div>

        <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-3 gap-8 max-sm:gap-5 relative">
          <div className="w-[123.29px] h-[32.01px] absolute top-[35px] left-[25.4%] z-10 max-md:hidden">
            <Image
              src={rightArrowCurved}
              alt="Right Arrow Curved"
              fill
              className="object-contain"
            />
          </div>
          <div className="w-[123.66px] h-[39px] absolute bottom-20 left-[58.9%] z-10 max-md:hidden">
            <Image
              src={rightArrowCurvedInverted}
              alt="Right Arrow Curved"
              fill
              className="object-contain"
            />
          </div>
          <div className="w-5 h-[120px] absolute max-sm:top-[291px] max-md:top-[370px] right-[22.8px] z-10 md:hidden">
            <Image
              src={downArrowCurved}
              alt="Down Arrow Curved"
              fill
              className="object-contain"
            />
          </div>
          <div className="w-5 h-[120px] absolute max-sm:bottom-[292.43px] max-md:bottom-[370px] left-[64.92px] z-10 md:hidden">
            <Image
              src={downArrowCurvedInverted}
              alt="Down Arrow Curved"
              fill
              className="object-contain"
            />
          </div>
          {/* Buy */}
          <Card className="bg-[#0B5C7E] text-white border-none rounded-8 px-[24.82px] py-[35.16] max-[995px]:py-[5px] max-[995px]:px-[15px] max-md:py-[30.63px] max-md:px-[30.72px] h-[420px] max-sm:h-[338px] transform transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl relative rotate-[-2deg]">
            <CardContent className="p-0">
              <div className="text-white text-[64px] font-normal mb-[19.98px] max-[995px]:mb-0 max-[995px]:text-[50px]">
                1
              </div>
              <CardTitle className="text-white text-[28px] font-bold mb-[3.98px]">
                Buy
              </CardTitle>
              <p className="text-[#C8C7D8] text-[18px]/[24px] max-[995px]:text-base font-medium">
                Find What You Need. Browse verified listings from trusted
                sellers across Africa. From gadgets to fashion, get quality
                items at fair prices.
              </p>
            </CardContent>
          </Card>

          {/* Sell */}
          <Card className="bg-[#0B5C7E] text-white border-none rounded-8 px-[24.82px] py-[35.16] max-[995px]:py-[5px] max-[995px]:px-[15px] max-md:py-[30.63px] max-md:px-[30.72px] h-[420px] max-sm:h-[338px] transform transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl relative rotate-[1deg] md:mt-10">
            <CardContent className="p-0">
              <div className="text-white text-[64px] font-normal mb-[19.98px] max-[995px]:mb-0 max-[995px]:text-[50px]">
                2
              </div>
              <CardTitle className="text-white text-[28px] font-bold mb-[3.98px]">
                Sell
              </CardTitle>
              <p className="text-[#C8C7D8] text-[18px]/[24px] max-[995px]:text-base font-medium">
                Turn Items into Cash List your items in minutes and reach
                serious buyers. Spotlight your listing for faster sales and more
                visibility.
              </p>
            </CardContent>
          </Card>

          {/* Swap */}
          <Card className="bg-[#0B5C7E] text-white border-none rounded-8 px-[24.82px] py-[35.16] max-[995px]:py-[5px] max-[995px]:px-[15px] max-md:py-[30.63px] max-md:px-[30.72px] h-[420px] max-sm:h-[338px] transform transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl relative rotate-[1deg] md:-mt-8">
            <CardContent className="p-0">
              <div className="text-white text-[64px] font-normal mb-[19.98px] max-[995px]:mb-0 max-[995px]:text-[50px]">
                3
              </div>
              <CardTitle className="text-white text-[28px] font-bold mb-[3.98px]">
                Swap
              </CardTitle>
              <p className="text-[#C8C7D8] text-[18px]/[24px] max-[995px]:text-base font-medium">
                Trade What You Have Exchange items with others easily, no cash
                needed. It’s the smarter, sustainable way to get what you want.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* We designed Pawnpal for people who trade with trust.  */}
      <div className="w-full flex flex-col items-center gap-10 px-28 py-24 max-sm:px-6 max-sm:py-12">
        <div className="w-full flex flex-col gap-4">
          <div className="flex items-center gap-2 bg-[#045A88] px-3 py-1 rounded-full self-start">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
            <span className="text-white text-sm font-medium">Features</span>
          </div>

          <h3 className="text-[56px] max-sm:text-[24px]/[30px] max-md:text-[48px]/[60px] font-bold text-[#1F2937] leading-[62px] self-start">
            We are designing Pawnpal for <br className="max-md:hidden" />
            people who trade with trust.
          </h3>
        </div>

        {/* Features grid */}
        <div className="w-full flex flex-col gap-3 max-md:gap-6">
          <div className="w-full h-[528px] max-md:h-max flex flex-row max-md:flex-col gap-3 max-md:gap-6">
            <div className="max-[1355px]:w-1/3 max-md:w-full max-md:h-[338px] w-[361px] flex h-full bg-[#E5E7EB] rounded-[12px] items-end overflow-hidden relative">
              <div className="w-[277.77px] max-md:w-[180px] h-[319.81px] max-md:h-[207px] absolute top-0 right-0">
                <Image
                  src={cardImg}
                  alt="Verified & Trusted Users"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-3 w-full px-6 pb-5 max-md:px-[22px] max-md:py-5 self-end max-md:w-full">
                <p className="w-[215px] font-medium text-[#000000] text-[28px]/[32px] max-md:text-[24px]/[29px]">
                  Verified & Trusted Users
                </p>
                <p className="text-sm/[20px] max-md:text-xs/[20px] text-[#00000080] font-light">
                  Every member is verified, so you always know who you’re
                  dealing with before the trade starts.
                </p>
              </div>
            </div>
            <div className="h-full flex-1 flex flex-col max-[1355px]:w-2/3 max-md:w-full gap-3 max-md:gap-6">
              <div className="w-full md:flex-1 max-md:h-[338px] flex bg-[#E5E7EB] rounded-[12px] items-end justify-start overflow-hidden relative">
                <div className="w-[368px] max-md:w-[267.47] h-full max-md:h-[230.5px] max-md:-top-5 absolute right-[95px] max-md:-right-6">
                  <Image
                    src={exchangeImg}
                    alt="Multi-Trade Options"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col gap-3 px-6 pb-5 max-md:px-[22px] max-md:py-[26px] w-[313px] max-md:w-full">
                  <p className="w-[215px] text-[#000000] font-medium text-[28px]/[32px] max-md:text-[24px]/[29px]">
                    Multi-Trade Options
                  </p>
                  <p className="text-sm/[20px] max-md:text-xs/[20px] text-[#00000080] font-light">
                    Trade items, exchange services, or just help someone out.
                    Pawnpal supports every kind of value.
                  </p>
                </div>
              </div>
              <div className="h-[250px] max-md:h-max flex flex-row max-md:flex-col gap-3 max-md:gap-6 w-full">
                <div className="h-full max-[1355px]:w-1/2 max-md:w-full max-md:h-[338px] md:flex-1 bg-[#E5E7EB] rounded-[12px] items-start justify-start overflow-hidden relative">
                  <div className="w-[190.94px] max-md:w-[182px] h-[208.29] max-md:h-[204px] absolute -right-1 md:top-[31px] max-md:bottom-0 max-md:-right-1">
                    <Image
                      src={walletImg}
                      alt="Escrow Protection"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-3 pl-6 pt-6 max-md:px-[22px] max-md:py-5 w-[250px] max-md:w-full">
                    <p className="w-[215px] max-md:w-[194px] text-[#000000] font-medium text-[28px]/[32px] max-md:text-[24px]/[29px]">
                      Escrow Protection
                    </p>
                    <p className="text-sm/[20px] max-md:text-xs/[20px] text-[#00000080] font-light">
                      Pawnpal holds payments securely until both sides are
                      happy. No scams, no stress, just fair trade.
                    </p>
                  </div>
                </div>
                <div className="h-full max-[1355px]:w-1/2 md:max-w-[372px] max-md:h-[338px] max-md:w-full flex w-[372px] bg-[#E5E7EB] rounded-[12px] items-start justify-start overflow-hidden relative">
                  <div className="w-[165px] max-md:w-[185px] h-[205.35] max-md:h-[214px] absolute -right-1 md:top-[44.65px] max-md:-bottom-2 max-md:-right-2">
                    <Image
                      src={ratingImg}
                      alt="Ratings & Reviews"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-3 pl-6 pt-6 max-md:px-[22px] max-md:py-5 w-[253px] max-md:w-full">
                    <p className="w-[215px] max-md:w-[194px] font-medium text-[#000000] text-[28px]/[32px] max-md:text-[24px]/[29px]">
                      Ratings & Reviews
                    </p>
                    <p className="text-sm/[20px] max-md:text-xs/[20px] text-[#00000080] font-light w-52 max-md:w-full">
                      Every successful trade adds to your rep, so great service,
                      honesty, and trust actually matter here
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full h-[266px] max-md:h-max flex flex-row max-md:flex-col gap-3 max-md:gap-6">
            <div className="max-[1355px]:w-2/3 max-md:w-full max-md:h-[338px] h-full md:flex-1 flex bg-[#E5E7EB] rounded-[12px] items-end justify-start max-md:items-start overflow-hidden relative">
              <div className="w-[368px] max-md:h-[204px] h-[291px] max-md:w-[186px] absolute right-[74px]  md:top-0 max-md:-bottom-10 max-md:right-0">
                <Image
                  src={chatImg}
                  alt="Chat & Negotiate"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-3 px-6 max-md:px-[22px] py-5 w-[313px] max-md:w-full">
                <p className="w-[216px] max-md:w-[194px] text-[#000000] font-medium text-[28px]/[32px] max-md:text-[24px]/[29px]">
                  Chat & Negotiate
                </p>
                <p className="text-sm/[20px] max-md:text-xs/[20px] text-[#00000080] font-light">
                  Instant chat lets you discuss deals, swap ideas, and agree on
                  fair terms, like you’re texting a friend.
                </p>
              </div>
            </div>
            <div className="max-[1355px]:min-w-1/3 max-md:w-full max-md:h-[338px] h-full min-w-[372px] bg-[#E5E7EB] rounded-[12px] flex items-start justify-start overflow-hidden relative">
              <div className="w-[141px] h-[178] absolute right-0 bottom-0">
                <Image
                  src={arrowImage}
                  alt="Spotlight Listings"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-3 px-6 pt-6 max-md:px-[22px] max-sm:py-5 w-[227px] max-md:w-full">
                <p className="w-[236px] max-md:w-[194px] text-[#000000] font-medium text-[28px]/[32px] max-md:text-[24px]/[29px]">
                  Spotlight Listings
                </p>
                <p className="text-sm/[20px] max-md:text-xs/[20px] text-[#00000080] font-light">
                  Boost visibility with Spotlight, the easiest way to put your
                  listing in front of the right eyes, faster.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Everything you need to know */}
      <div className="w-full flex flex-col items-center gap-8 px-[213px] max-[1140px]:px-28 py-20 max-sm:px-6 max-sm:py-12">
        {/* FAQ Badge */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 bg-[#045A88] px-3 py-1 rounded-full">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
            <span className="text-white text-sm font-medium">FAQ</span>
          </div>

          <h2 className="text-[56px] max-sm:text-[24px]/[30px] max-md:text-[48px]  max-w-[650px] leading-[62px] font-semibold text-[#000000] text-center">
            Everything you need to know
          </h2>
        </div>

        {/* Accordion */}
        <div className="w-full">
          <Accordion
            type="multiple"
            defaultValue={["item-1", "item-2", "item-4"]}
            className="w-full flex flex-col gap-2 max-sm:gap-[5.11px]"
          >
            <AccordionItem
              value="item-1"
              className="flex flex-col items-start px-8 max-sm:px-3 border-none"
            >
              <AccordionTrigger className="text-left w-full text-2xl max-sm:text-base font-semibold text-[#1F2937] hover:no-underline flex flex-row-reverse justify-end gap-2.5 items-center">
                What exactly is Pawnpal?
              </AccordionTrigger>
              <AccordionContent className="text-[#4B5563] text-[18px] leading-relaxed pb-5 max-sm:pb-3 pl-11 max-sm:pl-7 max-sm:text-xs/[20px]">
                A community marketplace where people can buy, sell, or swap
                items and services. Think of it as a space to exchange value,
                whether that&apos;s a phone for a pair of sneakers or a skill for a
                fee.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-2"
              className="flex flex-col items-start px-8 max-sm:px-3 border-none"
            >
              <AccordionTrigger className="text-left w-full text-2xl max-sm:text-base font-semibold text-[#1F2937] hover:no-underline flex flex-row-reverse justify-end gap-2.5 items-center">
                How do I start trading?
              </AccordionTrigger>
              <AccordionContent className="text-[#4B5563] text-[18px] leading-relaxed pb-5 max-sm:pb-3 pl-11 max-sm:pl-7 max-sm:text-xs/[20px]">
                Just sign up, create a profile, and post what you’re offering or
                what you need. Others can find your post, chat with you, and
                agree on a deal. You can also browse and message people directly
                from their listings.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-3"
              className="flex flex-col items-start px-8 max-sm:px-3 border-none"
            >
              <AccordionTrigger className="text-left w-full text-2xl max-sm:text-base font-semibold text-[#1F2937] hover:no-underline flex flex-row-reverse justify-end gap-2.5 items-center">
                Is it safe to trade on Pawnpal?
              </AccordionTrigger>
              <AccordionContent className="text-[#4B5563] text-[18px] leading-relaxed pb-5 max-sm:pb-3 pl-11 max-sm:pl-7 max-sm:text-xs/[20px]">
                Yes, Pawnpal is designed with safety in mind. Every member is
                verified, and our escrow system protects both buyers and sellers
                throughout the transaction process.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-4"
              className="flex flex-col items-start px-8 max-sm:px-3 border-none"
            >
              <AccordionTrigger className="text-left w-full text-2xl max-sm:text-base font-semibold text-[#1F2937] hover:no-underline flex flex-row-reverse justify-end gap-2.5 items-center">
                What if someone doesn’t deliver their end of the deal?
              </AccordionTrigger>
              <AccordionContent className="text-[#4B5563] text-[18px] leading-relaxed pb-5 max-sm:pb-3 pl-11 max-sm:pl-7 max-sm:text-xs/[20px]">
                Our escrow system ensures fairness. If something goes wrong, the
                payment stays secure until the issue is resolved. You can also
                report disputes, and our support team will step in to mediate.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-5"
              className="flex flex-col items-start px-8 max-sm:px-3 border-none"
            >
              <AccordionTrigger className="text-left w-full text-2xl max-sm:text-base font-semibold text-[#1F2937] hover:no-underline flex flex-row-reverse justify-end gap-2.5 items-center">
                How do I get my listing noticed?
              </AccordionTrigger>
              <AccordionContent className="text-[#4B5563] text-[18px] leading-relaxed pb-5 max-sm:pb-3 pl-11 max-sm:pl-7 max-sm:text-xs/[20px]">
                Use Spotlight Listings to boost your visibility. Spotlight puts
                your listing in front of the right eyes faster, helping you
                connect with serious buyers and traders more quickly.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      <div className="w-full px-28 py-20 max-sm:px-6 max-sm:py-12">
        <div className="w-full mx-auto max-h-[530px] max-sm:h-[164px] flex items-center justify-center h-[530px] bg-[#045A88] rounded-2xl relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute h-full w-[92.27%] bg-[#FFFFFF0A] border border-[#FFFFFF0D] rounded-[620px]"></div>
          <div className="absolute h-full w-[78.9%] bg-[#FFFFFF0A] border border-[#FFFFFF0D] rounded-[479.5px]"></div>

          <div className="absolute h-full w-[63.65%] bg-[#FFFFFF0A] border border-[#FFFFFF0D] rounded-[387.29px]"></div>

          {/* Content */}
          <div className="relative z-10 w-[728px] max-sm:w-[193px] flex flex-col items-center gap-4 max-sm:gap-2 text-center">
            <h2 className="text-[64px]/[69.12px] max-sm:text-base/[20px] max-sm:tracking-normal font-semibold tracking-[-2.02px] text-white">
              Looking for a better way to sell or swap?
            </h2>
            <p className="text-[15px]/[32px] max-sm:text-[8px]/[12px] max-sm:tracking-normal text-[#FAFAFA99] tracking-[0.2px]">
              Pawnpal helps you connect, negotiate, and trade safely
            </p>
            <WaitlistDialog
              trigger={
                <Button className="bg-white text-[#000000] hover:bg-white/90 px-5 max-sm:px-[5px] h-12 max-sm:h-[18.13px] text-base max-sm:text-[6.4px] font-medium rounded-md max-sm:rounded-[3.55px] whitespace-nowrap">
                  Join Waitlist
                  <i className="arrow_right_up w-6 h-5 max-sm:size-[7.47px] shrink-0" />
                </Button>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
