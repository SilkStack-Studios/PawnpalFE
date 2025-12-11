"use client";
import { Button } from "../ui/button";
import Logo from "./Logo";
import { WaitlistDialog } from "./WaitlistDialog";
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
  DrawerClose,
} from "../ui/drawer";

// To-do: When Other Pages Are Ready Change <a> to <Link>
// To-do: Remove shadow-2xs from nav, it's only there to mark where nav

const Navbar = () => {
  return (
    <nav className="w-full min-h-[87px]! h-[87px] flex flex-row items-center justify-between bg-white px-28 max-sm:px-6 shadow-2xs">
      <div className="flex flex-row items-center gap-[31px] max-md:w-full max-md:justify-between">
        <Logo className="w-[102px] max-sm:h-[89px] max min-h-5 h-5" />
        <div className="flex flex-row items-center max-md:hidden">
          <a className="h-9 flex items-center px-4 text-[#1F2937] text-xs font-medium cursor-pointer">
            Home
          </a>
          <a className="h-9 flex items-center px-4 text-[#1F2937] text-xs font-medium cursor-pointer">
            Resouces
          </a>
          <a className="h-9 flex items-center px-4 text-[#1F2937] text-xs font-medium cursor-pointer">
            About
          </a>
        </div>
        <Drawer direction="right">
          <DrawerTrigger asChild>
            <button
              className="hamburger-icon w-6 h-6 text-black min-md:hidden!"
              aria-label="Open menu"
            />
          </DrawerTrigger>
          <DrawerContent className="w-[88vw] max-w-[360px] h-full p-8 sm:p-10 rounded-none rounded-l-2xl">
            <div className="flex flex-col gap-10 text-left h-full">
              <div className="flex justify-end">
                <DrawerClose aria-label="Close menu" className="text-[#1F2937] hover:text-[#111827]">
                  ✕
                </DrawerClose>
              </div>

              <div className="flex flex-col gap-8 text-[#1F2937]">
                <a className="text-[32px] font-semibold leading-none">Home</a>
                <a className="text-[32px] font-semibold leading-none">Resource</a>
                <a className="text-[32px] font-semibold leading-none">About</a>
              </div>

              <div className="border-t border-[#E5E7EB]" />

              <WaitlistDialog
                trigger={
                  <Button className="w-full h-[72px] text-[28px] font-semibold bg-[#045A88] hover:bg-[#045A88]/90 text-white rounded-[20px] whitespace-nowrap">
                    Join Waitlist
                    <i className="arrow_right_up size-[20px] shrink-0" />
                  </Button>
                }
              />
            </div>
          </DrawerContent>
        </Drawer>
      </div>

      <WaitlistDialog
        trigger={
          <Button className="px-4 h-9 text-sm font-medium max-md:hidden whitespace-nowrap">
            Join Waitlist
            <i className="arrow_right_up size-[14px] shrink-0" />
          </Button>
        }
      />
    </nav>
  );
};

export default Navbar;
