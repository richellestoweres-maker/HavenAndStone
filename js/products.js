// Elmpointe catalog. Edit this file to add, remove or reprice products.
// category: furniture | decor | lighting | textiles
// rooms (collections): living = Hudson | bedroom = Saylor | office = Johnnie | dining = Jane. List the main one first.
// sample: true shows the "Sample" label. When a real supplier piece replaces it, use the supplier's photo and set sample: false.

// Free stock photos from Unsplash (unsplash.com/license)
function STOCK(id) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=1000&h=1000&q=75"; }

window.HS_PRODUCTS = [
  {
    id: "hudson-accent-chair",
    name: "Hudson Accent Chair",
    price: 895,
    category: "furniture",
    rooms: ["living", "bedroom"],
    img: STOCK("1684165610413-2401399e0e59"),
    isNew: true,
    sample: true,
    swatches: [["Ivory", "#e6ddd0"]],
    short: "Ivory bouclé",
    desc: "Soft, rounded lines and a generous curved back. An easy, inviting seat for a living room, reading nook or bedroom.",
    details: ["Bouclé style upholstery", "Curved back"]
  },
  {
    id: "walnut-coffee-table",
    name: "Hudson Coffee Table",
    price: 1298,
    category: "furniture",
    rooms: ["living"],
    img: STOCK("1777513538143-8525eb3943f6"),
    isNew: true,
    sample: true,
    swatches: [["Warm Wood", "#8a5f3d"]],
    short: "Warm wood",
    desc: "Softly rounded corners, a low profile and a shelf underneath for books and baskets. Made to gather around.",
    details: ["Wood finish", "Lower shelf"]
  },
  {
    id: "johnnie-leather-chair",
    name: "Johnnie Leather Chair",
    price: 1450,
    category: "furniture",
    rooms: ["office", "living"],
    img: STOCK("1605797063353-4cbcb6027f2c"),
    isNew: true,
    sample: true,
    swatches: [["Cognac", "#a8642f"]],
    short: "Cognac leather",
    desc: "A classic club chair in rich cognac. The kind that looks better every year.",
    details: ["Leather upholstery", "Turned front legs"]
  },
  {
    id: "saylor-linen-bedding",
    name: "Saylor Linen Bedding",
    price: 289,
    category: "textiles",
    rooms: ["bedroom"],
    img: STOCK("1780672823770-dc40e2181cdf"),
    isNew: true,
    sample: true,
    swatches: [["Natural", "#ece4d8"]],
    short: "Natural linen",
    desc: "Relaxed, breathable layers in soft natural tones for a bed you will not want to leave.",
    details: ["Linen look bedding", "Duvet cover and shams"]
  },
  {
    id: "jane-dining-table",
    name: "Jane Dining Table",
    price: 1895,
    category: "furniture",
    rooms: ["dining"],
    img: STOCK("1761658652336-95d31ce1d806"),
    isNew: false,
    sample: true,
    swatches: [["Light Wood", "#c4a27c"]],
    short: "Light wood",
    desc: "A long, simple table with room for everyone. Sunday dinner, homework and everything in between.",
    details: ["Wood finish", "Seats eight"]
  },
  {
    id: "johnnie-writing-desk",
    name: "Johnnie Writing Desk",
    price: 1195,
    category: "furniture",
    rooms: ["office"],
    img: STOCK("1697809462690-57bc1601f665"),
    isNew: false,
    sample: true,
    swatches: [["Walnut", "#8c5a33"]],
    short: "Walnut finish",
    desc: "A clean lined desk with drawers to one side, warm enough for a den and practical enough for every day.",
    details: ["Walnut finish", "Side drawers"]
  },
  {
    id: "jane-pendant",
    name: "Jane Pendant",
    price: 389,
    category: "lighting",
    rooms: ["dining", "living"],
    img: STOCK("1540932239986-30128078f3c5"),
    isNew: false,
    sample: true,
    swatches: [["Copper", "#b0713f"]],
    short: "Warm copper",
    desc: "Rounded metal shades with a soft glow. Hang one alone or a few together over the table.",
    details: ["Metal shade", "Hardwired"]
  },
  {
    id: "rhea-table-lamp",
    name: "Rhea Table Lamp",
    price: 268,
    category: "lighting",
    rooms: ["living", "bedroom", "office"],
    img: "img/p-rhea-lamp.jpg",
    isNew: false,
    sample: true,
    swatches: [["Stone", "#a69887"]],
    short: "Ceramic and linen",
    desc: "A textured ceramic base with a softly tapered shade for warm, relaxed light.",
    details: ["Ceramic base", "Linen shade"]
  },
  {
    id: "terrain-vessel",
    name: "Terrain Vessel",
    price: 78,
    category: "decor",
    rooms: ["living", "dining"],
    img: "img/p-terrain-vessel.jpg",
    isNew: false,
    sample: true,
    swatches: [["Earth", "#8f8273"]],
    short: "Weathered stoneware",
    desc: "A matte, speckled finish that reads like weathered stone. Beautiful on its own or filled with branches.",
    details: ["Stoneware", "Matte finish"]
  },
  {
    id: "travertine-pedestal-bowl",
    name: "Pedestal Bowl",
    price: 128,
    category: "decor",
    rooms: ["dining", "living"],
    img: "img/p-pedestal-bowl.jpg",
    isNew: false,
    sample: true,
    swatches: [["Natural", "#c8b59c"]],
    short: "Natural stone look",
    desc: "A footed bowl for the middle of the table, the entry or the coffee table.",
    details: ["Stone look", "Footed base"]
  },
  {
    id: "arched-mirror",
    name: "Arched Mirror",
    price: 448,
    category: "decor",
    rooms: ["living", "bedroom"],
    img: "img/p-arched-mirror.jpg",
    isNew: false,
    sample: true,
    swatches: [["Warm Wood", "#8c6a4f"]],
    short: "Warm wood frame",
    desc: "A slim frame traces a classic arch and brings light to any wall. Lean it or hang it.",
    details: ["Wood frame", "Floor or wall"]
  },
  {
    id: "walnut-serving-board",
    name: "Serving Board",
    price: 96,
    category: "decor",
    rooms: ["dining"],
    img: "img/p-walnut-board.jpg",
    isNew: false,
    sample: true,
    swatches: [["Walnut", "#7a5c43"]],
    short: "Walnut finish",
    desc: "Moves from the kitchen counter to the table with softened edges and rich grain.",
    details: ["Wood", "Hand wash"]
  },
  {
    id: "linen-pillow",
    name: "Hudson Pillow",
    price: 78,
    category: "textiles",
    rooms: ["living", "bedroom"],
    img: STOCK("1618941026766-87a1bd06ef26"),
    isNew: false,
    sample: true,
    swatches: [["Oatmeal", "#bfae98"]],
    short: "Woven, with tassels",
    desc: "A textured woven cover with tasseled corners. Mix it with solids for a sofa that looks collected over time.",
    details: ["Woven cover", "Tasseled corners"]
  },
  {
    id: "linen-throw",
    name: "Saylor Throw",
    price: 98,
    category: "textiles",
    rooms: ["bedroom", "living"],
    img: "img/p-linen-throw.jpg",
    isNew: false,
    sample: true,
    swatches: [["Oatmeal", "#bfae98"]],
    short: "Oatmeal, with fringe",
    desc: "Layer it at the foot of the bed or over the arm of a sofa.",
    details: ["Woven throw", "Fringed edge"]
  }
];

window.HS_CATEGORIES = [
  ["all", "Shop all"],
  ["furniture", "Furniture"],
  ["decor", "Décor"],
  ["lighting", "Lighting"],
  ["textiles", "Textiles"]
];

window.HS_ROOMS = {
  living: ["Hudson", "Living Room", "Deep seating, warm wood and layers that invite you to stay."],
  bedroom: ["Saylor", "Bedroom", "Soft linens and quiet tones for the end of the day."],
  office: ["Johnnie", "Office & Den", "Rich wood, leather and character for the room where you think."],
  dining: ["Jane", "Dining Room", "Gathering tables and candlelight for the people you love."]
};
