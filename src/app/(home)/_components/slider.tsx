import { amazon, discord, netflix, reddit, spotify } from "@/assets";
import Image from "next/image";

const Slider = () => {
  return (
    <div className="w-full flex items-center justify-between">
      <Image src={netflix} alt="Netflix" className="h-24 w-60 object-contain" />
      <Image src={reddit} alt="Reddit" className="h-15 w-40 object-contain" />
      <Image
        src={amazon}
        alt="Amazon"
        className="h-50 w-55 object-contain mt-5"
      />
      <Image
        src={discord}
        alt="Discord"
        className="h-15 w-40 object-contain mt-2"
      />
      <Image src={spotify} alt="Spotify" className="h-10 w-50 object-contain" />
    </div>
  );
};

export default Slider;
