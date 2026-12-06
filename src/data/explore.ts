export type ExploreCategory =
  | "space"
  | "chemistry"
  | "biology"
  | "mathematics"
  | "physics";

export type ExploreDifficulty = "beginner" | "intermediate" | "advanced";

export type VisualizationKind =
  | "solar-system"
  | "molecule-viewer"
  | "function-grapher"
  | "wave-superposition"
  | "coming-soon";

export type ThumbnailKind =
  | "orbit"
  | "molecule"
  | "graph"
  | "wave"
  | "heart"
  | "neuron";

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface ExploreItem {
  id: string;
  slug: string;
  title: string;
  category: ExploreCategory;
  difficulty: ExploreDifficulty;
  summary: string;
  description: string;
  kind: VisualizationKind;
  thumbnail: ThumbnailKind;
  whatYouSee: string;
  keyTerms: KeyTerm[];
  tryThis: string;
  related: string[];
}

export const EXPLORE_CATEGORIES: {
  value: ExploreCategory;
  labelKey: string;
}[] = [
  { value: "space", labelKey: "explore.category.space" },
  { value: "chemistry", labelKey: "explore.category.chemistry" },
  { value: "biology", labelKey: "explore.category.biology" },
  { value: "mathematics", labelKey: "explore.category.mathematics" },
  { value: "physics", labelKey: "explore.category.physics" },
];

