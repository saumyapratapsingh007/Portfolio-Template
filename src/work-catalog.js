import { driveSamples } from './drive-samples.js';
// Visual-content taxonomy from sparse frames across every clip, not authorship credits.
// No matching vlogs or standalone photography/drone work were present.
const assignments = [
  {
    "categories": [
      1,
      8
    ],
    "label": "Protein bar advertisement"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "Cinematic action sequence"
  },
  {
    "categories": [
      1,
      8
    ],
    "label": "Polo apparel campaign"
  },
  {
    "categories": [
      1,
      8
    ],
    "label": "Fashion showcase"
  },
  {
    "categories": [
      2,
      6
    ],
    "label": "Content creation presenter"
  },
  {
    "categories": [
      2,
      6,
      4
    ],
    "label": "Action scene breakdown"
  },
  {
    "categories": [
      1,
      8
    ],
    "label": "Gaming controller commercial"
  },
  {
    "categories": [
      2,
      6
    ],
    "label": "AI campaign presenter"
  },
  {
    "categories": [
      1,
      8
    ],
    "label": "Handbag campaign"
  },
  {
    "categories": [
      8,
      7
    ],
    "label": "Product advertising showreel"
  },
  {
    "categories": [
      1,
      8
    ],
    "label": "Fashion apparel showcase"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "Mythological film montage"
  },
  {
    "categories": [
      3,
      2
    ],
    "label": "Animated promotional poster"
  },
  {
    "categories": [
      2,
      3
    ],
    "label": "Handbag campaign workflow"
  },
  {
    "categories": [
      8,
      7
    ],
    "label": "Sneaker concept"
  },
  {
    "categories": [
      0,
      3
    ],
    "label": "Superhero transformation"
  },
  {
    "categories": [
      1,
      8
    ],
    "label": "Textured shirt showcase"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Moon delivery concept"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "Classroom action sequence"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "Mountain action sequence"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "City action sequence"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "Creature battle sequence"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "City and palace narrative"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Delivery sports concept"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "Hospital drama"
  },
  {
    "categories": [
      8,
      7
    ],
    "label": "Washing machine campaign"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Life story campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Office insect repellent campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Family protection campaign"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Domestic dialogue campaign"
  },
  {
    "categories": [
      0
    ],
    "label": "Temple fantasy"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Romantic life story"
  },
  {
    "categories": [
      1,
      8
    ],
    "label": "Lifestyle product montage"
  },
  {
    "categories": [
      0
    ],
    "label": "School narrative"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Wedding comedy concept"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Family product campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Mattress campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Soft drink action campaign"
  },
  {
    "categories": [
      2,
      6,
      7
    ],
    "label": "Agency presenter promotion"
  },
  {
    "categories": [
      7,
      3
    ],
    "label": "Creature brand concept"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Pet food campaign"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "Romantic music video"
  },
  {
    "categories": [
      7,
      2
    ],
    "label": "Delivery brand personification"
  },
  {
    "categories": [
      2,
      3
    ],
    "label": "Birthday fantasy montage"
  },
  {
    "categories": [
      0,
      2
    ],
    "label": "Nightlife comedy"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Emotional airline campaign"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Cockpit comedy"
  },
  {
    "categories": [
      0,
      2
    ],
    "label": "Neighbourhood comedy"
  },
  {
    "categories": [
      1,
      7,
      8
    ],
    "label": "Jewellery narrative campaign"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Hospital narrative campaign"
  },
  {
    "categories": [
      0,
      2
    ],
    "label": "Car journey comedy"
  },
  {
    "categories": [
      0,
      3
    ],
    "label": "Mythological fantasy"
  },
  {
    "categories": [
      7,
      3
    ],
    "label": "Football dog concept"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Bedroom narrative campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Pain relief campaign"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Romantic comedy twist"
  },
  {
    "categories": [
      0,
      3
    ],
    "label": "Student fantasy"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Hair styling campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Street footwear campaign"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Insurance fantasy"
  },
  {
    "categories": [
      2,
      7
    ],
    "label": "Dussehra campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Top-down hygiene campaign"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Office brand narrative"
  },
  {
    "categories": [
      7,
      3
    ],
    "label": "Horror comedy concept"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Night street police comedy"
  },
  {
    "categories": [
      10,
      4,
      2
    ],
    "label": "Script and production breakdown"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Insurance hospital comedy"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Air conditioner rescue concept"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Investment narrative campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Festive chocolate campaign"
  },
  {
    "categories": [
      7,
      3,
      8
    ],
    "label": "Mosquito repellent animation"
  },
  {
    "categories": [
      1,
      7
    ],
    "label": "Elevator fashion campaign"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Furniture concept"
  },
  {
    "categories": [
      7,
      3
    ],
    "label": "Rooftop animal fantasy"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Soft drink domestic campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Family product comedy"
  },
  {
    "categories": [
      7,
      2
    ],
    "label": "Dhanteras family campaign"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Delivery app narrative"
  },
  {
    "categories": [
      7,
      2
    ],
    "label": "Festive gifting campaign"
  },
  {
    "categories": [
      7,
      3,
      8
    ],
    "label": "Giant mattress fantasy"
  },
  {
    "categories": [
      7,
      8,
      11
    ],
    "label": "Desert water campaign"
  },
  {
    "categories": [
      7,
      2
    ],
    "label": "Festive delivery comedy"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Health insurance campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Motorcycle tyre campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Smartphone campaign"
  },
  {
    "categories": [
      7,
      2
    ],
    "label": "Festive food and family"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Bank comedy"
  },
  {
    "categories": [
      7,
      11
    ],
    "label": "Night street bottle campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Salon hair straightener campaign"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Traffic comedy concept"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Ice cream campaign"
  },
  {
    "categories": [
      1,
      7
    ],
    "label": "Cultural fair apparel campaign"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Wrestling narrative campaign"
  },
  {
    "categories": [
      7,
      11
    ],
    "label": "Desert ensemble brand film"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Battery comedy campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Snack shop campaign"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "School comedy campaign"
  },
  {
    "categories": [
      0,
      3
    ],
    "label": "Pool transformation fantasy"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Snack brand comedy"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Pharmacy and family campaign"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Hospital and home campaign"
  },
  {
    "categories": [
      0,
      3,
      11
    ],
    "label": "Mountain meditation fantasy"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Courtyard comedy"
  },
  {
    "categories": [
      7,
      3
    ],
    "label": "Superhero festive concept"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Cold weather campaign"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Courtroom detergent campaign"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Period banquet narrative"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Wedding night narrative"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "Royal court and horseback film"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Newton-inspired pen campaign"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Restaurant date narrative"
  },
  {
    "categories": [
      0,
      3,
      11
    ],
    "label": "Science fiction alien film"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Police station dialogue"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Instant medicine delivery campaign"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Wedding narrative campaign"
  },
  {
    "categories": [
      7,
      0
    ],
    "label": "Education coaching campaign"
  },
  {
    "categories": [
      0,
      11
    ],
    "label": "Wedding ceremony film"
  },
  {
    "categories": [
      7,
      8
    ],
    "label": "Restaurant toothpaste campaign"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Romantic street comedy"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Airport narrative campaign"
  },
  {
    "categories": [
      0,
      7
    ],
    "label": "Family kitchen comedy"
  }
];
export const workCatalog = driveSamples.map((video, i) => ({ ...video, ...assignments[i] }));
export const categoryVideos = index => workCatalog.filter(video => video.categories.includes(index));
