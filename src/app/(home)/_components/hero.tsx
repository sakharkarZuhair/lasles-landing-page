import { heroImage } from "@/assets";
import Button from "@/components/button";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="flex items-center justify-between w-full my-20">
      <div className="flex flex-col gap-9">
        <h1 className="text-6xl leading-16 font-medium">
          Want anything to be <br /> easy with{" "}
          <span className="font-black">LaslesVPN.</span>
        </h1>
        <p className="text-sm font-medium text-[#4F5665] leading-7">
          Provide a network for all your needs with ease and fun using{" "}
          <span className="font-semibold">LaslesVPN</span>
          <br /> discover interesting features from us.
        </p>
        <div className="relative inline-block">
          {/* Glow */}
          <div className="absolute -bottom-3 left-27 -translate-x-1/2 w-[35%] h-3 bg-[#F53838] blur-xl opacity-60 rounded-full" />

          {/* Button */}
          <Button className="relative w-50 py-4">Get Started</Button>
        </div>
      </div>
      <Image
        src={heroImage}
        alt="Hero Image"
        className="h-100 w-150 object-contain"
      />
    </div>
  );
};

export default Hero;
