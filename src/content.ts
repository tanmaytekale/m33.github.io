/**
 * All copy lives here. Sources: m33 brand bible v1.0, the pointseven patron deck (dec 2026),
 * the pointseven one-pager, and the live m33hq.com page.
 *
 * Brand rule 9: never guess a fact. Anything not supplied is written as `[add …]`.
 * Search this file for "[add" to see everything still open.
 */

export const SITE = {
  email: "yap@m33hq.com",
  tagline: "a community for the world's most ambitious deeptech builders.",
  /** the m33 community join form on tally, the same one m33hq.com uses. */
  join: "https://tally.so/r/ZjXo4v",
} as const;

export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export const NAV: readonly NavLink[] = [
  { label: "about", href: "#m33" },
  { label: "events", href: "#events" },
  { label: "pointseven", href: "#pointseven" },
];

/* ------------------------------------------------------------------ m33 */

export const HERO = {
  title: "just build.",
  sub: "a community for the world's most ambitious deeptech builders.",
  lede: "m33 brings together people who build rovers, rockets, drones and chips. talks, episodes and meetups, in india.",
  painting: {
    src: "./photos/f/hb-shuttle.webp",
    alt: "space shuttle discovery lifting off, with a crowd and the countdown clock in front",
    credit: "photo: nasa/george shelton",
    caption: "sts-121 lifting off, florida.",
  },
  teaser: {
    label: "now",
    title: "pointseven",
    line: "a 45-day residency in bangalore for seven aerospace and defense teams.",
    meta: "cohort 1 · january 2027",
  },
} as const;

export const FRONTIER_TICKER: readonly string[] = [
  "space technologies",
  "robotics and autonomous systems",
  "defense and strategic technologies",
  "biotechnology and bioengineering",
  "brain-computer interfaces and neurotechnology",
];

export interface Activity {
  readonly kind: "episodes" | "talks" | "build";
  readonly name: string;
  readonly line: string;
  readonly go: { readonly label: string; readonly href: string };
}

export const ABOUT = {
  statement: "where india's builders find each other.",
  community:
    "m33 brings together people who build difficult things: rovers, rockets, drones, chips. through episodes, meetups and talks.",
  culture:
    "ambition is the baseline. every builder is named and credited, and their work is shown next to the machines that came before it. that's why serious builders show up.",
  why: {
    title: "why india needs m33.",
    body: "most people building hardware in india build alone: in college labs, garages and small workshops, with nobody nearby who has built the same thing before. problems someone solved last year get solved again from scratch, and good builders give up or leave. m33 puts them in the same room, so the next rover, rocket or chip is built faster, and built here.",
    cta: "join the community",
  },
  painting: {
    src: "./brand/death-of-socrates.webp",
    alt: "socrates raising one finger while a circle of men look on, a detail from jacques-louis david's painting",
    credit: "after jacques-louis david, 1787",
    caption: "",
  },
  activities: [
    {
      kind: "episodes",
      name: "episodes",
      line: "we film builders where they work and let them explain what they're making, in their own words.",
      go: { label: "watch on youtube", href: "https://www.youtube.com/@m33hq" },
    },
    {
      kind: "talks",
      name: "talks",
      line: "one builder takes the room through a hard problem, start to finish, then takes the questions.",
      go: { label: "see past talks", href: "#events" },
    },
    {
      kind: "build",
      name: "meetups",
      line: "dinners where builders meet the people working on the same hard things, and leave with someone to call.",
      go: { label: "see past meetups", href: "#events" },
    },
  ] as const satisfies readonly Activity[],
} as const;

export type FrontierKind = "space" | "robotics" | "defense" | "bio" | "bci";

export interface Frontier {
  readonly kind: FrontierKind;
  readonly name: string;
}