export const EXPLORE_ITEMS: ExploreItem[] = [
  {
    id: "e-01",
    slug: "solar-system-orbits",
    title: "Solar System Orbits",
    category: "space",
    difficulty: "beginner",
    summary:
      "Watch the eight planets orbit the Sun and compare their real orbital periods.",
    description:
      "The Solar System is held together by gravity. Each planet follows an orbit around the Sun, and planets farther from the Sun take much longer to complete one orbit.",
    kind: "solar-system",
    thumbnail: "orbit",
    whatYouSee:
      "Eight planets moving around the Sun. In True relative periods mode, orbital speeds follow the real ratios: Mercury completes an orbit in about 88 Earth days, while Neptune needs about 165 Earth years. Scaled-up view compresses the outer orbits so every planet stays visible. Planet sizes and distances are not to scale.",
    keyTerms: [
      {
        term: "Orbital period",
        definition:
          "The time a planet takes to complete one full orbit around the Sun.",
      },
      {
        term: "Semi-major axis",
        definition:
          "Half of the longest diameter of an elliptical orbit; it sets the orbit's average size.",
      },
      {
        term: "Astronomical unit (AU)",
        definition:
          "The average Earth-Sun distance, about 150 million kilometres.",
      },
      {
        term: "Gravity",
        definition:
          "The attractive force between masses that keeps planets in orbit around the Sun.",
      },
    ],
    tryThis:
      "Switch to True relative periods, set the time speed to its slowest value, and compare how many times Mercury orbits while Earth completes one orbit.",
    related: ["wave-superposition", "function-grapher"],
  },
  {
    id: "e-02",
    slug: "molecule-shapes",
    title: "Molecule Shapes",
    category: "chemistry",
    difficulty: "intermediate",
    summary:
      "Compare water, carbon dioxide, methane, and ammonia in a labelled ball-and-stick view.",
    description:
      "A molecule's shape comes from the way its atoms share electrons. Bond angles help explain polarity, reactivity, and how molecules fit together.",
    kind: "molecule-viewer",
    thumbnail: "molecule",
    whatYouSee:
      "Ball-and-stick models of four common molecules. Atom labels show which element is which, and the panel reports the approximate bond angle for each molecule. Methane and ammonia are drawn as 2D projections of 3D shapes.",
    keyTerms: [
      {
        term: "Covalent bond",
        definition:
          "A bond formed when atoms share one or more pairs of electrons.",
      },
      {
        term: "Bond angle",
        definition:
          "The angle between two bonds that meet at the same atom.",
      },
      {
        term: "Lone pair",
        definition:
          "A pair of valence electrons that is not shared in a covalent bond.",
      },
      {
        term: "VSEPR theory",
        definition:
          "A model that predicts molecular shape from the repulsion between electron pairs around a central atom.",
      },
    ],
    tryThis:
      "Compare the bond angle of water (104.5°) with methane (109.5°). Both have four electron pairs around the central atom, but water has two lone pairs. What does that suggest about lone-pair repulsion?",
    related: ["solar-system", "wave-superposition"],
  },
  {
    id: "e-03",
    slug: "function-grapher",
    title: "Function Grapher",
    category: "mathematics",
    difficulty: "beginner",
    summary:
      "Change amplitude, frequency, phase, and quadratic coefficients and watch the graph respond.",
    description:
      "Graphs turn equations into shapes. Small changes to a coefficient can stretch, shift, or bend a curve, and the equation readout updates with every control.",
    kind: "function-grapher",
    thumbnail: "graph",
    whatYouSee:
      "A live plot of a sine wave, cosine wave, or quadratic function. The sliders change the parameters in the equation, and the graph redraws immediately. For sine and cosine, amplitude controls height, frequency controls how many cycles fit, and phase shifts the curve left or right.",
    keyTerms: [
      {
        term: "Amplitude",
        definition:
          "The maximum distance of a wave from its central position.",
      },
      {
        term: "Frequency",
        definition:
          "How many cycles of a wave occur in a given interval.",
      },
      {
        term: "Phase shift",
        definition:
          "A horizontal shift of a wave along the x-axis.",
      },
      {
        term: "Parabola",
        definition:
          "The U-shaped curve produced by a quadratic function.",
      },
    ],
    tryThis:
      "Set the function to sine, then change only the phase. How far must the phase move before the wave looks exactly the same again?",
    related: ["wave-superposition", "molecule-shapes"],
  },
  {
    id: "e-04",
    slug: "wave-superposition",
    title: "Wave Superposition",
    category: "physics",
    difficulty: "intermediate",
    summary:
      "Add two waves and see constructive and destructive interference in real time.",
    description:
      "When two waves meet, their displacements add point by point. This principle explains interference patterns in light, sound, water, and quantum matter.",
    kind: "wave-superposition",
    thumbnail: "wave",
    whatYouSee:
      "Three stacked graphs: Wave A, Wave B, and their sum. When the two waves line up, the sum has a larger amplitude (constructive interference). When they are shifted by half a wavelength, they cancel (destructive interference).",
    keyTerms: [
      {
        term: "Superposition",
        definition:
          "The rule that the displacement at a point is the sum of the displacements of each wave.",
      },
      {
        term: "Constructive interference",
        definition:
          "Interference that increases the amplitude because waves arrive in phase.",
      },
      {
        term: "Destructive interference",
        definition:
          "Interference that decreases the amplitude because waves arrive out of phase.",
      },
      {
        term: "Wavelength",
        definition:
          "The distance between two matching points on consecutive cycles of a wave.",
      },
    ],
    tryThis:
      "Make both waves identical. Then change Wave B's phase to π (180°). What happens to the sum? Try changing only the wavelength instead.",
    related: ["function-grapher", "solar-system"],
  },
  {
    id: "e-05",
    slug: "heart-and-circulation",
    title: "Heart and Circulation",
    category: "biology",
    difficulty: "intermediate",
    summary:
      "A planned interactive tour of the heart's chambers, valves, and circulatory loops.",
    description:
      "The heart is a muscular pump with four chambers. The right side sends blood to the lungs, and the left side pumps oxygen-rich blood around the body.",
    kind: "coming-soon",
    thumbnail: "heart",
    whatYouSee:
      "This visualization is still being designed. The finished version will show the chambers, valves, and the path of blood through the pulmonary and systemic circuits.",
    keyTerms: [
      {
        term: "Atrium",
        definition:
          "One of the two upper chambers of the heart that receives blood.",
      },
      {
        term: "Ventricle",
        definition:
          "One of the two lower chambers of the heart that pumps blood out.",
      },
      {
        term: "Valve",
        definition:
          "A flap of tissue that keeps blood flowing in one direction.",
      },
      {
        term: "Pulmonary circulation",
        definition:
          "The loop that carries blood between the heart and the lungs.",
      },
    ],
    tryThis:
      "Before the visualization is ready, trace the path of a red blood cell from the right atrium back to the left atrium. Which organs does it pass through?",
    related: ["neuron-signaling", "solar-system-orbits"],
  },
  {
    id: "e-06",
    slug: "neuron-signaling",
    title: "Neuron Signaling",
    category: "biology",
    difficulty: "advanced",
    summary:
      "A planned interactive model of action potentials and synaptic transmission.",
    description:
      "Neurons send electrical signals along their axons and chemical signals across synapses. Ion channels and neurotransmitter release make this communication possible.",
    kind: "coming-soon",
    thumbnail: "neuron",
    whatYouSee:
      "This visualization is still being designed. The finished version will show membrane potential, ion channel states, and neurotransmitter release at a synapse.",
    keyTerms: [
      {
        term: "Action potential",
        definition:
          "A rapid electrical change that travels along a neuron's membrane.",
      },
      {
        term: "Axon",
        definition:
          "The long projection that carries a signal away from the neuron's cell body.",
      },
      {
        term: "Synapse",
        definition:
          "The junction where one neuron passes a signal to another cell.",
      },
      {
        term: "Neurotransmitter",
        definition:
          "A chemical messenger released across a synapse.",
      },
    ],
    tryThis:
      "Sketch the main stages of an action potential: resting potential, depolarization, repolarization, and hyperpolarization. What ion movements cause each stage?",
    related: ["heart-and-circulation", "wave-superposition"],
  },
];

export function getExploreItem(slug: string): ExploreItem | undefined {
  return EXPLORE_ITEMS.find((item) => item.slug === slug);
}

export function getRelatedExploreItems(item: ExploreItem): ExploreItem[] {
  return item.related
    .map((slug) => getExploreItem(slug))
    .filter((related): related is ExploreItem => Boolean(related));
}

export function matchesExploreQuery(item: ExploreItem, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const haystack = [
    item.title,
    item.summary,
    item.description,
    item.whatYouSee,
    item.tryThis,
    ...item.keyTerms.flatMap((term) => [term.term, term.definition]),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(normalized);
}
