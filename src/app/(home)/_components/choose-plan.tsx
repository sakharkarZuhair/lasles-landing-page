"use client";

import { checkTick, planBox } from "@/assets";
import Button from "@/components/button";
import { cn, plans } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

interface PlanCardProps {
  title: string;
  list: string[];
  price: string;
  isSelected: boolean;
  onClick?: () => void;
}

const ChoosePlan = () => {
  const [selectedPlan, setSelectedPlan] = useState<string>(plans[0].title);
  return (
    <>
      <div className="my-30 w-full flex flex-col justify-center items-center relative">
        <h3 className="font-semibold text-3xl leading-10 text-[#0B132A] text-center">
          Choose Your Plan
        </h3>
        <p className="text-center text-[15px] font-medium text-[#4F5665] leading-6 mt-5">
          Let's choose the package that is best for you and explore it happily
          and <br /> cheerfully.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 mt-8 gap-10 w-full px-30">
          {plans.map((value, key) => (
            <PlanCard
              key={key}
              {...value}
              isSelected={selectedPlan === value?.title}
              onClick={() => {
                setSelectedPlan(value?.title);
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
};

const PlanCard = ({
  list,
  price,
  title,
  isSelected,
  onClick,
}: PlanCardProps) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "w-full border-2 border-[#DDDDDD] flex flex-col justify-between items-center rounded-lg py-16 h-180 cursor-pointer transition-all ease-in-out duration-200",
        isSelected && "border-[#F53838]"
      )}
    >
      <div className="w-full flex flex-col justify-center items-center gap-6">
        <Image src={planBox} alt={title} className="h-45 w-30 object-cover" />
        <p className="text-[#0B132A] text-lg font-semibold">{title}</p>
        <ul className="flex flex-col gap-3">
          {list.map((value, key) => (
            <li
              key={key}
              className="flex items-center gap-2 text-[#4F5665] text-sm font-medium"
            >
              <Image
                src={checkTick}
                alt={value}
                className="h-5 w-5 object-cover"
              />
              {value}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col items-center gap-4">
        <p className="text-[#0B132A] text-lg font-semibold">{price}</p>
        <Button
          className="w-40 rounded-full"
          variant={isSelected ? "primary" : "outline"}
        >
          Select
        </Button>
      </div>
    </div>
  );
};

export default ChoosePlan;