export const FRONTIERS = {
  statement: "five frontiers. one room.",
  items: [
    { kind: "space", name: "space technologies" },
    { kind: "robotics", name: "robotics and autonomous systems" },
    { kind: "defense", name: "defense and strategic technologies" },
    { kind: "bio", name: "biotechnology and bioengineering" },
    { kind: "bci", name: "brain-computer interfaces and neurotechnology" },
  ] as const satisfies readonly Frontier[],
  note: "photos go here once the builders say yes.",
} as const;

/* ----------------------------------------------------------- pointseven */

export interface Fact {
  readonly value: number | string;
  /** when numeric, the card counts up to it */
  readonly numeric: boolean;
  readonly unit: string;
  readonly label: string;
}

export const PS = {
  status: "cohort 1 · january 2027 · bangalore",
  title: "pointseven",
  name: "the name: humanity sits at about 0.7 on the kardashev scale, by carl sagan's measure.",
  sub: "45 days. seven teams. one warehouse.",
  lede: "a residency for the people building india's next generation of flight and orbital technology. real equipment, no equity, and a room full of the most capable builders in the country.",
} as const;

export const FACTS: readonly Fact[] = [
  { value: 45, numeric: true, unit: "days", label: "one cohort, building and testing" },
  { value: 7, numeric: true, unit: "teams", label: "aerospace and defense, in one room" },
  { value: 1, numeric: true, unit: "warehouse", label: "in bangalore, with real equipment" },
  { value: "none", numeric: false, unit: "equity", label: "taken from cohort 1 teams" },
];

export const SCOPE_TICKER: readonly string[] = [
  "propulsion",
  "launch vehicles",
  "spacecraft",
  "autonomous aerial systems",
  "avionics",
  "materials",
  "resilient navigation",
];

export interface Stat {
  readonly figure: string;
  readonly label: string;
  readonly source: string;
}

export const CASE = {
  statement: "what india lacks is density.",
  body: "india has the engineers to build serious aerospace and defense hardware, and the capital and policy are finally opening up. what it lacks is density: the best builders work alone, across campuses and garages, with nowhere to test. we know because we were those builders. put the strongest teams in one place, and the people who fund and buy this technology will come to where the proof is.",
  stats: [
    {
      figure: "$247M",
      label: "raised by indian defence-tech startups in 2025, the highest year on record.",
      source: "source: tracxn defence-tech report (2025)",
    },
    {
      figure: "INR 7.84 lakh cr",
      label: "defence budget for 2026–27, up from 6.81.",
      source: "source: union budget 2026–27 via entrepreneur india",
    },
  ] as const satisfies readonly Stat[],
} as const;

export interface Provision {
  readonly title: string;
  readonly line: string;
}

export const PROVIDES: readonly Provision[] = [
  { title: "the room", line: "seven teams living and building together. the propulsion team stuck on vibration asks the avionics team that solved it last week." },
  { title: "the network", line: "investors, defence buyers and industry engineers have a reason to visit. introductions follow the work, not a promise." },
  { title: "build and test", line: "machines on site in the warehouse, plus partner facilities for heavier testing." },
  { title: "support", line: "mentors from indian aerospace companies, supply-chain help, and company setup for teams not yet incorporated." },
];

export interface Builder {
  readonly name: string;
  readonly role: string;
  readonly startup: string;
  readonly line: string;
  readonly source: string;
  readonly href: string;
  /** portrait file in public/photos/builders, e.g. "./photos/builders/roll/naman-pushp.jpg". null until supplied with consent. */
  readonly photo: string | null;
  /** credit shown on the portrait, e.g. "photo: naman pushp". */
  readonly credit: string;
}

/**
 * builders in the m33 community whose startup is confirmed by public reporting.
 * every entry carries its source.
 * not shown yet (not found): yash (proxima). left out on request: aniruddha (avalonch, for now), aanya (innovatex hq), naman, khushi, fenil, arjun.
 */
