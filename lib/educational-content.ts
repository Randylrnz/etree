export interface NatureFact {
  id: string
  title: string
  content: string
  category: "plant-biology" | "ecosystem" | "conservation" | "climate"
  difficulty: "beginner" | "intermediate" | "advanced"
  relatedPlants?: string[]
  funFact?: string
  actionTip?: string
}

export const NATURE_FACTS: NatureFact[] = [
  {
    id: "photosynthesis-basics",
    title: "How Plants Make Food",
    content:
      "Plants use sunlight, water, and carbon dioxide to create their own food through photosynthesis. This process also produces oxygen that we breathe!",
    category: "plant-biology",
    difficulty: "beginner",
    relatedPlants: ["rose", "tulip", "sunflower"],
    funFact: "A single tree can produce enough oxygen for two people per day!",
    actionTip: "Plant more trees in your community to help improve air quality.",
  },
  {
    id: "root-systems",
    title: "The Hidden Underground Network",
    content:
      "Plant roots do more than just anchor plants. They form vast underground networks that help plants communicate and share nutrients with each other.",
    category: "plant-biology",
    difficulty: "intermediate",
    relatedPlants: ["narra", "acacia"],
    funFact: "Some tree root systems can extend 3 times wider than the tree is tall!",
    actionTip: "Avoid compacting soil around plants to keep root systems healthy.",
  },
  {
    id: "pollinator-importance",
    title: "The Vital Role of Pollinators",
    content:
      "Bees, butterflies, and other pollinators are essential for plant reproduction. About 1/3 of the food we eat depends on pollination!",
    category: "ecosystem",
    difficulty: "beginner",
    relatedPlants: ["sunflower", "mango"],
    funFact: "A single bee colony can pollinate 300 million flowers in one day!",
    actionTip: "Plant native flowers to support local pollinator populations.",
  },
  {
    id: "carbon-sequestration",
    title: "Trees as Carbon Capture Heroes",
    content:
      "Trees absorb CO2 from the atmosphere and store it in their wood, leaves, and roots. This helps combat climate change by reducing greenhouse gases.",
    category: "conservation",
    difficulty: "intermediate",
    relatedPlants: ["narra", "acacia"],
    funFact: "A mature tree can absorb 48 pounds of CO2 per year!",
    actionTip: "Support reforestation projects to help fight climate change.",
  },
  {
    id: "biodiversity-importance",
    title: "Why Biodiversity Matters",
    content:
      "Diverse ecosystems are more resilient and stable. Each species plays a unique role, and losing even one can have cascading effects throughout the ecosystem.",
    category: "ecosystem",
    difficulty: "advanced",
    funFact: "Scientists estimate there are 8.7 million species on Earth, but we've only identified about 1.2 million!",
    actionTip: "Choose native plants for your garden to support local biodiversity.",
  },
  {
    id: "water-cycle",
    title: "Plants and the Water Cycle",
    content:
      "Plants play a crucial role in the water cycle through transpiration, releasing water vapor into the atmosphere and helping to regulate local climate.",
    category: "climate",
    difficulty: "intermediate",
    funFact: "A large oak tree can transpire 40,000 gallons of water per year!",
    actionTip: "Plant trees near your home to help cool the surrounding area naturally.",
  },
  {
    id: "soil-health",
    title: "The Living Soil Ecosystem",
    content:
      "Healthy soil is teeming with billions of microorganisms that help plants grow. These tiny creatures break down organic matter and make nutrients available to plants.",
    category: "ecosystem",
    difficulty: "intermediate",
    funFact: "One teaspoon of soil contains more microorganisms than there are people on Earth!",
    actionTip: "Compost your kitchen scraps to create nutrient-rich soil for plants.",
  },
  {
    id: "native-plants",
    title: "The Power of Native Plants",
    content:
      "Native plants are adapted to local conditions and require less water and care. They also provide the best habitat and food sources for local wildlife.",
    category: "conservation",
    difficulty: "beginner",
    relatedPlants: ["narra"],
    funFact: "Native plants can reduce garden maintenance by up to 50%!",
    actionTip: "Research and plant native species in your area to support local ecosystems.",
  },
]

export interface TriviaQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: "easy" | "medium" | "hard"
  category: "plants" | "environment" | "conservation"
  pointsReward: number
}

export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: "photosynthesis-question",
    question: "What do plants need for photosynthesis?",
    options: ["Sunlight, water, and carbon dioxide", "Only water and soil", "Just sunlight", "Fertilizer and air"],
    correctAnswer: 0,
    explanation: "Plants use sunlight, water, and carbon dioxide to create glucose and oxygen through photosynthesis.",
    difficulty: "easy",
    category: "plants",
    pointsReward: 5,
  },
  {
    id: "oxygen-production",
    question: "What percentage of Earth's oxygen is produced by trees?",
    options: ["About 28%", "About 50%", "About 70%", "About 90%"],
    correctAnswer: 0,
    explanation:
      "Trees and land plants produce about 28% of Earth's oxygen. The majority comes from ocean phytoplankton!",
    difficulty: "medium",
    category: "environment",
    pointsReward: 10,
  },
  {
    id: "pollinator-food",
    question: "What fraction of human food depends on pollinators?",
    options: ["1/6", "1/4", "1/3", "1/2"],
    correctAnswer: 2,
    explanation: "About 1/3 of the food we eat depends on pollination by bees, butterflies, and other pollinators.",
    difficulty: "medium",
    category: "environment",
    pointsReward: 10,
  },
  {
    id: "carbon-absorption",
    question: "How much CO2 can a mature tree absorb per year?",
    options: ["10 pounds", "25 pounds", "48 pounds", "100 pounds"],
    correctAnswer: 2,
    explanation: "A mature tree can absorb approximately 48 pounds of CO2 per year, helping to combat climate change.",
    difficulty: "hard",
    category: "conservation",
    pointsReward: 15,
  },
  {
    id: "root-system",
    question: "How far can tree roots extend compared to the tree's height?",
    options: ["Same as height", "2 times the height", "3 times the height", "5 times the height"],
    correctAnswer: 2,
    explanation:
      "Tree root systems can extend up to 3 times wider than the tree is tall, creating vast underground networks.",
    difficulty: "hard",
    category: "plants",
    pointsReward: 15,
  },
  {
    id: "native-plants-benefit",
    question: "How much can native plants reduce garden maintenance?",
    options: ["Up to 25%", "Up to 50%", "Up to 75%", "Up to 90%"],
    correctAnswer: 1,
    explanation: "Native plants are adapted to local conditions and can reduce garden maintenance by up to 50%.",
    difficulty: "easy",
    category: "conservation",
    pointsReward: 5,
  },
]

export function getRandomFact(): NatureFact {
  return NATURE_FACTS[Math.floor(Math.random() * NATURE_FACTS.length)]
}

export function getRandomTrivia(): TriviaQuestion {
  return TRIVIA_QUESTIONS[Math.floor(Math.random() * TRIVIA_QUESTIONS.length)]
}

export function getFactsByCategory(category: NatureFact["category"]): NatureFact[] {
  return NATURE_FACTS.filter((fact) => fact.category === category)
}

export function getRelatedFacts(plantId: string): NatureFact[] {
  return NATURE_FACTS.filter((fact) => fact.relatedPlants?.includes(plantId))
}
