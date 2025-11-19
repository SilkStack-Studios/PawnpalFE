import { Button } from "../ui/button";
import Logo from "./Logo";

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
        <i className="hamburger-icon w-6 h-6 text-black min-md:hidden!" />
      </div>

      <Button className="px-4 h-9 text-sm font-medium max-md:hidden">Join Waitlist</Button>
    </nav>
  );
};

export default Navbar;
