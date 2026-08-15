/* ============================================================
   Angkor Table — Menu Data
   Single source of truth for all food items on the site.
   ============================================================ */

const MENU_DATA = [
  {
    id: 1, name: "Fish Amok", category: "Traditional", price: 8.5,
    image: '<img src="https://th.bing.com/th/id/OIG4.hg4a_O164zE.bBnTtfx0?w=1248&h=832&qlt=70&p=0&r=0&o=4&pid=ImgGn" alt="Fish Amok" class="thumb-img">',
    rating: 4.9, popular: true, available: true, vegetarian: false, spicyLevel: 2,
    description: "Steamed coconut curry mousse with snakehead fish, kroeung paste and holy basil, served in a banana-leaf cup.",
    ingredients: ["Snakehead fish", "Coconut milk", "Kroeung paste", "Egg", "Holy basil", "Banana leaf"],
    sizes: { Small: 0, Medium: 2, Large: 4 }
  },
  {
    id: 2, name: "Beef Lok Lak", category: "Traditional", price: 9.0,
    image: '<img src="https://images.pexels.com/photos/4765772/pexels-photo-4765772.jpeg" alt="Beef Lok Lak" class="thumb-img">',
    rating: 4.8, popular: true, available: true, vegetarian: false, spicyLevel: 1,
    description: "Stir-fried marinated beef cubes over lettuce and tomato, with a tangy lime-pepper dipping sauce.",
    ingredients: ["Beef tenderloin", "Garlic", "Oyster sauce", "Lime", "Black pepper", "Onion"],
    sizes: { Small: 0, Medium: 2.5, Large: 5 }
  },
  {
    id: 3, name: "Khmer Red Curry", category: "Traditional", price: 8.0,
    image: "🍛", rating: 4.7, popular: false, available: true, vegetarian: false, spicyLevel: 2,
    description: "Slow-simmered chicken curry with kroeung, coconut milk, eggplant and potato.",
    ingredients: ["Chicken", "Kroeung paste", "Coconut milk", "Eggplant", "Potato", "Kaffir lime leaf"],
    sizes: { Small: 0, Medium: 2, Large: 4 }
  },
  {
    id: 4, name: "Nom Banh Chok", category: "Noodles", price: 6.5,
    image: '<img src="https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg" alt="Nom Banh Chok" class="thumb-img">',
    rating: 4.6, popular: true, available: true, vegetarian: true, spicyLevel: 1,
    description: "Fresh rice noodles topped with a herbal fish-free green curry gravy and garden vegetables.",
    ingredients: ["Rice noodles", "Green curry gravy", "Cucumber", "Bean sprouts", "Banana blossom", "Mint"],
    sizes: { Small: 0, Medium: 1.5, Large: 3 }
  },
  {
    id: 5, name: "Kuy Teav Phnom Penh", category: "Noodles", price: 6.0,
    image: "🍲", rating: 4.5, popular: false, available: true, vegetarian: false, spicyLevel: 0,
    description: "Clear pork-bone broth noodle soup with minced pork, prawns and crispy garlic oil.",
    ingredients: ["Rice noodles", "Pork bone broth", "Minced pork", "Prawns", "Garlic oil", "Scallion"],
    sizes: { Small: 0, Medium: 1.5, Large: 3 }
  },
  {
    id: 6, name: "Lort Cha", category: "Noodles", price: 6.5,
    image: "🥡", rating: 4.4, popular: false, available: true, vegetarian: false, spicyLevel: 1,
    description: "Stir-fried short rice noodles with egg, bean sprouts, chives and dark soy.",
    ingredients: ["Short rice noodles", "Egg", "Bean sprouts", "Chives", "Dark soy sauce"],
    sizes: { Small: 0, Medium: 1.5, Large: 3 }
  },
  {
    id: 7, name: "Samlor Kor Ko", category: "Soup", price: 7.0,
    image: "🥣", rating: 4.6, popular: false, available: true, vegetarian: false, spicyLevel: 0,
    description: "Traditional vegetable and pork soup thickened with roasted rice, a Khmer New Year staple.",
    ingredients: ["Pork", "Pumpkin", "Green papaya", "Roasted rice powder", "Kroeung paste"],
    sizes: { Small: 0, Medium: 2, Large: 4 }
  },
  {
    id: 8, name: "Samlor Machu Trey", category: "Soup", price: 7.5,
    image: "🐠", rating: 4.5, popular: false, available: true, vegetarian: false, spicyLevel: 1,
    description: "Sweet-and-sour tamarind fish soup with pineapple, tomato and rice paddy herb.",
    ingredients: ["Freshwater fish", "Tamarind", "Pineapple", "Tomato", "Rice paddy herb"],
    sizes: { Small: 0, Medium: 2, Large: 4 }
  },
  {
    id: 9, name: "Grilled Pork Skewers", category: "Grilled", price: 7.0,
    image: '<img src="https://images.pexels.com/photos/37080267/pexels-photo-37080267.jpeg" alt="Grilled Pork Skewers" class="thumb-img">',
    rating: 4.7, popular: true, available: true, vegetarian: false, spicyLevel: 1,
    description: "Charcoal-grilled marinated pork skewers served with broken rice and pickles.",
    ingredients: ["Pork shoulder", "Lemongrass", "Garlic", "Palm sugar", "Fish sauce"],
    sizes: { Small: 0, Medium: 2, Large: 4 }
  },
  {
    id: 10, name: "Grilled Chicken Feet", category: "Grilled", price: 5.5,
    image: "🍗", rating: 4.2, popular: false, available: true, vegetarian: false, spicyLevel: 1,
    description: "Marinated grilled chicken with a smoky char, served with a chili-lime dip.",
    ingredients: ["Chicken", "Chili", "Lime", "Garlic", "Palm sugar"],
    sizes: { Small: 0, Medium: 2, Large: 4 }
  },
  {
    id: 11, name: "Grilled River Prawns", category: "Grilled", price: 12.0,
    image: "🦐", rating: 4.8, popular: true, available: true, vegetarian: false, spicyLevel: 1,
    description: "Butterflied river prawns grilled over charcoal with garlic-butter kroeung glaze.",
    ingredients: ["River prawns", "Garlic", "Butter", "Kroeung paste", "Lime"],
    sizes: { Small: 0, Medium: 3, Large: 6 }
  },
  {
    id: 12, name: "Jasmine Rice", category: "Rice", price: 1.5,
    image: "🍚", rating: 4.5, popular: false, available: true, vegetarian: true, spicyLevel: 0,
    description: "Steamed fragrant jasmine rice, the everyday companion to any Khmer dish.",
    ingredients: ["Jasmine rice"],
    sizes: { Small: 0, Medium: 0.75, Large: 1.5 }
  },
  {
    id: 13, name: "Bai Sach Chrouk", category: "Rice", price: 5.0,
    image: "🍳", rating: 4.6, popular: true, available: true, vegetarian: false, spicyLevel: 0,
    description: "Grilled pork over broken rice with pickled vegetables and a fried egg, a Phnom Penh breakfast classic.",
    ingredients: ["Pork", "Broken rice", "Pickled carrot", "Pickled cucumber", "Egg"],
    sizes: { Small: 0, Medium: 1.5, Large: 3 }
  },
  {
    id: 14, name: "Vegetable Fried Rice", category: "Rice", price: 4.5,
    image: "🍙", rating: 4.3, popular: false, available: true, vegetarian: true, spicyLevel: 0,
    description: "Wok-fried jasmine rice with seasonal vegetables, egg and light soy.",
    ingredients: ["Jasmine rice", "Egg", "Carrot", "Green bean", "Soy sauce"],
    sizes: { Small: 0, Medium: 1.5, Large: 3 }
  },
  {
    id: 15, name: "Mango Sticky Rice", category: "Dessert", price: 4.0,
    image: "🥭", rating: 4.9, popular: true, available: true, vegetarian: true, spicyLevel: 0,
    description: "Sweet coconut sticky rice with ripe mango slices and toasted sesame.",
    ingredients: ["Sticky rice", "Coconut milk", "Mango", "Sesame seed"],
    sizes: { Small: 0, Medium: 1, Large: 2 }
  },
  {
    id: 16, name: "Cambodian Custard (Sankhya)", category: "Dessert", price: 3.5,
    image: "🍮", rating: 4.4, popular: false, available: true, vegetarian: true, spicyLevel: 0,
    description: "Steamed pumpkin coconut custard, lightly sweetened and served warm.",
    ingredients: ["Pumpkin", "Coconut milk", "Egg", "Palm sugar"],
    sizes: { Small: 0, Medium: 1, Large: 2 }
  },
  {
    id: 17, name: "Iced Palm Sugar Coffee", category: "Drinks", price: 2.5,
    image: "☕", rating: 4.7, popular: true, available: true, vegetarian: true, spicyLevel: 0,
    description: "Robust Cambodian coffee over ice, sweetened with palm sugar and condensed milk.",
    ingredients: ["Coffee", "Palm sugar", "Condensed milk", "Ice"],
    sizes: { Small: 0, Medium: 0.5, Large: 1 }
  },
  {
    id: 18, name: "Fresh Sugarcane Juice", category: "Drinks", price: 2.0,
    image: "🥤", rating: 4.3, popular: false, available: true, vegetarian: true, spicyLevel: 0,
    description: "Cold-pressed sugarcane juice with a splash of kaffir lime.",
    ingredients: ["Sugarcane", "Kaffir lime"],
    sizes: { Small: 0, Medium: 0.5, Large: 1 }
  },
  {
    id: 19, name: "Angkor Beer (Draft)", category: "Drinks", price: 2.0,
    image: "🍺", rating: 4.5, popular: false, available: false, vegetarian: true, spicyLevel: 0,
    description: "Cold local draft beer, the classic pairing for grilled skewers.",
    ingredients: ["Draft beer"],
    sizes: { Small: 0, Medium: 0, Large: 0 }
  },
  {
    id: 20, name: "Tofu & Vegetable Curry", category: "Traditional", price: 6.5,
    image: "🍆", rating: 4.4, popular: false, available: true, vegetarian: true, spicyLevel: 1,
    description: "Kroeung-spiced coconut curry with fried tofu, eggplant and long beans.",
    ingredients: ["Tofu", "Eggplant", "Long bean", "Coconut milk", "Kroeung paste"],
    sizes: { Small: 0, Medium: 2, Large: 4 }
  }
];

const TOPPINGS_DATA = [
  { name: "Extra Kroeung Paste", price: 0.5 },
  { name: "Fried Egg", price: 0.75 },
  { name: "Extra Herbs", price: 0.3 },
  { name: "Crispy Garlic", price: 0.4 },
  { name: "Extra Chili", price: 0.25 }
];

const CATEGORIES = ["Traditional", "Noodles", "Soup", "Grilled", "Rice", "Dessert", "Drinks"];

const DELIVERY_FEE = 2.5;