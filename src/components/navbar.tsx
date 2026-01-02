import { logo } from "@/assets";
import Image from "next/image";
import Button from "./button";
import { navList } from "@/lib/utils";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between bg-transparent py-3">
      <Image className="h-9 w-29 object-contain" src={logo} alt="Logo" />
      <NavList />
      <div className="flex items-center gap-2">
        <Button variant="ghost" className="rounded-full px-10">
          Sign In
        </Button>
        <Button variant="outline" className="rounded-full px-10">
          Sign Up
        </Button>
      </div>
    </div>
  );
};

const NavList = () => {
  return (
    <ul className="flex items-center gap-10">
      {navList.map((value, key) => (
        <li
          className="text-[#4F5665] text-[15px] font-medium cursor-pointer"
          key={key}
        >
          {value.title}
        </li>
      ))}
    </ul>
  );
};

export default Navbar;