export const BUILDERS: readonly Builder[] = [
  { name: "tanmay tekale", role: "ceo", startup: "stealth defense", line: "building defense in stealth. nasa herc, bci research.", source: "linkedin", href: "https://www.linkedin.com/in/tanmaytekale/", photo: "./photos/builders/roll/tanmay-tekale-4.webp", credit: "" },
  { name: "samay sanghvi", role: "founder", startup: "alteon", line: "autonomous fixed-wing aircraft that stay in the air without landing.", source: "techcrunch, aug 2026", href: "https://x.com/samaysanghvi", photo: "./photos/builders/roll/samay-sanghvi-2.webp", credit: "" },
  { name: "aarush yadav", role: "founder and ceo", startup: "the subvocal company", line: "glasses that read silent speech. y combinator.", source: "y combinator", href: "https://x.com/AarushYadav47", photo: "./photos/builders/roll/aarush-yadav.webp", credit: "" },
  { name: "aryan wagh", role: "founder", startup: "vanar robots", line: "a humanoid robotics lab, founded in 2024.", source: "idrw", href: "https://x.com/ironwagh", photo: "./photos/builders/roll/aryan-wagh.webp", credit: "" },
  { name: "angad daryani", role: "founder and ceo", startup: "praan", line: "air purification without filters.", source: "yourstory, jan 2022", href: "https://x.com/AngadDaryani", photo: "./photos/builders/roll/angad-daryani.webp", credit: "" },
  { name: "antariksh parichha", role: "co-founder and ceo", startup: "serendipity space", line: "satellites that make medicines in orbit and bring them back.", source: "yourstory, aug 2026", href: "https://x.com/_antarikshh", photo: "./photos/builders/roll/antariksh-parichha-2.webp", credit: "" },
  { name: "krishna mallawat", role: "founder and ceo", startup: "stravex technologies", line: "india's first indigenous drone interceptor, demonstrated to the indian army.", source: "linkedin", href: "https://www.linkedin.com/in/krishna-mallawat/", photo: "./photos/builders/roll/krishna-mallawat.webp", credit: "" },
  { name: "jai bellare", role: "builder", startup: "hackerfab iitb", line: "a semiconductor fab for students at iit bombay.", source: "x.com/jaibellare bio", href: "https://x.com/jaibellare", photo: "./photos/builders/roll/jai-bellare.webp", credit: "" },
  { name: "vaibhav sai", role: "builder", startup: "diagnobac's", line: "biosensors and ai-designed biomolecules for diagnostics. hyderabad.", source: "linkedin; emergent ventures grant", href: "https://www.linkedin.com/in/vaibhav-sai-sai/", photo: "./photos/builders/roll/vaibhav-sai.webp", credit: "" },
  { name: "rashi bhavsar", role: "founder", startup: "algaevity", line: "an algae device for a malaria-free generation. biodefense, pune.", source: "linkedin; igem startups vcl emea grand prize 2023", href: "https://www.linkedin.com/in/rashi-bhavsar/", photo: "./photos/builders/roll/rashi-bhavsar.webp", credit: "" },
  { name: "soumil nema", role: "co-founder", startup: "neoves", line: "stem-cell ev therapies for neurological disorders.", source: "linkedin", href: "https://www.linkedin.com/in/soumil-nema-81a56b219/", photo: "./photos/builders/roll/soumil-nema.webp", credit: "" },
  { name: "poobesh gowtham", role: "builder", startup: "popvax", line: "teaching robots to do science in wet labs.", source: "linkedin", href: "https://www.linkedin.com/in/pbshgthm/", photo: "./photos/builders/roll/poobesh-gowtham.webp", credit: "" },
  { name: "niket shah", role: "founder", startup: "phoenixcore systems", line: "robotics software and uavs. bombay.", source: "linkedin; m33 drive, niket shoot", href: "https://www.linkedin.com/in/niketshah28/", photo: "./photos/builders/roll/niket-shah.webp", credit: "" },
  { name: "neelendra nath", role: "co-founder", startup: "nucleo", line: "building for family offices and private capital investors.", source: "linkedin", href: "https://www.linkedin.com/in/neelnath/", photo: "./photos/builders/roll/neelendra-nath.webp", credit: "" },
  { name: "amogh shrivastava", role: "founder", startup: "tenace labs", line: "humanoid robotics research at purdue's trace lab.", source: "linkedin", href: "https://www.linkedin.com/in/amoghshrivastava/", photo: "./photos/builders/roll/amogh-shrivastava.webp", credit: "" },
  { name: "pratham prasoon", role: "investor and builder", startup: "pratham prasoon", line: "invests in companies and builds things.", source: "x", href: "https://x.com/PrasoonPratham", photo: "./photos/builders/roll/pratham-prasoon.webp", credit: "" },
  { name: "amitav ramesh", role: "builder", startup: "robotics and uavs", line: "ros 2, embedded systems and flight controllers. nasa herc.", source: "linkedin", href: "https://www.linkedin.com/in/amitav-ramesh-027827282/", photo: "./photos/builders/roll/amitav-ramesh.webp", credit: "" },
  { name: "himanshu wagh", role: "investor", startup: "blue ashva capital", line: "deep tech investments.", source: "linkedin", href: "https://www.linkedin.com/in/himanshu-wagh/", photo: "./photos/builders/roll/himanshu-wagh.webp", credit: "" },
  { name: "akshay kripalani", role: "researcher", startup: "provision labs", line: "research at provision labs. weekends at proxima, bombay.", source: "linkedin", href: "https://www.linkedin.com/in/akshaykripalani/", photo: "./photos/builders/roll/akshay-kripalani.webp", credit: "" },
  { name: "rahul sanghi", role: "writer and investor", startup: "tigerfeathers", line: "writing and investing. bombay.", source: "linkedin", href: "https://www.linkedin.com/in/rahul-sanghi-1b919984/", photo: "./photos/builders/roll/rahul-sanghi.webp", credit: "" },
  { name: "smriti bhaya", role: "mentor", startup: "mit", line: "mentor at supercharger ventures. cambridge, massachusetts.", source: "linkedin", href: "https://www.linkedin.com/in/smriti-bhaya/", photo: "./photos/builders/roll/smriti-bhaya.webp", credit: "" },
  { name: "sharat satyanarayana", role: "explorer", startup: "ephmrl", line: "two decades in, now building with ai. bangalore.", source: "linkedin", href: "https://www.linkedin.com/in/sharats/", photo: "./photos/builders/roll/sharat-satyanarayana.webp", credit: "" },
  { name: "amey sharma", role: "founder", startup: "onestepcloser", line: "filmmaker. iit bombay.", source: "linkedin", href: "https://www.linkedin.com/in/amey-sharma/", photo: "./photos/builders/roll/amey-sharma.webp", credit: "" },
  { name: "abhishek vengurlekar", role: "builder", startup: "project nirv", line: "systems and frameworks. bombay.", source: "linkedin", href: "https://www.linkedin.com/in/abhishek-d-vengurlekar/", photo: "./photos/builders/roll/abhishek-vengurlekar.webp", credit: "" },
  { name: "abhinav gupta", role: "founder", startup: "breethr", line: "personalizing the air we breathe. san francisco.", source: "linkedin", href: "https://www.linkedin.com/in/abhinavgupta2812/", photo: "./photos/builders/roll/abhinav-gupta.webp", credit: "" },
  { name: "anuj bora", role: "builder", startup: "autonomous uas", line: "autonomous unmanned aircraft systems.", source: "x; m33 drive, bangalore trip day 6", href: "https://x.com/AnujBora_0904", photo: "./photos/builders/roll/anuj-bora-3.webp", credit: "" },
];

