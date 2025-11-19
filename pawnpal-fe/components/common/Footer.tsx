import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="w-full px-28 pt-20 max-sm:px-6 max-sm:pt-12 pb-[46px] max-sm:pb-[15px] flex flex-col gap-12">
      <div className="w-full flex flex-row max-[961px]:flex-col items-start justify-between gap-5!">
        <div className="w-max max-[961px]:w-full flex flex-col gap-16 max-[961px]:gap-6">
          <div className="flex flex-col items-start min-[1101px]:w-[244px] gap-2">
            <Logo className="min-w-[180px] w-[180px] max-sm:w-[327px] min-h-11 h-11" />
            <p className="text-sm leading-[160%] text-black/50 max-[1101px]:text-[12px]">
              Connecting people who help each other, no matter the distance.
            </p>
          </div>
          <div className="flex flex-row items-center gap-1.5">
            <i className="facebook-icon size-8 shrink-0 text-[#262121]" />
            <i className="twitter-icon size-8 shrink-0 text-[#262121]" />
            <i className="linkedin-icon size-8 shrink-0 text-[#262121]" />
            <i className="insta-icon size-8 shrink-0 text-[#262121]" />
          </div>
        </div>
        <div className="w-max max-[961px]:w-full flex flex-row items-start gap-12 max-[1101px]:gap-8 max-sm:gap-10">
          <div className="w-44 max-[1101px]:w-34 max-sm:w-[114px] flex flex-col items-start gap-3">
            <p className="text-[24px] max-[1101px]:text-[16px] font-semibold text-black leading-[40.8px] max-sm:text-sm">
              Quick Links
            </p>
            <div className="flex flex-col items-start">
              <a className="h-10 max-[1101px]:h-[30px] max-sm:h-[26px] max-[1101px]:text-sm max-sm:text-xs flex items-center text-black/50">
                Home
              </a>
              <a className="h-10 max-[1101px]:h-[30px] max-sm:h-[26px] max-[1101px]:text-sm max-sm:text-xs flex items-center text-black/50">
                About Us
              </a>
              <a className="h-10 max-[1101px]:h-[30px] max-sm:h-[26px] max-[1101px]:text-sm max-sm:text-xs flex items-center text-black/50">
                Contact Us
              </a>
              <a className="h-10 max-[1101px]:h-[30px] max-sm:h-[26px] max-[1101px]:text-sm max-sm:text-xs flex items-center text-black/50">
                Blog
              </a>
              <a className="h-10 max-[1101px]:h-[30px] max-sm:h-[26px] max-[1101px]:text-sm max-sm:text-xs flex items-center text-black/50">
                Help center
              </a>
            </div>
          </div>
          <div className="w-44 max-[1101px]:w-34 max-sm:w-40 flex flex-col items-start gap-3">
            <p className="text-[24px] max-[1101px]:text-[16px] font-semibold text-black leading-[40.8px] max-sm:text-sm">
              Resources
            </p>
            <div className="flex flex-col items-start">
              <a className="h-10 max-[1101px]:h-[30px] max-sm:h-[26px] max-[1101px]:text-sm max-sm:text-xs flex items-center text-black/50">
                Blog Posts
              </a>
              <a className="h-10 max-[1101px]:h-[30px] max-sm:h-[26px] max-[1101px]:text-sm max-sm:text-xs flex items-center text-black/50">
                FAQs
              </a>
              <a className="h-10 max-[1101px]:h-[30px] max-sm:h-[26px] max-[1101px]:text-sm max-sm:text-xs flex items-center text-black/50">
                User Guides
              </a>
              <a className="h-10 max-[1101px]:h-[30px] max-sm:h-[26px] max-[1101px]:text-sm max-sm:text-xs flex items-center text-black/50">
                Community Forum
              </a>
              <a className="h-10 max-[1101px]:h-[30px] max-sm:h-[26px] max-[1101px]:text-sm max-sm:text-xs flex items-center text-black/50">
                Feedbacks
              </a>
            </div>
          </div>
        </div>
        <div className="w-[384px] max-[961px]:w-full flex flex-col gap-[23px]">
          <div className="flex flex-col gap-3">
            <p className="text-[32px] font-semibold max-[1101px]:text-[24px] max-sm:text-sm leading-tight max-[961px]:leading-normal">
              Join our newsletter{" "}
            </p>
            <p className="text-sm text-black/50 leading-[160%] max-sm:text-xs max-[1101px]:text-[12px]">
              Be the first to know when new features, stories, and updates drop.
              We’ll keep it short, pinky swear.
            </p>
          </div>
          <div className="focus:outline-transparent flex h-10 w-full rounded-[8px] bg-[#E6F0F580] overflow-hidden">
          <div className="flex flex-row items-center gap-3 w-full bg-[#E6F0F580]">
            <Input
              id="password"
              placeholder="Enter your email"
              className="focus:outline-transparent bg-[#E6F0F580] placeholder:text-[#00000080] placeholder:text-sm shadow-none peer pl-3 pr-0 m-0 py-0 focus-visible:ring-0 focus-visible:ring-offset-0 border-none h-full font-normal text-black flex-1"
              type="email"
            />

            <Button className="text-sm w-max px-3 h-[30px] rounded-[8px]">Subscribe</Button>
          </div>
          </div>
        </div>
      </div>
      <div className="w-full flex flex-row max-[961px]:flex-col-reverse max-[961px]:gap-6 max-[961px]:items-center justify-between items-start border-t-0 pt-6">
        <p className="text-sm">© 2025 Pawnpal. All rights reserved.</p>
        <div className="flex flex-row items-center max-[961px]:gap-[86px] gap-6 h-10 text-black/50">
          <a className="cursor-pointer">Privacy Policy</a>
          <a className="cursor-pointer">Terms of service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
