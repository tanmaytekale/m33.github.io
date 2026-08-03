import Hero from "@/components/sections/Hero";
import WhyM33 from "@/components/sections/WhyM33";
import PointSeven from "@/components/sections/PointSeven";
import Mosaic from "@/components/sections/Mosaic";
import Meetups from "@/components/sections/Meetups";
import JoinCTA from "@/components/sections/JoinCTA";
import BigWords from "@/components/ui/BigWords";

export default function Home() {
  return (
    <>
      <Hero />
      <BigWords
        lines={["BUILD", "SOMETHING", "DIFFICULT."]}
        redIndex={2}
        note="no, seriously, difficult"
        className="border-t border-line"
      />
      <WhyM33 />
      <BigWords
        lines={["ROCKETS", "ROBOTS", "BRAINS", "CHIPS", "CELLS", "???"]}
        size="lg"
        mutedIndex={5}
        scramble
        className="border-t border-line bg-cream-2"
      />
      <PointSeven />
      <Mosaic />
      <Meetups />
      <JoinCTA />
    </>
  );
}
