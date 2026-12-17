import { About } from "./components/About";
import { Founders } from "./components/Founders";
import { Builders } from "./components/Builders";
import { Close } from "./components/Close";
import { Frontiers } from "./components/Frontiers";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Events } from "./components/Events";
import { Pick } from "./components/Pick";
import { Rail } from "./components/Rail";
import { PointSeven } from "./components/PointSeven";
import { Room } from "./components/Room";
import { RoughEdgeFilter } from "./components/RoughEdgeFilter";

export function App() {
  return (
    <>
      <RoughEdgeFilter />
      <a className="skip" href="#m33">
        skip to content
      </a>
      <Header />
      <Rail />
      <main>
        <Hero refined />
        <About />
        <Frontiers />
        <Events />
        <Builders />
        <PointSeven />
        <Founders />
        <Room />
        <Pick />
        <Close />
      </main>
    </>
  );
}