export const BUILDERS_HEAD = {
  title: "meet our builders.",
  body: "people in the m33 community who are building their own companies.",
  note: "each name links to where that builder posts, on x or linkedin.",
} as const;

export const ROOM = {
  statement: "two things matter: the room, and who it attracts.",
  body: "the strongest builders working next to each other, where being stupidly ambitious is the baseline. and a room that foreign investors and government buyers have reason to visit, so introductions follow instead of being promised.",
  floor: {
    title: "one warehouse",
    shared: "core tools · partner machines · test access",
    bay: "team",
    note: "a working aircraft hangar at hal, bangalore. the pointseven warehouse is fitted out the same way: hardware on stands, tools beside it.",
  },
} as const;

export type TeamKind = "propulsion" | "drone" | "satellite";

export interface IllustrativeTeam {
  readonly kind: TeamKind;
  readonly name: string;
  readonly arrives: string;
  readonly leaves: string;
}

export const BET = {
  statement: "45 days of work.",
  body: "each team sets its own goals, then builds, tests and repeats.",
  loop: ["set goals", "build", "test", "repeat"],
  teams: [
    {
      kind: "propulsion",
      name: "a propulsion team",
      arrives: "arrives with a hybrid motor design.",
      leaves: "leaves having reworked the injector and hot-fired on a partner stand.",
    },
    {
      kind: "drone",
      name: "a drone autonomy team",
      arrives: "arrives flying on GPS.",
      leaves: "leaves flying with GPS switched off, every flight logged.",
    },
    {
      kind: "satellite",
      name: "a satellite team",
      arrives: "arrives with a reaction wheel on the bench.",
      leaves: "leaves with tuned pointing control and a vibration test done.",
    },
  ] as const satisfies readonly IllustrativeTeam[],
  note: "illustrative teams: examples of the kind of work, not promised results.",
} as const;

