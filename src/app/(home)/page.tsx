import dynamic from "next/dynamic";
import Container from "@/components/container";
import Counters from "./_components/counters";
import Features from "./_components/features";
import Hero from "./_components/hero";

// Lazy load below-the-fold components for better initial page load
const ChoosePlan = dynamic(() => import("./_components/choose-plan"), {
  loading: () => (
    <div className="my-30 w-full flex items-center justify-center">
      Loading...
    </div>
  ),
});

const GlobalNetwork = dynamic(() => import("./_components/global-network"), {
  loading: () => (
    <div className="my-30 h-75 w-full flex items-center justify-center">
      Loading...
    </div>
  ),
});

const Slider = dynamic(() => import("./_components/slider"), {
  loading: () => (
    <div className="w-full flex items-center justify-center">Loading...</div>
  ),
});

const SubscribeNow = dynamic(() => import("./_components/subscribe-now"), {
  loading: () => (
    <div className="max-w-6xl w-full flex items-center justify-center">
      Loading...
    </div>
  ),
});

const Home = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center">
      <Container>
        <Hero />
        <div className="flex items-center justify-center mt-40">
          <Counters />
        </div>
      </Container>

      <div className="w-full relative bg-linear-to-b from-[#f6f7f9] via-white to-white">
        <Container>
          <Features />
          <ChoosePlan />
        </Container>
      </div>

      <div className="w-full bg-linear-to-b from-white to-white">
        <Container>
          <GlobalNetwork />
        </Container>
      </div>

      <div className="mt-100">
        <Container>
          <Slider />
          <SubscribeNow />
        </Container>
      </div>
    </div>
  );
};

export default Home;
