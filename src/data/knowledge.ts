export type Discipline =
  | "physics"
  | "chemistry"
  | "mathematics"
  | "astronomy"
  | "biology"
  | "computer-science";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type KnowledgeBlock =
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | { type: "text"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; variant: "info" | "warning"; text: string };

export interface KnowledgeTopic {
  id: string;
  slug: string;
  title: string;
  discipline: Discipline;
  difficulty: Difficulty;
  category: string;
  featured: boolean;
  excerpt: string;
  blocks: KnowledgeBlock[];
  estimatedTime: string;
  prerequisites?: string[];
  related?: string[];
  lastUpdated: string;
}

export const DISCIPLINES: { value: Discipline; label: string }[] = [
  { value: "physics", label: "Physics" },
  { value: "chemistry", label: "Chemistry" },
  { value: "mathematics", label: "Mathematics" },
  { value: "astronomy", label: "Astronomy" },
  { value: "biology", label: "Biology" },
  { value: "computer-science", label: "Computer Science" },
];

export const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

export const TOPICS: KnowledgeTopic[] = [
  // Physics
  {
    id: "k-01",
    slug: "quantum-mechanics",
    title: "Quantum Mechanics: The Nature of Reality",
    discipline: "physics",
    difficulty: "intermediate",
    category: "Quantum Physics",
    featured: true,
    excerpt: "Wave-particle duality, superposition, and uncertainty in the subatomic world.",
    estimatedTime: "18 min",
    blocks: [
      { type: "heading", level: 2, text: "Introduction" },
      {
        type: "text",
        text: "Quantum mechanics describes nature at the scale of atoms and subatomic particles, where probabilities replace the certainties of classical physics.",
      },
      { type: "heading", level: 3, text: "Wave-Particle Duality" },
      {
        type: "text",
        text: "Light and matter behave both as waves and particles. The double-slit experiment shows particles interfering with themselves, a pattern classical mechanics cannot explain.",
      },
      { type: "heading", level: 3, text: "Superposition and Uncertainty" },
      {
        type: "text",
        text: "A quantum system can exist in multiple states at once until measured. Heisenberg's uncertainty principle limits how precisely certain property pairs, such as position and momentum, can be known together.",
      },
      {
        type: "callout",
        variant: "info",
        text: "The Schrödinger equation describes how a quantum state evolves over time.",
      },
    ],
    related: ["relativity"],
    lastUpdated: "2026-03-10",
  },
  {
    id: "k-02",
    slug: "thermodynamics",
    title: "Thermodynamics and Heat Transfer",
    discipline: "physics",
    difficulty: "beginner",
    category: "Classical Physics",
    featured: false,
    excerpt: "Energy, heat, entropy, and the laws that govern thermal systems.",
    estimatedTime: "14 min",
    blocks: [
      { type: "heading", level: 2, text: "The Four Laws" },
      {
        type: "text",
        text: "Thermodynamics studies energy and its transformations. Its laws define temperature, energy conservation, and the direction of spontaneous processes.",
      },
      { type: "heading", level: 3, text: "Entropy" },
      {
        type: "text",
        text: "Entropy measures the dispersal of energy. The second law states that the entropy of an isolated system never decreases over time.",
      },
      {
        type: "callout",
        variant: "info",
        text: "Absolute zero (-273.15 °C) is the theoretical lower limit of temperature.",
      },
    ],
    related: [],
    lastUpdated: "2026-02-18",
  },
  {
    id: "k-03",
    slug: "relativity",
    title: "Special Relativity: Space and Time",
    discipline: "physics",
    difficulty: "advanced",
    category: "Relativity",
    featured: true,
    excerpt: "Einstein's relativity, time dilation, and E=mc².",
    estimatedTime: "22 min",
    blocks: [
      { type: "heading", level: 2, text: "Postulates of Special Relativity" },
      {
        type: "text",
        text: "Einstein's special relativity rests on two postulates: the laws of physics are the same in all inertial frames, and the speed of light is constant for all observers.",
      },
      { type: "heading", level: 3, text: "Time Dilation and E=mc²" },
      {
        type: "text",
        text: "Moving clocks run slower relative to a stationary observer, and mass and energy are equivalent, expressed by E=mc².",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Relativistic effects become noticeable only at speeds close to the speed of light.",
      },
    ],
    prerequisites: ["classical-mechanics"],
    related: ["quantum-mechanics"],
    lastUpdated: "2026-04-02",
  },
  // Chemistry
  {
    id: "k-04",
    slug: "periodic-table",
    title: "The Periodic Table: Elements and Trends",
    discipline: "chemistry",
    difficulty: "beginner",
    category: "Inorganic Chemistry",
    featured: false,
    excerpt: "Periods, groups, atomic structure, and periodic trends.",
    estimatedTime: "12 min",
    blocks: [
      { type: "heading", level: 2, text: "Structure" },
      {
        type: "text",
        text: "The periodic table arranges elements by increasing atomic number. Rows are periods; columns are groups with similar chemical properties.",
      },
      { type: "heading", level: 3, text: "Periodic Trends" },
      {
        type: "text",
        text: "Atomic radius, ionization energy, and electronegativity follow predictable trends across periods and down groups.",
      },
    ],
    related: ["organic-chemistry"],
    lastUpdated: "2026-01-20",
  },
  {
    id: "k-05",
    slug: "organic-chemistry",
    title: "Organic Chemistry: Carbon Compounds",
    discipline: "chemistry",
    difficulty: "intermediate",
    category: "Organic Chemistry",
    featured: false,
    excerpt: "Hydrocarbons, functional groups, and organic reactions.",
    estimatedTime: "20 min",
    blocks: [
      { type: "heading", level: 2, text: "Carbon Bonding" },
      {
        type: "text",
        text: "Carbon forms four covalent bonds, enabling chains, rings, and the vast diversity of organic molecules.",
      },
      { type: "heading", level: 3, text: "Functional Groups" },
      {
        type: "text",
        text: "Hydroxyl, carbonyl, carboxyl, and amino groups determine how organic molecules react.",
      },
    ],
    prerequisites: ["periodic-table"],
    related: [],
    lastUpdated: "2026-03-05",
  },
  {
    id: "k-06",
    slug: "electrochemistry",
    title: "Electrochemistry: Redox Reactions",
    discipline: "chemistry",
    difficulty: "advanced",
    category: "Physical Chemistry",
    featured: false,
    excerpt: "Oxidation, reduction, and galvanic cells.",
    estimatedTime: "20 min",
    blocks: [
      { type: "heading", level: 2, text: "Redox Reactions" },
      {
        type: "text",
        text: "Oxidation is loss of electrons; reduction is gain. Together they power batteries and corrosion.",
      },
      { type: "heading", level: 3, text: "Galvanic Cells" },
      {
        type: "text",
        text: "Spontaneous redox reactions generate electrical potential in electrochemical cells.",
      },
    ],
    prerequisites: ["periodic-table"],
    related: [],
    lastUpdated: "2026-04-15",
  },
  // Astronomy
  {
    id: "k-10",
    slug: "solar-system",
    title: "The Solar System: Our Cosmic Neighborhood",
    discipline: "astronomy",
    difficulty: "beginner",
    category: "Planetary Science",
    featured: true,
    excerpt: "The Sun, planets, moons, and small bodies of our solar system.",
    estimatedTime: "15 min",
    blocks: [
      { type: "heading", level: 2, text: "The Sun and Planets" },
      {
        type: "text",
        text: "Eight planets orbit the Sun, divided into rocky inner planets and gas and ice giants in the outer solar system.",
      },
      { type: "heading", level: 3, text: "Small Bodies" },
      {
        type: "text",
        text: "Asteroids, comets, and dwarf planets hold clues to the solar system's formation.",
      },
    ],
    related: ["stellar-evolution"],
    lastUpdated: "2026-03-22",
  },
  {
    id: "k-11",
    slug: "stellar-evolution",
    title: "Stellar Evolution: Birth and Death of Stars",
    discipline: "astronomy",
    difficulty: "intermediate",
    category: "Astrophysics",
    featured: false,
    excerpt: "Nebulae, main sequence stars, red giants, and supernovae.",
    estimatedTime: "18 min",
    blocks: [
      { type: "heading", level: 2, text: "Stellar Nurseries" },
      {
        type: "text",
        text: "Stars form in giant molecular clouds when gravity collapses gas and dust into protostars.",
      },
      { type: "heading", level: 3, text: "End States" },
      {
        type: "text",
        text: "Stars end as white dwarfs, neutron stars, or black holes, depending on their mass.",
      },
    ],
    prerequisites: ["solar-system"],
    related: ["cosmology"],
    lastUpdated: "2026-04-10",
  },
  {
    id: "k-12",
    slug: "cosmology",
    title: "Cosmology: The Big Bang and Beyond",
    discipline: "astronomy",
    difficulty: "advanced",
    category: "Cosmology",
    featured: false,
    excerpt: "The origin, evolution, and fate of the universe.",
    estimatedTime: "22 min",
    blocks: [
      { type: "heading", level: 2, text: "The Big Bang" },
      {
        type: "text",
        text: "The universe began in a hot, dense state about 13.8 billion years ago and has been expanding ever since.",
      },
      { type: "heading", level: 3, text: "Dark Energy" },
      {
        type: "text",
        text: "Observations show the expansion is accelerating, driven by dark energy.",
      },
    ],
    related: ["stellar-evolution"],
    lastUpdated: "2026-05-01",
  },
  // Biology
  {
    id: "k-13",
    slug: "cell-biology",
    title: "Cell Biology: The Unit of Life",
    discipline: "biology",
    difficulty: "beginner",
    category: "Cellular Biology",
    featured: true,
    excerpt: "Cell structure, organelles, and how cells function.",
    estimatedTime: "14 min",
    blocks: [
      { type: "heading", level: 2, text: "Cell Theory" },
      {
        type: "text",
        text: "All living organisms are composed of cells, the basic structural and functional units of life.",
      },
      { type: "heading", level: 3, text: "Organelles" },
      {
        type: "text",
        text: "The nucleus, mitochondria, ribosomes, and other organelles carry out specialized functions.",
      },
    ],
    related: ["genetics"],
    lastUpdated: "2026-02-10",
  },
  {
    id: "k-14",
    slug: "genetics",
    title: "Genetics: DNA and Inheritance",
    discipline: "biology",
    difficulty: "intermediate",
    category: "Molecular Biology",
    featured: false,
    excerpt: "DNA structure, genes, and how traits are inherited.",
    estimatedTime: "18 min",
    blocks: [
      { type: "heading", level: 2, text: "DNA" },
      {
        type: "text",
        text: "DNA stores genetic instructions in sequences of four nucleotides: adenine, cytosine, guanine, and thymine.",
      },
      { type: "heading", level: 3, text: "Inheritance" },
      {
        type: "text",
        text: "Traits pass from parents to offspring through genes located on chromosomes.",
      },
    ],
    prerequisites: ["cell-biology"],
    related: [],
    lastUpdated: "2026-03-18",
  },
  {
    id: "k-15",
    slug: "ecology",
    title: "Ecology: Ecosystems and Biodiversity",
    discipline: "biology",
    difficulty: "advanced",
    category: "Environmental Biology",
    featured: false,
    excerpt: "Ecosystems, food webs, and biodiversity conservation.",
    estimatedTime: "20 min",
    blocks: [
      { type: "heading", level: 2, text: "Ecosystems" },
      {
        type: "text",
        text: "An ecosystem includes all living organisms in an area plus their physical environment.",
      },
      { type: "heading", level: 3, text: "Biodiversity" },
      {
        type: "text",
        text: "Biodiversity underpins ecosystem resilience and the services nature provides to people.",
      },
    ],
    related: ["cell-biology"],
    lastUpdated: "2026-04-25",
  },
  // Computer Science
  {
    id: "k-16",
    slug: "algorithms",
    title: "Algorithms: Sorting and Searching",
    discipline: "computer-science",
    difficulty: "beginner",
    category: "Algorithms",
    featured: true,
    excerpt: "Time complexity, sorting algorithms, and binary search.",
    estimatedTime: "16 min",
    blocks: [
      { type: "heading", level: 2, text: "Big O Notation" },
      {
        type: "text",
        text: "Big O describes how an algorithm's runtime or space grows with input size.",
      },
      { type: "heading", level: 3, text: "Sorting and Search" },
      {
        type: "text",
        text: "Merge sort and quicksort order data efficiently; binary search finds values in sorted arrays in logarithmic time.",
      },
    ],
    related: ["computer-architecture"],
    lastUpdated: "2026-02-05",
  },
  {
    id: "k-17",
    slug: "computer-architecture",
    title: "Computer Architecture: How CPUs Work",
    discipline: "computer-science",
    difficulty: "intermediate",
    category: "Systems",
    featured: false,
    excerpt: "CPU cores, caches, memory hierarchy, and instruction execution.",
    estimatedTime: "18 min",
    blocks: [
      { type: "heading", level: 2, text: "The CPU" },
      {
        type: "text",
        text: "The central processor fetches, decodes, and executes instructions stored in memory.",
      },
      { type: "heading", level: 3, text: "Memory Hierarchy" },
      {
        type: "text",
        text: "Registers, caches, and RAM balance speed, capacity, and cost.",
      },
    ],
    prerequisites: ["algorithms"],
    related: [],
    lastUpdated: "2026-03-30",
  },
  {
    id: "k-18",
    slug: "machine-learning",
    title: "Machine Learning: Foundations",
    discipline: "computer-science",
    difficulty: "advanced",
    category: "Artificial Intelligence",
    featured: true,
    excerpt: "Supervised learning, models, and neural network basics.",
    estimatedTime: "24 min",
    blocks: [
      { type: "heading", level: 2, text: "Supervised Learning" },
      {
        type: "text",
        text: "Models learn to map inputs to outputs from labeled training examples.",
      },
      { type: "heading", level: 3, text: "Neural Networks" },
      {
        type: "text",
        text: "Layers of interconnected neurons learn representations for tasks such as image and language understanding.",
      },
    ],
    prerequisites: ["algorithms", "linear-algebra"],
    related: [],
    lastUpdated: "2026-05-12",
  },
];