export interface Criterion {
  readonly name: string;
  readonly line: string;
}

export const PICK = {
  heading: "founders first.",
  lede: "seven teams per cohort, picked on ambition, capability and execution. prototypes, CAD, simulations, test footage and data count. decks and credentials don't.",
  criteria: [
    { name: "ambition", line: "a problem that expands what india can build. a new engine, not a cheaper airframe." },
    { name: "capability", line: "shown, not claimed: hardware that ran, test data, flight logs, published research." },
    { name: "velocity", line: "turns little money into real progress. a rocket built on a student budget counts." },
    { name: "leverage", line: "access is the bottleneck, not talent. a test stand or one introduction changes their speed." },
    { name: "founder fit", line: "a reason it's them: years of research, a past build, an obsession with the problem." },
  ] as const satisfies readonly Criterion[],
  inScope: [
    "propulsion",
    "launch",
    "spacecraft",
    "autonomous aerial systems",
    "avionics",
    "materials",
    "resilient navigation",
  ],
  notAFit: [
    "pitch-deck startups",
    "generic drone assembly",
    "teams that outsource their core engineering",
    "research with no plan to commercialise",
    "people mainly after exposure, grants or a hacker-house experience",
  ],
} as const;

/* ---------------------------------------------------------------- close */

export const CLOSE = {
  title: "apply for pointseven.",
  line: "m33 · pointseven",
  sub: "cohort 1 · january 2027 · bangalore. seven teams, 45 days, one warehouse.",
  cta: "apply for cohort 1",
  /** the pointseven application form on tally. */
  href: "https://tally.so/r/ArPy0D",
} as const;

export interface SocialLink {
  readonly label: string;
  readonly href: string;
}

/** footer links, taken from the m33hq.com footer. */
export const SOCIAL: readonly SocialLink[] = [
  { label: "x", href: "https://x.com/m33hq" },
  { label: "instagram", href: "https://www.instagram.com/m33.hq" },
  { label: "linkedin", href: "https://www.linkedin.com/company/m33hq" },
  { label: "meetups", href: "https://www.m33hq.com/events/" },
  { label: "privacy", href: "https://www.m33hq.com/privacy/" },
];

/* --------------------------------------------------------------- photos */

