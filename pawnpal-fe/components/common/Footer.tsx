import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="w-full px-28 pt-20 pb-[46px] flex flex-col gap-12">
      <div className="w-full flex flex-row items-start justify-between">
        <div className="w-max flex flex-col gap-16">
          <div className="flex flex-col items-start w-[244px] gap-2">
            <Logo className="min-w-[180px] w-[180px] min-h-11 h-11" />
            <p className="text-sm leading-[160%] text-black/50">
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
        <div className="w-max flex flex-row items-start gap-12">
          <div className="w-44 flex flex-col items-start gap-3">
            <p className="text-[24px] font-semibold text-black leading-[40.8px]">Quick Links</p>
            <div className="flex flex-col items-start">
              <a className="h-10 flex items-center text-black/50">Home</a>
              <a className="h-10 flex items-center text-black/50">About Us</a>
              <a className="h-10 flex items-center text-black/50">Contact Us</a>
              <a className="h-10 flex items-center text-black/50">Blog</a>
              <a className="h-10 flex items-center text-black/50">
                Help center
              </a>
            </div>
          </div>
          <div className="w-44 flex flex-col items-start gap-3">
            <p className="text-[24px] font-semibold text-black leading-[40.8px]">Resources</p>
            <div className="flex flex-col items-start">
              <a className="h-10 flex items-center text-black/50">Blog Posts</a>
              <a className="h-10 flex items-center text-black/50">FAQs</a>
              <a className="h-10 flex items-center text-black/50">
                User Guides
              </a>
              <a className="h-10 flex items-center text-black/50">
                Community Forum
              </a>
              <a className="h-10 flex items-center text-black/50">Feedbacks</a>
            </div>
          </div>
        </div>
        <div className="w-[384px] flex flex-col gap-[23px]">
          <div>
            <p className="text-[32px] font-semibold">Join our newsletter </p>
            <p className="text-sm text-black/50 leading-[160%]">
              Be the first to know when new features, stories, and updates drop.
              We’ll keep it short, pinky swear.
            </p>
          </div>
          <div className="w-full h-10 bg-primary"></div>
        </div>
      </div>
      <div className="w-full flex flex-row justify-between items-start border-t-0 pt-6">
        <p className="text-sm">© 2025 Pawnpal. All rights reserved.</p>
        <div className="flex flex-row items-center gap-6 h-10 text-black/50">
            <a className="cursor-pointer">Privacy Policy</a>
            <a className="cursor-pointer">Terms of service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
