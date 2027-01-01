import type { Category, Main } from '../src/data/types.ts'

export interface ImportEntry {
  slug: string
  name: string
  otherNames?: string[]
  category: Category
  main: Main
  /** Page title in the Wikibooks Cookbook, without "Cookbook:". */
  wikibooks?: string
  /** Recipe id on TheMealDB. Only its ingredients are imported; see import-recipes.ts. */
  mealdb?: string
  /** Wikipedia article for the background text. Checked by hand because names differ. */
  wikipedia?: string
  /** File on Wikimedia Commons. Leave out to show a plain plate. */
  photo?: string
  alt?: string
}

// To add another cuisine, add entries here and set CUISINE in import-recipes.ts.
export const RECIPES: ImportEntry[] = [
  { slug: 'chicken-adobo', name: 'Chicken Adobo', otherNames: ['Adobong manok'], category: 'Ulam', main: 'Chicken', wikibooks: 'Adobo Chicken (Philippine)', wikipedia: 'Adobo (Filipino dish)', photo: 'Chicken Adobo.jpg', alt: 'Glazed chicken adobo in its sauce' },
  { slug: 'sinigang', name: 'Sinigang', otherNames: ['Sinigang na baboy', 'Sour soup'], category: 'Soup', main: 'Pork', wikibooks: 'Sinigang (Philippine Sour Soup)', wikipedia: 'Sinigang', photo: 'Sinigang na Baboy DSCF4234.jpg', alt: 'Pork sinigang with vegetables in a glass bowl' },
  { slug: 'kare-kare', name: 'Kare-Kare', otherNames: ['Oxtail peanut stew'], category: 'Ulam', main: 'Beef', wikibooks: 'Kare-Kare (Oxtail and Vegetables in Peanut Sauce)', wikipedia: 'Kare-kare', photo: 'Mac MG 5939.jpg', alt: 'Kare-kare with eggplant and string beans, shrimp paste on the side' },
  { slug: 'sisig', name: 'Sizzling Sisig', otherNames: ['Sisig'], category: 'Ulam', main: 'Pork', wikibooks: 'Sizzling Sisig (Filipino Pork Sauté)', wikipedia: 'Sisig', photo: 'Authentic Kapampangan Sisig.jpg', alt: 'Kapampangan sisig with calamansi and chili on a hot plate' },
  { slug: 'dinuguan', name: 'Dinuguan', otherNames: ['Dinardaraan', 'Pork blood stew'], category: 'Ulam', main: 'Pork', wikibooks: 'Dinuguan (Pork Blood Stew)', wikipedia: 'Dinuguan', photo: 'Dinuguan and Puto.jpg', alt: 'A bowl of dark dinuguan stew' },
  { slug: 'binagoongan', name: 'Binagoongan', otherNames: ['Binagoongang baboy'], category: 'Ulam', main: 'Pork', wikibooks: 'Binagoongan (Sautéed Pork with Shrimp Paste)', wikipedia: 'Binagoongan', photo: '4336Cuisine and foods of Baliuag, Bulacan 08.jpg', alt: 'Pork binagoongan with eggplant and green chili' },
  { slug: 'bicol-express', name: 'Bicol Express', otherNames: ['Sinilihan'], category: 'Ulam', main: 'Pork', wikibooks: 'Bicol Express', wikipedia: 'Bicol express', photo: 'Bicol Express.jpg', alt: 'Bicol Express with pork and green chilies in coconut milk' },
  { slug: 'lechon-paksiw', name: 'Lechon Paksiw', otherNames: ['Paksiw na lechon'], category: 'Ulam', main: 'Pork', wikibooks: 'Lechon Paksiw (Pork Roast Leftovers in Sweet and Sour Sauce)', wikipedia: 'Paksiw', photo: 'Visayan Lechon Paksiw (Northern Mindanao) 01.jpg', alt: 'Visayan lechon paksiw in a glass dish' },
  { slug: 'nilagang-baka', name: 'Nilagang Baka', otherNames: ['Nilaga', 'Boiled beef soup'], category: 'Soup', main: 'Beef', wikibooks: 'Nilagang Baka (Boiled Beef and Vegetables in Broth)', wikipedia: 'Nilaga', photo: 'Bulacan,Batangasjf8355 22.JPG', alt: 'Nilagang baka with cabbage, beans and potato' },
  { slug: 'chicken-sopas', name: 'Chicken Sopas', otherNames: ['Sopas', 'Macaroni soup'], category: 'Soup', main: 'Chicken', wikibooks: 'Chicken Sopas', wikipedia: 'Sopas', photo: '8475Photos taken 2020 coronavirus pandemic Baliuag, Bulacan 17.jpg', alt: 'Creamy macaroni sopas with carrot and cabbage' },
  { slug: 'paksiw-na-bangus', name: 'Paksiw na Bangus', otherNames: ['Milkfish stewed in vinegar'], category: 'Ulam', main: 'Seafood', wikibooks: 'Paksiw na Bangus (Milkfish Stewed in Vinegar)', wikipedia: 'Paksiw', photo: 'JfMalhacan9018MeycauayanCityfvf 06.JPG', alt: 'A slice of milkfish in clear vinegar broth' },
  { slug: 'pinakbet', name: 'Pinakbet', otherNames: ['Pakbet'], category: 'Ulam', main: 'Vegetables', wikibooks: 'Pinakbet', wikipedia: 'Pinakbet', photo: 'Pakbetjf9853.JPG', alt: 'Pinakbet with squash, string beans and okra' },
  { slug: 'lumpia', name: 'Lumpia', otherNames: ['Fried spring rolls'], category: 'Merienda', main: 'Pork', wikibooks: 'Lumpia (Fried Filipino Spring Rolls)', wikipedia: 'Lumpia', photo: 'Traditional Filipino lumpia.jpg', alt: 'A strainer full of fried lumpia' },
  { slug: 'lumpiang-shanghai', name: 'Lumpiang Shanghai', otherNames: ['Shanghai rolls'], category: 'Merienda', main: 'Pork', wikibooks: 'Lumpiang Shanghai (Filipino Pork Spring Rolls)', wikipedia: 'Lumpiang Shanghai', photo: '100Cuisine of Bulacan 06.jpg', alt: 'Golden lumpiang Shanghai on a white plate' },
  { slug: 'kwek-kwek', name: 'Kwek-Kwek', otherNames: ['Tokneneng'], category: 'Merienda', main: 'Other', wikibooks: 'Kwek-Kwek (Deep-Fried Quail Eggs)', wikipedia: 'Tokneneng', photo: '05223jfPhilippine cuisine dishes Bulacafvf 10.jpg', alt: 'Orange battered eggs at a street food stall' },
  { slug: 'turon', name: 'Turon', otherNames: ['Banana rolls'], category: 'Merienda', main: 'Sweet', wikibooks: 'Turon (Filipino Plantain Spring Rolls)', wikipedia: 'Turon (food)', photo: 'Turon na Saging.jpg', alt: 'Caramel-coated turon on a white plate' },
  { slug: 'filipino-spaghetti', name: 'Filipino Spaghetti', otherNames: ['Sweet-style spaghetti'], category: 'Noodles', main: 'Pork', wikibooks: 'Filipino-style Spaghetti', wikipedia: 'Filipino spaghetti', photo: 'Spaghetti Filipino Recipe.jpg', alt: 'Filipino spaghetti with meat sauce and grated cheese' },
  { slug: 'silog', name: 'Silog', otherNames: ['Sinangag at itlog', 'Tapsilog'], category: 'Breakfast', main: 'Other', wikibooks: 'Silog', wikipedia: 'Silog', photo: 'Tapsilog in saudi arabia.jpg', alt: 'Tapsilog: beef tapa, garlic rice and a fried egg' },
  { slug: 'champorado', name: 'Champorado', otherNames: ['Tsampurado', 'Chocolate rice porridge'], category: 'Breakfast', main: 'Sweet', wikibooks: 'Champorado (Chocolate Rice Porridge)', wikipedia: 'Champorado', photo: 'Champorado.jpg', alt: 'Champorado with a swirl of milk in a patterned bowl' },
  { slug: 'halo-halo', name: 'Halo-Halo', otherNames: ['Haluhalo'], category: 'Dessert', main: 'Sweet', wikibooks: 'Halo-Halo (Filipino Layered Dessert)', wikipedia: 'Halo-halo', photo: 'Halo-Halo.jpg', alt: 'Halo-halo topped with ube ice cream' },
  { slug: 'maja-blanca', name: 'Maja Blanca', otherNames: ['Coconut pudding'], category: 'Dessert', main: 'Sweet', wikibooks: 'Maja Blanca (Coconut Milk Pudding)', wikipedia: 'Maja blanca', photo: 'Majablanca.jpg', alt: 'A slice of maja blanca with toasted coconut' },
  { slug: 'calamansi-juice', name: 'Calamansi Juice', otherNames: ['Filipino lemonade'], category: 'Drink', main: 'Sweet', wikibooks: 'Calamansi Juice Drink', wikipedia: 'Calamansi', photo: 'Calamansi juice (Filipino lemonade).jpg', alt: 'A glass cup of calamansi juice' },
  { slug: 'beef-caldereta', name: 'Beef Caldereta', otherNames: ['Kalderetang baka', 'Kaldereta'], category: 'Ulam', main: 'Beef', mealdb: '53070', wikipedia: 'Kaldereta', photo: 'Home cooked Kaldereta.jpg', alt: 'Kaldereta in a glass serving bowl' },
  { slug: 'beef-mechado', name: 'Beef Mechado', otherNames: ['Mechado'], category: 'Ulam', main: 'Beef', mealdb: '53068', wikipedia: 'Mechado', photo: 'Cooked mechado.JPG', alt: 'Beef mechado with potato and carrot' },
  { slug: 'bistek', name: 'Bistek', otherNames: ['Bistek Tagalog', 'Karne frita'], category: 'Ulam', main: 'Beef', mealdb: '53069', wikipedia: 'Bistek', photo: 'Bistek Tagalog DSCF3899.jpg', alt: 'Bistek Tagalog topped with onion rings' },
  { slug: 'beef-asado', name: 'Beef Asado', otherNames: ['Asadong baka'], category: 'Ulam', main: 'Beef', mealdb: '53071', wikipedia: 'Philippine asado', photo: '7520Santa Rita Pampanga Duman Festival 31.jpg', alt: 'A pot of Philippine asado in tomato sauce' },
  { slug: 'tortang-talong', name: 'Tortang Talong', otherNames: ['Eggplant omelette'], category: 'Ulam', main: 'Vegetables', mealdb: '53075', wikipedia: 'Tortang talong', photo: 'EGGPLANT TORTA.jpg', alt: 'Tortang talong garnished with calamansi' },
  { slug: 'eggplant-adobo', name: 'Eggplant Adobo', otherNames: ['Adobong talong'], category: 'Ulam', main: 'Vegetables', mealdb: '53073', photo: 'Adobong talong or Eggplant adobo (Philippines).jpg', alt: 'Adobong talong on a white plate' },
  { slug: 'crispy-eggplant', name: 'Crispy Eggplant', otherNames: ['Pritong talong'], category: 'Ulam', main: 'Vegetables', mealdb: '53072' },
  { slug: 'grilled-eggplant-coconut-milk', name: 'Grilled Eggplant with Coconut Milk', category: 'Ulam', main: 'Vegetables', mealdb: '53074' },
]
