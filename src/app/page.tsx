import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import WhyM33 from "@/components/sections/WhyM33";
import WhoWeBack from "@/components/sections/WhoWeBack";
import DomainScroll from "@/components/sections/DomainScroll";
import Domains from "@/components/sections/Domains";
import PointSeven from "@/components/sections/PointSeven";
import Mosaic from "@/components/sections/Mosaic";
import Meetups from "@/components/sections/Meetups";
import JoinCTA from "@/components/sections/JoinCTA";
import BigWords from "@/components/ui/BigWords";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <BigWords
        lines={["BUILD", "SOMETHING", "DIFFICULT."]}
        redIndex={2}
        fontIndex={2}
        note="no, seriously, difficult"
        className="border-t border-line"
      />
      <WhyM33 />
      <WhoWeBack />
      <DomainScroll />
      <Domains />
      <PointSeven />
      <Mosaic />
      <Meetups />
      <JoinCTA />
    </>
  );
}
