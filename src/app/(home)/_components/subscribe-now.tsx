import Button from "@/components/button";

const SubscribeNow = () => {
  return (
    <div className="max-w-6xl w-full bg-white rounded-xl flex items-center justify-between px-10 py-12 shadow-lg shadow-gray-100 border border-gray-100 mt-10 mb-30">
      <div>
        <h3 className="font-semibold text-3xl leading-10 text-[#0B132A] text-start">
          Subscribe Now for <br /> Get Special Features!
        </h3>
        <p className="text-start text-sm font-medium text-[#4F5665] leading-6 mt-2">
          Let's subscribe with us and find the fun.
        </p>
      </div>
      <div className="relative inline-block">
        {/* Glow */}
        <div className="absolute -bottom-5 left-25 -translate-x-1/2 w-full h-5 bg-[#F53838] blur-xl opacity-60 rounded-full" />

        {/* Button */}
        <Button className="relative w-50 py-4">Subscribe Now</Button>
      </div>
    </div>
  );
};

export default SubscribeNow;
