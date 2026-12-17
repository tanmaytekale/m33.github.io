import { Hero, type HeroPicture } from "./Hero";

/** hero photo options. not linked from the site. */
function Label({ k, note }: { k: string; note: string }) {
  return (
    <div className="hl-label">
      <b>{k}</b>
      <span>{note}</span>
    </div>
  );
}

const TABLE: HeroPicture = {
  src: "./photos/f/hr-meetup-table.webp",
  alt: "builders around a long dinner table at an m33 meetup at night",
  caption: "m33 meetup 3, dinner.",
  credit: "photo: m33",
};
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const CAFE: HeroPicture = {
  src: "./photos/f/hr-meetup-cafe.webp",
  alt: "builders sitting around a café table at the first m33 meetup",
  caption: "m33 meetup 1.",
  credit: "photo: m33",
};
const FORGE: HeroPicture = {
  src: "./photos/f/hr-forge.webp",
  alt: "ironworkers at a forge lit by a glowing bar of hot iron, people watching",
  caption: "the work is the light in the room.",
  credit: "after joseph wright of derby, 1772",
};
export const SMITH: HeroPicture = {
  src: "./photos/f/hr-smith.webp",
  alt: "blacksmiths bent over an anvil at night, a crowd gathered close to watch the hot metal",
  caption: "everyone leans in.",
  credit: "after joseph wright of derby, 1771",
};

const P0: HeroPicture = { src: "./photos/f/hb-wright.webp", alt: "the wright flyer lifting off the sand at kitty hawk while one of the brothers runs alongside", caption: "first flight, kitty hawk, 1903.", credit: "photo: john t. daniels, 1903" };
const P1: HeroPicture = { src: "./photos/f/hb-goddard-snow.webp", alt: "robert goddard in a long coat standing beside the launch frame of his liquid-fuel rocket in the snow", caption: "robert goddard and his rocket, 1926.", credit: "photo: esther c. goddard, 1926" };
const P2: HeroPicture = { src: "./photos/f/hb-goddard-bench.webp", alt: "robert goddard working on the nozzle of one of his rockets", caption: "robert goddard at work.", credit: "photo: nasa" };
const P3: HeroPicture = { src: "./photos/f/hb-vonbraun.webp", alt: "a man in a suit standing beneath the five huge f-1 engines of a saturn v rocket", caption: "under the saturn v's f-1 engines.", credit: "photo: nasa" };
const P4: HeroPicture = { src: "./photos/f/hb-rover-desert.webp", alt: "engineers in the desert with a six-wheeled test rover", caption: "testing a mars rover double, mojave desert.", credit: "photo: nasa/jpl-caltech" };
const P5: HeroPicture = { src: "./photos/f/hb-cleanroom.webp", alt: "engineers in white clean-room suits lowering an instrument into the curiosity rover", caption: "fitting an instrument into curiosity.", credit: "photo: nasa" };
const P6: HeroPicture = { src: "./photos/f/hb-shuttle.webp", alt: "people on a lawn watching a space shuttle lift off behind the countdown clock", caption: "launch day, kennedy space center.", credit: "photo: nasa/george shelton" };
const P7: HeroPicture = { src: "./photos/f/hb-apollo-crowd.webp", alt: "a large crowd on the shore watching apollo 11 launch across the water", caption: "apollo 11 lifts off, 1969.", credit: "photo: nasa, 1969" };

const I0: HeroPicture = { src: "./photos/f/hi-nisar-team.webp", alt: "isro and nasa engineers in clean-room coats posing in front of the nisar satellite they assembled in bangalore", caption: "the isro and nasa team with nisar, bangalore.", credit: "photo: nasa/jpl-caltech" };
const I1: HeroPicture = { src: "./photos/f/hi-nisar-eng.webp", alt: "engineers beside the gold and blue nisar satellite in an isro clean room in bangalore", caption: "nisar coming together, isro, bangalore.", credit: "photo: nasa/jpl-caltech" };
const I2: HeroPicture = { src: "./photos/f/hi-cy3-liftoff.webp", alt: "the lvm3 rocket carrying chandrayaan-3 lifting off beside its launch tower at sriharikota", caption: "chandrayaan-3 lifts off, sriharikota, 2023.", credit: "photo: isro" };
const I3: HeroPicture = { src: "./photos/f/hi-cy3-pad.webp", alt: "the lvm3 rocket carrying chandrayaan-3 rising between the lightning towers at sriharikota", caption: "chandrayaan-3 lifts off, sriharikota, 2023.", credit: "photo: isro" };

const SK0: HeroPicture = { src: "./photos/f/hs-vs-wide.webp", alt: "skyroot's vikram-s rocket climbing on a bright flame against a grey sky", caption: "skyroot's vikram-s lifts off, sriharikota, 2022.", credit: "photo: isro" };
const SK1: HeroPicture = { src: "./photos/f/hs-v1.webp", alt: "the white nose of skyroot's vikram-1 rocket beside its launch tower at sriharikota", caption: "skyroot's vikram-1 on the pad, sriharikota, 2026.", credit: "photo: isro" };

export function HeroLab() {
  return (
    <main className="hl">
      <Label k="skyroot 1 · vikram-s liftoff" note="india's first private rocket launch, 2022. isro photo, open licence." />
      <Hero refined picture={SK0} />
      <Label k="skyroot 2 · vikram-1 on the pad" note="the first private orbital rocket, 2026. isro photo, open licence." />
      <Hero refined picture={SK1} />
      <Label k="india 1 · the nisar team" note="isro + nasa engineers with the satellite they built, bangalore." />
      <Hero refined picture={I0} />
      <Label k="india 2 · nisar in the clean room" note="the satellite with two engineers beside it, bangalore." />
      <Hero refined picture={I1} />
      <Label k="india 3 · chandrayaan-3 liftoff" note="side view, the tower and the flame." />
      <Hero refined picture={I2} />
      <Label k="india 4 · chandrayaan-3 between the towers" note="straight on, rising between the lightning masts." />
      <Hero refined picture={I3} />
      <Label k="1 · the first flight" note="the machine flies, the builder runs beside it." />
      <Hero refined picture={P0} />
      <Label k="2 · goddard and his rocket" note="the first liquid-fuel rocket and the man who built it, 1926." />
      <Hero refined picture={P1} />
      <Label k="3 · goddard at work" note="close-up, hands on the machine." />
      <Hero refined picture={P2} />
      <Label k="4 · under the engines" note="one person, five rocket engines, for scale. (von braun: see note.)" />
      <Hero refined picture={P3} />
      <Label k="5 · the rover test" note="engineers in the desert with a rover they're testing." />
      <Hero refined picture={P4} />
      <Label k="6 · the clean room" note="builders in suits, hands inside the machine." />
      <Hero refined picture={P5} />
      <Label k="7 · launch day" note="people watch a launch, countdown clock in front." />
      <Hero refined picture={P6} />
      <Label k="8 · everyone looks up" note="a crowd watches apollo 11 leave the pad, 1969." />
      <Hero refined picture={P7} />
      <Label k="9 · an iron forge" note="from last round: the painting." />
      <Hero refined picture={FORGE} />
      <Label k="10 · meetup dinner" note="from last round: m33's own room." />
      <Hero refined picture={TABLE} />
    </main>
  );
}
