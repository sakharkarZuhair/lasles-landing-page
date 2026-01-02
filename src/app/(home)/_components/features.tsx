import { checkIcon, featuresImage } from "@/assets";
import { featuresList } from "@/lib/utils";
import Image from "next/image";

const Features = () => {
  return (
    <>
      <div className="my-40 flex items-center justify-evenly gap-30 w-full">
        <Image
          src={featuresImage}
          alt="Features Image"
          className="h-100 w-140 object-contain"
        />
        <div className="flex flex-col gap-4">
          <h5 className="font-semibold text-3xl leading-10 text-[#0B132A]">
            We Provide Many <br /> Features You Can Use
          </h5>
          <p className="text-[15px] font-medium text-[#4F5665] leading-6">
            You can explore the features that we provide with fun <br /> and
            have their own functions each feature.
          </p>
          <FeaturesList />
        </div>
      </div>
    </>
  );
};

const FeaturesList = () => {
  return (
    <ul className="flex flex-col gap-5">
      {featuresList.map((value, key) => (
        <li key={key} className="flex items-center gap-2">
          <Image src={checkIcon} alt={value} className="h-6 w-6 object-cover" />
          <p className="text-sm text-[#4F5665] font-medium">{value}</p>
        </li>
      ))}
    </ul>
  );
};

export default Features;
