export type DiscoverCategory =
  | "science"
  | "technology"
  | "space"
  | "discoveries";

export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "pullquote"; text: string };

export interface DiscoverArticle {
  id: string;
  slug: string;
  title: string;
  standfirst: string;
  category: DiscoverCategory;
  byline: string;
  date: string;
  featured: boolean;
  isSample: true;
  body: ArticleBlock[];
  keyTakeaways: string[];
  sources: string[];
  related: string[];
}

export const DISCOVER_CATEGORIES: {
  value: DiscoverCategory;
  labelKey: string;
}[] = [
  { value: "science", labelKey: "discover.category.science" },
  { value: "technology", labelKey: "discover.category.technology" },
  { value: "space", labelKey: "discover.category.space" },
  { value: "discoveries", labelKey: "discover.category.discoveries" },
];

export const DISCOVER_ARTICLES: DiscoverArticle[] = [
  {
    id: "d-01",
    slug: "how-stars-are-born-and-die",
    title: "How Stars Are Born and How They Die",
    standfirst:
      "Stars are element factories: they fuse light nuclei into heavier ones, then scatter those elements when they die.",
    category: "science",
    byline: "NEXUS Editorial Team",
    date: "2026-01-08",
    featured: true,
    isSample: true,
    body: [
      {
        type: "paragraph",
        text: "A star begins as a cold cloud of gas and dust. Gravity pulls the cloud inward, and as it contracts it heats up. When the centre becomes hot and dense enough, hydrogen nuclei begin to fuse into helium. That fusion releases energy, and a new star shines.",
      },
      { type: "heading", text: "From cloud to star" },
      {
        type: "paragraph",
        text: "The collapsing cloud first forms a rotating disc with a dense core called a protostar. The protostar is not yet a true star because fusion has not started. Once the core reaches the right temperature, fusion ignites and the outward pressure of the energy released balances the inward pull of gravity.",
      },
      { type: "heading", text: "The main sequence" },
      {
        type: "paragraph",
        text: "Most of a star's life is spent on the main sequence, fusing hydrogen in its core. The balance between gravity and pressure is stable, so the star shines steadily for millions to billions of years. More massive stars burn hotter and faster, so they use up their fuel sooner.",
      },
      {
        type: "pullquote",
        text: "A star is a balance between gravity pulling inward and pressure pushing outward.",
      },
      { type: "heading", text: "The end depends on mass" },
      {
        type: "paragraph",
        text: "When the core runs out of hydrogen, the star changes. A low-mass star like the Sun expands into a red giant, then sheds its outer layers and leaves behind a white dwarf. A high-mass star can explode as a supernova, leaving a neutron star or, if enough mass remains, a black hole.",
      },
      {
        type: "list",
        items: [
          "Low-mass stars end as white dwarfs.",
          "Massive stars can end as neutron stars or black holes.",
          "Supernovae spread heavy elements into space, where new stars and planets can form.",
        ],
      },
      {
        type: "paragraph",
        text: "The calcium in your bones and the iron in your blood were made through nuclear reactions in stars or in stellar explosions. In that sense, studying stars is also studying the origin of the elements around us.",
      },
    ],
    keyTakeaways: [
      "Stars form when gravity collapses a cloud of gas and dust until fusion begins.",
      "Main-sequence stars balance gravity with the pressure created by fusion.",
      "A star's mass determines how it lives and how it dies.",
      "Stellar deaths spread heavy elements that become part of new stars and planets.",
    ],
    sources: [
      "TODO: add a real, verifiable reference on stellar evolution.",
      "TODO: add a source for the origin of heavy elements in supernovae.",
    ],
    related: ["how-black-holes-form", "the-search-for-exoplanets"],
  },
  {
    id: "d-02",
    slug: "how-neural-networks-learn",
    title: "How Neural Networks Learn",
    standfirst:
      "A neural network adjusts millions of numbers until its predictions improve. The core idea is simpler than the name suggests.",
    category: "technology",
    byline: "NEXUS Editorial Team",
    date: "2026-01-10",
    featured: false,
    isSample: true,
    body: [
      {
        type: "paragraph",
        text: "A neural network is a mathematical function with many adjustable numbers called weights. It takes an input, such as an image or a sentence, and produces an output, such as a label or a prediction. Learning means changing the weights so the output gets closer to the correct answer.",
      },
      { type: "heading", text: "Layers of simple operations" },
      {
        type: "paragraph",
        text: "The network is organised in layers. Each layer combines the previous layer's values using weights and a non-linear activation function. Early layers may detect simple patterns, while later layers combine them into more abstract features. The word neural is a loose analogy to biological neurons, not a claim that the network works like a brain.",
      },
      { type: "heading", text: "Measuring error" },
      {
        type: "paragraph",
        text: "During training, the network makes a prediction and compares it with the correct answer. A loss function turns that difference into a number. The goal is to make the loss small across many examples, not just one.",
      },
      {
        type: "pullquote",
        text: "Learning is a loop: predict, measure the error, adjust the weights, and repeat.",
      },
      { type: "heading", text: "Gradient descent and backpropagation" },
      {
        type: "paragraph",
        text: "Backpropagation calculates how each weight contributed to the error. Gradient descent then nudges each weight in the direction that should reduce the loss. Repeat this process over many batches of data, and the network gradually improves.",
      },
      {
        type: "paragraph",
        text: "Training does not guarantee understanding. A network can learn patterns that do not generalise to new situations, or pick up biases in its data. That is why testing, careful data collection, and human oversight matter.",
      },
    ],
    keyTakeaways: [
      "A neural network is a large adjustable function, not a literal copy of a brain.",
      "Training compares predictions with correct answers and measures the error.",
      "Backpropagation and gradient descent adjust the weights to reduce that error.",
      "Good training data and testing are essential because networks can learn the wrong patterns.",
    ],
    sources: [
      "TODO: add a real, verifiable reference on neural network training.",
      "TODO: add a source on gradient descent and backpropagation.",
    ],
    related: ["how-gps-uses-relativity", "why-the-sky-is-blue"],
  },
  {
    id: "d-03",
    slug: "why-the-sky-is-blue",
    title: "Why the Sky Is Blue",
    standfirst:
      "Sunlight contains every visible colour. The atmosphere scatters the short wavelengths much more strongly than the long ones.",
    category: "science",
    byline: "NEXUS Editorial Team",
    date: "2026-01-12",
    featured: false,
    isSample: true,
    body: [
      {
        type: "paragraph",
        text: "White sunlight is a mixture of wavelengths. When it enters Earth's atmosphere, it interacts with molecules of nitrogen and oxygen. The molecules scatter some of that light in all directions, and the amount of scattering depends strongly on wavelength.",
      },
      { type: "heading", text: "Rayleigh scattering" },
      {
        type: "paragraph",
        text: "For particles much smaller than the wavelength of light, scattering is approximately proportional to one over the fourth power of wavelength. Blue light has a shorter wavelength than red light, so it is scattered much more. That scattered blue light reaches your eyes from every direction of the sky.",
      },
      {
        type: "pullquote",
        text: "The sky looks blue because blue light is scattered across the whole sky, not because the atmosphere contains blue dye.",
      },
      { type: "heading", text: "Why not violet?" },
      {
        type: "paragraph",
        text: "Violet light has an even shorter wavelength than blue, so it is scattered more. However, the Sun emits less violet light than blue, and the human eye is less sensitive to violet. The mixture that reaches us looks blue.",
      },
      { type: "heading", text: "Why sunsets are red" },
      {
        type: "paragraph",
        text: "Near sunrise and sunset, sunlight travels through more atmosphere to reach you. Much of the blue light is scattered away along the long path, so the direct light that remains looks orange or red. The same scattering explains why distant mountains can look hazy and blue.",
      },
    ],
    keyTakeaways: [
      "Sunlight contains a mixture of visible wavelengths.",
      "Air molecules scatter shorter wavelengths more strongly than longer ones.",
      "The scattered blue light makes the sky appear blue from every direction.",
      "Long paths through the atmosphere at sunset remove more blue light, leaving reds and oranges.",
    ],
    sources: [
      "TODO: add a real, verifiable reference on Rayleigh scattering.",
      "TODO: add a source on atmospheric optics and sunset colours.",
    ],
    related: ["how-stars-are-born-and-die", "how-gps-uses-relativity"],
  },
  {
    id: "d-04",
    slug: "how-black-holes-form",
    title: "How Black Holes Form",
    standfirst:
      "When a massive star runs out of fuel, gravity can win. The result is a region where escape velocity exceeds the speed of light.",
    category: "space",
    byline: "NEXUS Editorial Team",
    date: "2026-01-14",
    featured: false,
    isSample: true,
    body: [
      {
        type: "paragraph",
        text: "A black hole is not a hole in space. It is a region where matter is packed so densely that its gravity prevents even light from escaping. The boundary of that region is called the event horizon.",
      },
      { type: "heading", text: "The death of a massive star" },
      {
        type: "paragraph",
        text: "Stars shine because fusion pushes outward against gravity. A very massive star fuses heavier elements in its core until it builds up iron. Iron fusion does not release energy, so the outward pressure suddenly drops. The core collapses, and the outer layers can be blown away in a supernova.",
      },
      {
        type: "pullquote",
        text: "The event horizon is not a surface you could touch; it is the point of no return for light and matter.",
      },
      { type: "heading", text: "What remains" },
      {
        type: "paragraph",
        text: "If the remaining core is below a certain mass, it becomes a neutron star. If it is above that limit, nothing known can stop the collapse, and a stellar-mass black hole forms. The exact mass limit depends on the star's composition and rotation, but the general picture is well established.",
      },
      { type: "heading", text: "Supermassive black holes" },
      {
        type: "paragraph",
        text: "Most large galaxies contain a supermassive black hole at their centre. These are millions to billions of times the Sun's mass. How they grew so large is still an active area of research, and astronomers study them by observing the motion of nearby stars and the light from surrounding matter.",
      },
    ],
    keyTakeaways: [
      "A black hole is a region where escape velocity exceeds the speed of light.",
      "Stellar-mass black holes can form when the core of a massive star collapses.",
      "The event horizon marks the boundary beyond which light cannot escape.",
      "Supermassive black holes exist at the centres of many galaxies, but their growth is still studied.",
    ],
    sources: [
      "TODO: add a real, verifiable reference on stellar-mass black hole formation.",
      "TODO: add a source on supermassive black holes and galactic centres.",
    ],
    related: ["how-stars-are-born-and-die", "the-search-for-exoplanets"],
  },
  {
    id: "d-05",
    slug: "how-vaccines-train-the-immune-system",
    title: "How Vaccines Train the Immune System",
    standfirst:
      "A vaccine shows the immune system a harmless preview of a pathogen so it can respond faster next time.",
    category: "science",
    byline: "NEXUS Editorial Team",
    date: "2026-01-16",
    featured: false,
    isSample: true,
    body: [
      {
        type: "paragraph",
        text: "The immune system recognises foreign molecules called antigens. When a pathogen enters the body, specialised cells present antigens to other immune cells and trigger a response. A vaccine exposes the immune system to a safe version of an antigen without causing the disease.",
      },
      { type: "heading", text: "A preview, not the full attack" },
      {
        type: "paragraph",
        text: "Vaccines can use inactivated pathogens, weakened pathogens, protein subunits, or genetic instructions that tell cells to make an antigen. The goal is the same: give the immune system enough information to recognise the target without the risk of a full infection.",
      },
      {
        type: "pullquote",
        text: "A vaccine does not replace the immune system; it gives the immune system a head start.",
      },
      { type: "heading", text: "Memory cells" },
      {
        type: "paragraph",
        text: "After an infection or vaccination, some B cells and T cells become memory cells. They remain in the body and respond quickly if the same antigen appears again. That faster response can prevent illness or make it milder.",
      },
      { type: "heading", text: "Why community coverage matters" },
      {
        type: "paragraph",
        text: "When many people are immune, a pathogen has fewer opportunities to spread. This can protect people who cannot be vaccinated or whose immune systems are weaker. The exact level of coverage needed depends on the disease and the vaccine.",
      },
    ],
    keyTakeaways: [
      "Vaccines expose the immune system to a safe preview of a pathogen's antigen.",
      "The immune system produces memory cells that respond faster on later exposure.",
      "Different vaccine types deliver antigens in different ways.",
      "High community coverage can slow transmission and protect vulnerable people.",
    ],
    sources: [
      "TODO: add a real, verifiable reference on vaccine immunology.",
      "TODO: add a source on immune memory and community immunity.",
    ],
    related: ["why-the-sky-is-blue", "how-neural-networks-learn"],
  },
  {
    id: "d-06",
    slug: "what-plate-tectonics-explains",
    title: "What Plate Tectonics Explains",
    standfirst:
      "Earth's outer shell is broken into moving plates. Their interactions build mountains, open oceans, and trigger earthquakes.",
    category: "discoveries",
    byline: "NEXUS Editorial Team",
    date: "2026-01-18",
    featured: false,
    isSample: true,
    body: [
      {
        type: "paragraph",
        text: "Earth's rigid outer shell, the lithosphere, is divided into large plates that move slowly over the softer layer beneath. Plate tectonics is the framework that explains why continents drift, why earthquakes cluster in certain regions, and why mountain ranges form where plates collide.",
      },
      { type: "heading", text: "From continental drift to plate tectonics" },
      {
        type: "paragraph",
        text: "Early maps showed that some continents look as if they could fit together. Later evidence from fossils, rock formations, and the ocean floor supported the idea that continents move. Seafloor spreading provided a mechanism: new oceanic crust forms at mid-ocean ridges and moves away from them.",
      },
      {
        type: "pullquote",
        text: "Plate tectonics turned separate observations into one connected explanation of Earth's surface.",
      },
      { type: "heading", text: "Three kinds of boundaries" },
      {
        type: "list",
        items: [
          "Divergent boundaries: plates move apart, and new crust forms.",
          "Convergent boundaries: plates collide, producing mountains, volcanoes, or deep ocean trenches.",
          "Transform boundaries: plates slide past each other, causing earthquakes.",
        ],
      },
      {
        type: "paragraph",
        text: "The plates move only a few centimetres per year, about as fast as fingernails grow. Over millions of years, that small motion reshapes continents and oceans. Studying plate boundaries helps scientists understand earthquake and volcano hazards.",
      },
    ],
    keyTakeaways: [
      "Earth's lithosphere is divided into plates that move over the mantle.",
      "Seafloor spreading helped explain how continents can drift.",
      "Divergent, convergent, and transform boundaries produce different geological features.",
      "Plate motion is slow but has large effects over geological time.",
    ],
    sources: [
      "TODO: add a real, verifiable reference on plate tectonics.",
      "TODO: add a source on seafloor spreading and plate boundaries.",
    ],
    related: ["how-stars-are-born-and-die", "why-the-sky-is-blue"],
  },
  {
    id: "d-07",
    slug: "how-gps-uses-relativity",
    title: "How GPS Uses Relativity",
    standfirst:
      "Satellite clocks run at a different rate than clocks on the ground. GPS corrects for both special and general relativity.",
    category: "technology",
    byline: "NEXUS Editorial Team",
    date: "2026-01-20",
    featured: false,
    isSample: true,
    body: [
      {
        type: "paragraph",
        text: "GPS receivers calculate position by measuring how long signals take to travel from several satellites. Because light travels at a known speed, a small timing error becomes a large position error. The system therefore depends on extremely accurate clocks.",
      },
      { type: "heading", text: "Two relativistic effects" },
      {
        type: "paragraph",
        text: "Satellite clocks move relative to receivers on the ground, and special relativity predicts that moving clocks run slightly slower. But the satellites are also farther from Earth's mass, where gravity is weaker, and general relativity predicts that clocks there run slightly faster. The two effects do not cancel.",
      },
      {
        type: "pullquote",
        text: "GPS works because engineers account for relativity in the clocks, not because relativity is optional at everyday speeds.",
      },
      { type: "heading", text: "Correcting the clocks" },
      {
        type: "paragraph",
        text: "The net effect is a small but steady drift between satellite clocks and ground clocks. GPS satellites are designed with clock frequencies adjusted so that the signals received on the ground stay synchronised. Without these corrections, position errors would grow quickly.",
      },
      {
        type: "paragraph",
        text: "The same principles apply to other satellite navigation systems. Relativity is not only a theory about extreme objects; it is part of the engineering of everyday navigation.",
      },
    ],
    keyTakeaways: [
      "GPS depends on precise timing from satellite clocks.",
      "Special relativity makes moving satellite clocks run slower.",
      "General relativity makes clocks in weaker gravity run faster.",
      "GPS corrects for the net relativistic drift to keep positions accurate.",
    ],
    sources: [
      "TODO: add a real, verifiable reference on relativistic corrections in GPS.",
      "TODO: add a source on satellite navigation timing.",
    ],
    related: ["how-neural-networks-learn", "how-black-holes-form"],
  },
  {
    id: "d-08",
    slug: "the-search-for-exoplanets",
    title: "The Search for Exoplanets",
    standfirst:
      "Most known planets orbit other stars. Astronomers find them by watching for tiny dips in starlight and wobbles in stellar motion.",
    category: "space",
    byline: "NEXUS Editorial Team",
    date: "2026-01-22",
    featured: false,
    isSample: true,
    body: [
      {
        type: "paragraph",
        text: "An exoplanet is a planet that orbits a star other than the Sun. Because exoplanets are faint and close to bright stars, astronomers usually detect them indirectly. Each method leaves a different signature.",
      },
      { type: "heading", text: "The transit method" },
      {
        type: "paragraph",
        text: "If a planet's orbit crosses in front of its star from our viewpoint, it blocks a small fraction of the star's light. Repeated dips in brightness reveal the planet's orbital period. The depth of the dip helps estimate the planet's size relative to the star.",
      },
      { type: "heading", text: "The radial velocity method" },
      {
        type: "paragraph",
        text: "A planet and its star orbit a shared centre of mass. As the star moves slightly toward and away from us, its light shifts in wavelength. Measuring that shift over time reveals the planet's gravitational pull and gives a lower limit on its mass.",
      },
      {
        type: "pullquote",
        text: "Most exoplanets are found by their effects on starlight, not by direct photographs.",
      },
      { type: "heading", text: "The habitable zone" },
      {
        type: "paragraph",
        text: "The habitable zone is the range of orbits where a planet could have liquid water on its surface, given the right atmosphere. Being in the zone does not prove that life exists. Astronomers also study a planet's atmosphere, temperature, and host star to judge whether it could be habitable.",
      },
      {
        type: "paragraph",
        text: "Future telescopes will search for atmospheric signatures that might indicate life, but such signals are difficult to measure and require careful confirmation.",
      },
    ],
    keyTakeaways: [
      "Exoplanets are usually detected through their effects on their host stars.",
      "Transits reveal a planet's size and orbital period.",
      "Radial velocity measurements reveal a planet's gravitational pull.",
      "The habitable zone is a starting point, not proof that a planet supports life.",
    ],
    sources: [
      "TODO: add a real, verifiable reference on exoplanet detection methods.",
      "TODO: add a source on the habitable zone and atmospheric characterization.",
    ],
    related: ["how-stars-are-born-and-die", "how-black-holes-form"],
  },
];

export const BIG_QUESTIONS: { id: string; question: string; slug: string }[] = [
  {
    id: "q-01",
    question: "How do stars forge the elements in your body?",
    slug: "how-stars-are-born-and-die",
  },
  {
    id: "q-02",
    question: "Why is the sky blue?",
    slug: "why-the-sky-is-blue",
  },
  {
    id: "q-03",
    question: "How do machines learn from data?",
    slug: "how-neural-networks-learn",
  },
  {
    id: "q-04",
    question: "What would you see at the edge of a black hole?",
    slug: "how-black-holes-form",
  },
];

export function getArticle(slug: string): DiscoverArticle | undefined {
  return DISCOVER_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(article: DiscoverArticle): DiscoverArticle[] {
  return article.related
    .map((slug) => getArticle(slug))
    .filter((related): related is DiscoverArticle => Boolean(related));
}

export function getFeaturedArticle(): DiscoverArticle {
  return DISCOVER_ARTICLES.find((article) => article.featured) ?? DISCOVER_ARTICLES[0];
}