export interface PhotoSlot {
  /** what the picture should show, in plain words */
  readonly want: string;
  /** file in public/photos, or null until it is supplied */
  readonly src: string | null;
  readonly alt: string;
  /** `photo: <name>`, required on every photograph */
  readonly credit: string;
  /** width / height of the frame */
  readonly ratio: string;
}

/**
 * every photograph on the page. rule 3 and 10: real pictures only, real people who said yes.
 * a slot with src null shows `[add photo]` on the page. fill src and credit to publish it.
 */
export const PHOTOS = {
  "frontier-space": { want: "a builder with the spacecraft, rover or rocket they made", src: "./photos/f/frontier-space.webp", alt: "isro's gslv rocket standing in its service tower on the second launch pad at sriharikota, lightning towers around it, in daylight", credit: "photo: ISRO, GODL-India", ratio: "4 / 3" },
  "frontier-robotics": { want: "a builder with the robot or autonomous machine they made", src: "./photos/f/m-frontier-robotics-vanar.webp", alt: "aryan wagh of vanar robots explaining the humanoid robot his team built, standing beside it", credit: "photo: m33, vanar robots", ratio: "4 / 3" },
  "frontier-defense": { want: "a builder with the drone or defense hardware they made", src: "./photos/f/hi-frontier-defense-tejas.webp", alt: "a hal tejas fighter jet taking off from the deck of ins vikrant, its afterburner lit", credit: "photo: government of india, GODL-India", ratio: "4 / 3" },
  "frontier-bio": { want: "a builder at the bench with their bio or lab work", src: "./photos/f/m-frontier-bio.webp", alt: "two steel fermenters and their pipework in a submerged fermentation lab in bangalore", credit: "photo: m33", ratio: "4 / 3" },
  "frontier-bci": { want: "a builder with their brain-computer interface or neurotech hardware", src: "./photos/f/hb-frontier-bci-iss.webp", alt: "an astronaut in an eeg electrode cap running a neuroscience experiment on the international space station", credit: "photo: nasa", ratio: "4 / 3" },
  "day1-propulsion": { want: "a hybrid motor's fuel grain on the bench", src: "./photos/f/day1-propulsion.webp", alt: "a hybrid rocket on its launch rail in the desert, nitrous oxide bottles under a blue tarp beside it", credit: "photo: Steve Jurvetson, CC BY 2.0", ratio: "4 / 3" },
  "day1-drone": { want: "a drone on the ground before flight", src: "./photos/f/day1-drone.webp", alt: "drdo's autonomous flying wing demonstrator on the runway at chitradurga before flight", credit: "photo: Government of India, GODL-India", ratio: "4 / 3" },
  "day1-satellite": { want: "a reaction wheel being fitted", src: "./photos/f/day1-satellite.webp", alt: "a 1959 satellite attitude-control test rig on a round bench in a lab, black and white", credit: "photo: NASA Langley Research Center", ratio: "4 / 3" },
  "founders-room": { want: "builders working together on one machine", src: "./photos/f/m-founders-room.webp", alt: "m33 builders crowding round one machine in a bangalore drone workshop, hands on the same part", credit: "photo: m33", ratio: "4 / 3" },
  "founders-network": { want: "visitors and engineers at a test site", src: "./photos/f/m-founders-network.webp", alt: "the m33 group with engineers from a bangalore company they visited, an underwater vehicle on a stand in front of them", credit: "photo: m33", ratio: "4 / 3" },
  "founders-build": { want: "a test stand with the team around it", src: "./photos/f/m-founders-build.webp", alt: "a team flight-testing a drone on open red earth outside bangalore", credit: "photo: m33", ratio: "4 / 3" },
  "founders-support": { want: "a mentor at a bench with a builder", src: "./photos/f/m-founders-support.webp", alt: "an engineer explaining his hardware to m33 builders across a red bench covered in cables and boards", credit: "photo: m33", ratio: "4 / 3" },
  "team-propulsion": { want: "a hot-fire of a hybrid motor", src: "./photos/f/team-propulsion.webp", alt: "a hybrid rocket motor hot-firing horizontally on a test stand at nasa stennis", credit: "photo: NASA", ratio: "4 / 3" },
  "team-drone": { want: "a drone in autonomous flight", src: "./photos/f/team-drone.webp", alt: "drdo's autonomous flying wing demonstrator in flight with its landing gear down, chitradurga, december 2023", credit: "photo: Ministry of Defence, GODL-India", ratio: "4 / 3" },
  "team-satellite": { want: "a reaction wheel on the bench", src: "./photos/f/team-satellite.webp", alt: "two small cubesats drifting away from the space station, the earth curving below", credit: "photo: NASA", ratio: "4 / 3" },
  episodes: { want: "a builder answering on camera in an m33 episode", src: "./photos/f/m-episodes-bio.webp", alt: "a builder holding a microphone mid-answer, filmed for the m33 episode biotech builders of bangalore", credit: "still: m33, biotech builders of bangalore", ratio: "1 / 1" },
  talks: { want: "a speaker mid-talk, e.g. the hackerfab semiconductor deep dive", src: "./photos/f/m-talks.webp", alt: "a speaker standing beside a screen at the hackerfab talk", credit: "still: m33, semiconductor lecture by hackerfab", ratio: "1 / 1" },
  build: { want: "builders round one table at an m33 meetup", src: "./photos/f/m-meetups.webp", alt: "builders talking round a long dinner table at an m33 meetup in bombay", credit: "still: m33, deeptech builders meetup, bombay", ratio: "1 / 1" },
  warehouse: { want: "the bangalore warehouse, wide, once confirmed", src: "./photos/f/warehouse.webp", alt: "the hal intermediate jet trainer prototype on jacks in a hangar in bangalore, panels open, work stands beside it", credit: "photo: Ajai Shukla, CC BY 2.5 India", ratio: "16 / 7" },
} as const satisfies Record<string, PhotoSlot>;

