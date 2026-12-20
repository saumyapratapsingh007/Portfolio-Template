import { driveSamples } from './drive-samples.js';
// One primary category per video, based on sampled visual content, not authorship credits.
// No matching vlogs or standalone photography/drone work were present.
const assignments = [
  {
    "label": "Protein bar advertisement",
    "category": 1
  },
  {
    "label": "Cinematic action sequence",
    "category": 0
  },
  {
    "label": "Polo apparel campaign",
    "category": 1
  },
  {
    "label": "Fashion showcase",
    "category": 1
  },
  {
    "label": "Content creation presenter",
    "category": 2
  },
  {
    "label": "Action scene breakdown",
    "category": 2
  },
  {
    "label": "Gaming controller commercial",
    "category": 1
  },
  {
    "label": "AI campaign presenter",
    "category": 2
  },
  {
    "label": "Handbag campaign",
    "category": 1
  },
  {
    "label": "Product advertising showreel",
    "category": 8
  },
  {
    "label": "Fashion apparel showcase",
    "category": 1
  },
  {
    "label": "Mythological film montage",
    "category": 0
  },
  {
    "label": "Animated promotional poster",
    "category": 3
  },
  {
    "label": "Handbag campaign workflow",
    "category": 2
  },
  {
    "label": "Sneaker concept",
    "category": 8
  },
  {
    "label": "Superhero transformation",
    "category": 0
  },
  {
    "label": "Textured shirt showcase",
    "category": 1
  },
  {
    "label": "Moon delivery concept",
    "category": 7
  },
  {
    "label": "Classroom action sequence",
    "category": 0
  },
  {
    "label": "Mountain action sequence",
    "category": 0
  },
  {
    "label": "City action sequence",
    "category": 0
  },
  {
    "label": "Creature battle sequence",
    "category": 0
  },
  {
    "label": "City and palace narrative",
    "category": 0
  },
  {
    "label": "Delivery sports concept",
    "category": 7
  },
  {
    "label": "Hospital drama",
    "category": 0
  },
  {
    "label": "Washing machine campaign",
    "category": 8
  },
  {
    "label": "Life story campaign",
    "category": 0
  },
  {
    "label": "Office insect repellent campaign",
    "category": 7
  },
  {
    "label": "Family protection campaign",
    "category": 7
  },
  {
    "label": "Domestic dialogue campaign",
    "category": 7
  },
  {
    "label": "Temple fantasy",
    "category": 0
  },
  {
    "label": "Romantic life story",
    "category": 7
  },
  {
    "label": "Lifestyle product montage",
    "category": 1
  },
  {
    "label": "School narrative",
    "category": 0
  },
  {
    "label": "Wedding comedy concept",
    "category": 7
  },
  {
    "label": "Family product campaign",
    "category": 7
  },
  {
    "label": "Mattress campaign",
    "category": 7
  },
  {
    "label": "Soft drink action campaign",
    "category": 7
  },
  {
    "label": "Agency presenter promotion",
    "category": 2
  },
  {
    "label": "Creature brand concept",
    "category": 7
  },
  {
    "label": "Pet food campaign",
    "category": 7
  },
  {
    "label": "Romantic music video",
    "category": 0
  },
  {
    "label": "Delivery brand personification",
    "category": 7
  },
  {
    "label": "Birthday fantasy montage",
    "category": 2
  },
  {
    "label": "Nightlife comedy",
    "category": 0
  },
  {
    "label": "Emotional airline campaign",
    "category": 7
  },
  {
    "label": "Cockpit comedy",
    "category": 7
  },
  {
    "label": "Neighbourhood comedy",
    "category": 0
  },
  {
    "label": "Jewellery narrative campaign",
    "category": 1
  },
  {
    "label": "Hospital narrative campaign",
    "category": 0
  },
  {
    "label": "Car journey comedy",
    "category": 0
  },
  {
    "label": "Mythological fantasy",
    "category": 0
  },
  {
    "label": "Football dog concept",
    "category": 7
  },
  {
    "label": "Bedroom narrative campaign",
    "category": 7
  },
  {
    "label": "Pain relief campaign",
    "category": 7
  },
  {
    "label": "Romantic comedy twist",
    "category": 0
  },
  {
    "label": "Student fantasy",
    "category": 0
  },
  {
    "label": "Hair styling campaign",
    "category": 7
  },
  {
    "label": "Street footwear campaign",
    "category": 7
  },
  {
    "label": "Insurance fantasy",
    "category": 7
  },
  {
    "label": "Dussehra campaign",
    "category": 2
  },
  {
    "label": "Top-down hygiene campaign",
    "category": 7
  },
  {
    "label": "Office brand narrative",
    "category": 7
  },
  {
    "label": "Horror comedy concept",
    "category": 7
  },
  {
    "label": "Night street police comedy",
    "category": 0
  },
  {
    "label": "Script and production breakdown",
    "category": 10
  },
  {
    "label": "Insurance hospital comedy",
    "category": 7
  },
  {
    "label": "Air conditioner rescue concept",
    "category": 7
  },
  {
    "label": "Investment narrative campaign",
    "category": 7
  },
  {
    "label": "Festive chocolate campaign",
    "category": 7
  },
  {
    "label": "Mosquito repellent animation",
    "category": 7
  },
  {
    "label": "Elevator fashion campaign",
    "category": 1
  },
  {
    "label": "Furniture concept",
    "category": 7
  },
  {
    "label": "Rooftop animal fantasy",
    "category": 7
  },
  {
    "label": "Soft drink domestic campaign",
    "category": 7
  },
  {
    "label": "Family product comedy",
    "category": 7
  },
  {
    "label": "Dhanteras family campaign",
    "category": 7
  },
  {
    "label": "Delivery app narrative",
    "category": 7
  },
  {
    "label": "Festive gifting campaign",
    "category": 7
  },
  {
    "label": "Giant mattress fantasy",
    "category": 7
  },
  {
    "label": "Desert water campaign",
    "category": 7
  },
  {
    "label": "Festive delivery comedy",
    "category": 7
  },
  {
    "label": "Health insurance campaign",
    "category": 7
  },
  {
    "label": "Motorcycle tyre campaign",
    "category": 7
  },
  {
    "label": "Smartphone campaign",
    "category": 7
  },
  {
    "label": "Festive food and family",
    "category": 7
  },
  {
    "label": "Bank comedy",
    "category": 7
  },
  {
    "label": "Night street bottle campaign",
    "category": 7
  },
  {
    "label": "Salon hair straightener campaign",
    "category": 7
  },
  {
    "label": "Traffic comedy concept",
    "category": 7
  },
  {
    "label": "Ice cream campaign",
    "category": 7
  },
  {
    "label": "Cultural fair apparel campaign",
    "category": 1
  },
  {
    "label": "Wrestling narrative campaign",
    "category": 7
  },
  {
    "label": "Desert ensemble brand film",
    "category": 7
  },
  {
    "label": "Battery comedy campaign",
    "category": 7
  },
  {
    "label": "Snack shop campaign",
    "category": 7
  },
  {
    "label": "School comedy campaign",
    "category": 0
  },
  {
    "label": "Pool transformation fantasy",
    "category": 0
  },
  {
    "label": "Snack brand comedy",
    "category": 7
  },
  {
    "label": "Pharmacy and family campaign",
    "category": 7
  },
  {
    "label": "Hospital and home campaign",
    "category": 7
  },
  {
    "label": "Mountain meditation fantasy",
    "category": 0
  },
  {
    "label": "Courtyard comedy",
    "category": 0
  },
  {
    "label": "Superhero festive concept",
    "category": 7
  },
  {
    "label": "Cold weather campaign",
    "category": 0
  },
  {
    "label": "Courtroom detergent campaign",
    "category": 7
  },
  {
    "label": "Period banquet narrative",
    "category": 0
  },
  {
    "label": "Wedding night narrative",
    "category": 0
  },
  {
    "label": "Royal court and horseback film",
    "category": 0
  },
  {
    "label": "Newton-inspired pen campaign",
    "category": 7
  },
  {
    "label": "Restaurant date narrative",
    "category": 0
  },
  {
    "label": "Science fiction alien film",
    "category": 0
  },
  {
    "label": "Police station dialogue",
    "category": 0
  },
  {
    "label": "Instant medicine delivery campaign",
    "category": 7
  },
  {
    "label": "Wedding narrative campaign",
    "category": 0
  },
  {
    "label": "Education coaching campaign",
    "category": 7
  },
  {
    "label": "Wedding ceremony film",
    "category": 0
  },
  {
    "label": "Restaurant toothpaste campaign",
    "category": 7
  },
  {
    "label": "Romantic street comedy",
    "category": 0
  },
  {
    "label": "Airport narrative campaign",
    "category": 0
  },
  {
    "label": "Family kitchen comedy",
    "category": 0
  }
];
export const workCatalog = driveSamples.map((video, i) => ({ ...video, ...assignments[i] }));
export const categoryVideos = index => workCatalog.filter(video => video.category === index);
