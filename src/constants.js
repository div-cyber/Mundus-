// ═══════════════════════════════════════════════════════════════════
// MUNDUS · DATASET  (6 genres × 50 words)
// To add/edit words: find the genre below and update the array.
// ═══════════════════════════════════════════════════════════════════
export const WORD_BANK = {
  "🎬 Movies & TV Shows": [
    "Cartoon","Cinema","Popcorn","Remote","Netflix","Hero","Villain","Trailer","Episode","Comedy",
    "Horror","Anime","Drama","Action","Scene","Dialogue","Ticket","Screen","Camera","Director",
    "Actor","Actress","Subtitle","Binge","Advertisement","Channel","Doraemon","Shinchan","Naruto","Pikachu",
    "Pokémon","Tom & Jerry","Avengers","Batman","Superman","Barbie","Frozen","Titanic","Wednesday","Minions",
    "SpongeBob","Harry Potter","Spider-Man","Kung Fu Panda","TV Show","Web Series","Marvel","Disney",
    "Cartoon Network","Opening Song",
  ],
  "🏫 School & College": [
    "Homework","Exam","Tiffin","Backpack","Bench","Attendance","Chalk","Whiteboard","Marker","Teacher",
    "Principal","Punishment","Library","Hostel","Assembly","Notebook","Calculator","Project","Uniform","ID Card",
    "Classroom","Monitor","Lab","Practical","Lunch Break","Bell","Bus","Pencil","Eraser","Sharpener",
    "Compass Box","Ruler","Map","Globe","Computer Lab","Friend Circle","Last Bench","Group Study","Viva","Result",
    "Holiday","Sports Day","Annual Function","Dance Practice","Debate","Science Fair","Tuition","Cheat Sheet",
    "Roll Number","Report Card",
  ],
  "🍔 Food & Drink": [
    "Pizza","Burger","Momos","Chowmein","Tea","Coffee","Coke","Ice Cream","Chocolate","Donut",
    "Popcorn","Sandwich","Cake","Fries","Noodles","Lemonade","Biryani","Pasta","Soup","Biscuit",
    "Chips","Candy","Milkshake","Juice","Watermelon","Apple","Mango","Orange","Banana","Rice",
    "Dal","Pickle","Paneer","Omelette","Bread","Butter","Jam","Lollipop","Cupcake","Hotdog",
    "Sausage","Fried Rice","Ketchup","Mayonnaise","Corn","Tea Stall","Street Food","Birthday Cake",
    "Energy Drink","Cotton Candy",
  ],
  "🐶 Animals & Birds": [
    "Dog","Cat","Puppy","Kitten","Tiger","Lion","Panda","Rabbit","Monkey","Elephant",
    "Horse","Parrot","Crow","Owl","Peacock","Penguin","Dolphin","Fish","Goat","Cow",
    "Buffalo","Camel","Deer","Bear","Fox","Wolf","Squirrel","Mouse","Hamster","Turtle",
    "Crocrocodile","Snake","Eagle","Sparrow","Pigeon","Hen","Rooster","Duck","Swan","Bee",
    "Butterfly","Ant","Spider","Whale","Octopus","Frog","Koala","Zebra","Giraffe","Kangaroo",
  ],
  "🔬 Science & Technology": [
    "Robot","Rocket","Gravity","Atom","Battery","Charger","WiFi","Bluetooth","Keyboard","Mouse",
    "Monitor","Laptop","Mobile","Headphones","Camera","Drone","AI","Internet","Satellite","Solar Panel",
    "Magnet","Electricity","Microscope","Telescope","Virus","DNA","Oxygen","Experiment","Formula","Computer",
    "Tablet","Smartwatch","Speaker","Pendrive","Printer","Scanner","Coding","Password","QR Code","YouTube",
    "Google","Calculator","Gaming Console","VR Headset","Touchscreen","Emoji","Notification","Search Engine",
    "Meme","Space Shuttle",
  ],
  "🌿 Nature": [
    "Rain","Rainbow","River","Mountain","Waterfall","Cloud","Thunder","Snow","Jungle","Desert",
    "Moon","Sunset","Sunrise","Ocean","Volcano","Tree","Flower","Leaf","Grass","Breeze",
    "Storm","Island","Beach","Cave","Forest","Earthquake","Sky","Star","Sun","Planet",
    "Lake","Pond","Fire","Wind","Ice","Mud","Stone","Sand","Coconut Tree","Bamboo",
    "Rose","Lotus","Mushroom","Campfire","Hiking","Tent","Picnic","Monsoon","Hurricane","Greenery",
  ],
};

export const ALL_GENRES = Object.keys(WORD_BANK);

export const GENRE_COLORS = {
  "🎬 Movies & TV Shows":   { from: "#3a1060", to: "#8030cc", accent: "rgba(180,80,255,.5)"  },
  "🏫 School & College":    { from: "#0d3060", to: "#1a70cc", accent: "rgba(60,140,255,.5)"  },
  "🍔 Food & Drink":        { from: "#602010", to: "#cc5010", accent: "rgba(255,130,50,.5)"  },
  "🐶 Animals & Birds":     { from: "#0d4020", to: "#1a9940", accent: "rgba(60,210,100,.5)"  },
  "🔬 Science & Technology": { from: "#103050", to: "#1060a0", accent: "rgba(60,180,255,.5)" },
  "🌿 Nature":              { from: "#0d3818", to: "#1a7030", accent: "rgba(60,200,100,.5)"  },
};

export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