export interface ReelShot {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly credit: string;
}

/** the pointseven reel: m33 builders and the machines they visited, made and tested. */
export const REEL: readonly ReelShot[] = [
  { src: "./photos/f/m-reel-buggy.webp", alt: "four builders beside an orange off-road autonomous buggy under trees", caption: "autonomous buggy, bangalore", credit: "photo: m33" },
  { src: "./photos/f/m-reel-pool.webp", alt: "an underwater robot lit green in a test pool, its yellow tether running to the edge", caption: "underwater robot, test pool", credit: "photo: m33" },
  { src: "./photos/f/m-reel-field.webp", alt: "a builder in a striped shirt holding a launcher on a red-earth test field", caption: "field test, bangalore", credit: "photo: m33" },
  { src: "./photos/f/m-reel-octo.webp", alt: "two builders at a white table working on an octocopter covered in wiring", caption: "octocopter on the bench", credit: "photo: m33" },
  { src: "./photos/f/m-reel-rover.webp", alt: "a yellow and black wheeled rover with its electronics open on a wooden floor", caption: "rover, bangalore", credit: "photo: m33" },
  { src: "./photos/f/m-reel-iitb.webp", alt: "a group of builders sitting on a mat on the floor, talking through a build", caption: "build night, iit bombay", credit: "photo: m33" },
  { src: "./photos/f/m-reel-frame.webp", alt: "a man standing inside a large white frame rig built from struts and panels", caption: "frame rig, bangalore", credit: "photo: m33" },
  { src: "./photos/f/m-reel-dinner.webp", alt: "builders standing and talking around a long dinner table at night", caption: "builders dinner, bangalore", credit: "photo: m33" },
];

/** the painting band before the apply section: one gesture, one line. */
export const INTERLUDE = {
  src: "./photos/f/athens.webp",
  alt: "plato pointing up and aristotle holding his hand flat toward the ground, a detail from raphael's fresco",
  line: "between the idea and the thing.",
  credit: "after raphael, 1511",
} as const;

export type PhotoId = keyof typeof PHOTOS;
