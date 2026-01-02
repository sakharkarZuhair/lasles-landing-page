import { globalNetworkImage } from "@/assets";
import Image from "next/image";

const GlobalNetwork = () => {
  return (
    <div className="my-30 h-75 w-full flex flex-col justify-start items-center relative">
      <h3 className="font-semibold text-3xl leading-10 text-[#0B132A] text-center">
        Huge Global Network <br /> of Fast VPN
      </h3>
      <p className="text-center text-[15px] font-medium text-[#4F5665] leading-6 mt-5">
        See LaslesVPN everywhere to make it easier for you when you move <br />{" "}
        locations.
      </p>

      <Image
        src={globalNetworkImage}
        alt="Global Network"
        className="w-[80%] h-150 object-contain mt-51 absolute"
      />
    </div>
  );
};

export default GlobalNetwork;
