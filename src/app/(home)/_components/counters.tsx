import { countingList } from "@/lib/utils";
import Image from "next/image";

interface CountingProps {
  image: string;
  title: string;
  count: string;
}

const Counters = () => {
  return (
    <div className="max-w-6xl w-full bg-linear-to-b from-[#f6f7f9] via-white to-white rounded-xl flex items-center justify-between px-25 py-13 shadow-lg shadow-gray-100 border border-gray-100">
      {countingList.map((value, key) => (
        <Counting key={key} {...value} />
      ))}
    </div>
  );
};

const Counting = ({ count, image, title }: CountingProps) => {
  return (
    <div className="flex items-center gap-3">
      <Image src={image} alt={title} className="h-12 w-12 object-cover" />
      <div className="flex flex-col">
        <h4 className="font-bold text-2xl text-[#0B132A]">{count}</h4>
        <p className="text-[#4F5665] text-sm font-medium">{title}</p>
      </div>
    </div>
  );
};

export default Counters;
