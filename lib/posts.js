export const SITE = { name: "KITCHEN-MATE", url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000", email: "hello@kitchen-mate.com" };

export const posts = [
  {
    slug: "jollof-rice", title: "Smoky Party Jollof Rice", category: "Meals", tribe: "Wolof", region: "Senegambia (Senegal & The Gambia)",
    time: "1 hr 15 min", serves: 6, date: "2026-11-20", tone: "green", icon: "pot", h: 300,
    excerpt: "The pot that started a friendly rivalry across West Africa, cooked low until the bottom just kisses the pan.",
    ingredients: ["3 cups long-grain parboiled rice", "6 fresh tomatoes", "3 red bell peppers (tatashe)", "2 scotch bonnets, to taste", "2 large onions", "1/3 cup vegetable oil", "3 tbsp tomato paste", "2 cups chicken or vegetable stock", "2 tsp curry powder, 1 tsp thyme", "2 bay leaves, salt to taste"],
    prep: ["Rinse the rice in warm water until it runs mostly clear, then drain well.", "Blend tomatoes, bell peppers, scotch bonnets and one onion until smooth.", "Boil the blended mix for 15 minutes to cook off the raw water and sourness.", "Slice the second onion thinly for frying."],
    steps: ["Heat oil in a heavy pot and fry sliced onion until golden.", "Add tomato paste and fry for 5 minutes, stirring so it does not catch.", "Pour in the boiled pepper mix, add curry, thyme, bay leaves and salt. Fry until the oil floats on top.", "Add stock, then the rice. Stir once so the rice is evenly coated.", "Cover tightly with foil under the lid. Cook on the lowest heat for 30 to 35 minutes.", "Stir gently, taste, and steam 10 more minutes if the grains are firm."],
    tribeStory: "Jollof traces back to the Wolof people of the Senegambia region, where a rice-and-tomato dish known as benachin (\"one pot\") is still cooked today. Traders and migrants carried it across West Africa, and each community, including the Yoruba, Igbo, Hausa, Akan and Mande, adapted it with its own peppers and spices. The Nigerian party version is prized for its smoky base.",
  },
  {
    slug: "egusi-soup", title: "Rich Egusi Soup", category: "Meals", tribe: "Yoruba & Igbo", region: "South-West and South-East Nigeria",
    time: "50 min", serves: 5, date: "2026-11-12", tone: "choc", icon: "ladle", h: 340,
    excerpt: "Ground melon seeds simmered into thick, nutty clumps with leaves, stockfish and palm oil.",
    ingredients: ["2 cups ground egusi (melon seeds)", "1/2 cup palm oil", "1 large onion", "3 tbsp ground crayfish", "4 pieces assorted meat and stockfish", "2 cups bitter leaf or spinach", "3 red bell peppers, 2 scotch bonnets", "2 stock cubes, salt", "1 tbsp locust beans (iru), optional", "2 cups meat stock"],
    prep: ["Boil the assorted meat and stockfish with onion and salt until tender. Keep the stock.", "Blend peppers and half the onion into a rough paste.", "Wash and squeeze bitter leaf to remove excess bitterness, or chop spinach.", "Mix egusi with a little water into a thick paste."],
    steps: ["Heat palm oil on medium heat for 2 minutes. Add the remaining chopped onion and iru.", "Add the pepper paste and fry for 10 minutes.", "Spoon in the egusi paste in small lumps. Do not stir for 5 minutes so it sets into curds.", "Add stock, crayfish, meat and stockfish. Cover and simmer for 15 minutes.", "Fold in the leaves, adjust salt and cook for 5 more minutes.", "Serve with pounded yam, eba or amala."],
    tribeStory: "Egusi soup is central to both Yoruba and Igbo kitchens. The Yoruba often fry the egusi into curds, as here, while many Igbo cooks boil the paste straight into the soup. Melon seeds have been farmed in West Africa for thousands of years, and the soup is served at weddings, naming ceremonies and funerals.",
  },
  {
    slug: "amala-and-ewedu", title: "Amala with Ewedu and Gbegiri", category: "Meals", tribe: "Yoruba", region: "South-West Nigeria",
    time: "1 hr", serves: 4, date: "2026-11-05", tone: "green", icon: "spoon", h: 260,
    excerpt: "Dark yam-flour swallow with silky jute leaf soup and a velvety bean sauce.",
    ingredients: ["2 cups yam flour (elubo)", "4 cups water", "2 cups fresh ewedu (jute leaves)", "1 tsp potash (kaun) or 1/4 tsp baking soda", "1 cup peeled beans (for gbegiri)", "1/4 cup palm oil", "2 tbsp ground crayfish", "Stew: tomatoes, peppers, onion, oil", "Salt and stock cubes"],
    prep: ["Strip ewedu leaves from the stems and wash them well.", "Boil beans until very soft, then blend until smooth.", "Prepare a basic tomato and pepper stew for serving."],
    steps: ["Boil ewedu with potash for 8 minutes, then mash or blend with a wooden whisk (omorogun) until silky. Season.", "Simmer the blended beans with palm oil, crayfish and salt for 15 minutes to make gbegiri.", "Bring 3 cups of water to a boil. Sprinkle in yam flour while stirring to avoid lumps.", "Lower the heat, cover for 3 minutes, then turn and stir firmly with a wooden spoon, adding water as needed.", "Mould into smooth balls, wrap in cling film to keep warm, and serve with ewedu, gbegiri and stew."],
    tribeStory: "Amala belongs to the Yoruba, especially the Oyo and Ibadan region, where dedicated amala spots have served it for generations. The trio of amala, ewedu and gbegiri, finished with stew and assorted meat, is often called \"abula\".",
  },
  {
    slug: "moin-moin", title: "Steamed Moin Moin", category: "Meals", tribe: "Yoruba", region: "South-West Nigeria",
    time: "1 hr 10 min", serves: 8, date: "2026-10-28", tone: "choc", icon: "pot", h: 280,
    excerpt: "A soft, savoury bean pudding steamed in leaves, with egg tucked in the middle.",
    ingredients: ["2 cups black-eyed beans", "2 red bell peppers, 1 scotch bonnet", "1 small onion", "1/2 cup vegetable oil", "2 boiled eggs, quartered", "2 tbsp ground crayfish", "1 cup warm stock", "2 stock cubes, salt", "Moi-moi leaves or small ramekins"],
    prep: ["Soak beans for 10 minutes, rub between your palms to remove skins, and rinse the skins away.", "Blend beans with peppers and onion into a smooth paste, using little water.", "Whisk in oil, stock, crayfish and seasoning until fluffy.", "Wash the leaves and fold them into cones, or oil the ramekins."],
    steps: ["Spoon batter into each leaf or ramekin, filling about three quarters.", "Add a piece of boiled egg to each.", "Arrange upright in a pot with an inch of boiling water, resting on a rack.", "Cover and steam for 45 to 50 minutes. Top up with hot water if it drops.", "Check with a skewer. It should come out clean. Rest 5 minutes before serving."],
    tribeStory: "Moin moin is a Yoruba staple, traditionally steamed in uma leaves and served at celebrations and alongside pap (ogi) at breakfast. Its name is said to come from the soft, smooth texture of the pudding.",
  },
  {
    slug: "puff-puff", title: "Golden Puff Puff", category: "Confectionery", tribe: "Yoruba & Igbo", region: "South-West and South-East Nigeria",
    time: "1 hr 30 min", serves: 20, date: "2026-10-18", tone: "green", icon: "whisk", h: 240,
    excerpt: "Pillowy deep-fried dough balls with a light crust and a hint of nutmeg.",
    ingredients: ["3 cups all-purpose flour", "1/2 cup sugar", "2 1/4 tsp instant yeast", "1/2 tsp salt", "1/2 tsp grated nutmeg", "1 1/2 cups warm water", "Vegetable oil for frying"],
    prep: ["Check the water is warm to the touch, not hot.", "Whisk flour, sugar, yeast, salt and nutmeg together in a large bowl."],
    steps: ["Add warm water gradually and whisk to a thick, stretchy batter.", "Cover and rest in a warm place for 1 hour until doubled with bubbles.", "Heat 3 inches of oil to medium heat. A drop of batter should rise slowly.", "Scoop with your hand or a spoon and drop in balls. Fry, turning, for 4 to 5 minutes until deep golden.", "Drain on paper towel. Serve warm, plain or rolled in sugar."],
    tribeStory: "Puff puff is a shared West African street snack. In Nigeria it is closely associated with the Yoruba and Igbo, who serve it at parties and markets. Similar fried doughs appear in Ghana, Cameroon and Sierra Leone under other names.",
  },
  {
    slug: "chin-chin", title: "Crunchy Chin Chin", category: "Confectionery", tribe: "Nigerian (widely Yoruba-popularised)", region: "Nigeria and wider West Africa",
    time: "1 hr", serves: 12, date: "2026-10-08", tone: "choc", icon: "pin", h: 320,
    excerpt: "Crisp, buttery fried dough bites scented with nutmeg, the snack jar essential.",
    ingredients: ["4 cups all-purpose flour", "1/2 cup sugar", "1/2 cup butter, cold and cubed", "1 large egg", "1/2 cup milk", "1 tsp baking powder", "1/2 tsp nutmeg, pinch of salt", "Vegetable oil for frying"],
    prep: ["Sift flour, baking powder, nutmeg and salt together.", "Rub in butter with your fingertips until the mix looks like breadcrumbs.", "Beat egg with milk and sugar until sugar dissolves."],
    steps: ["Pour the wet mix into the flour and knead into a firm, smooth dough. Rest 15 minutes.", "Roll out to about 1/4 inch thick.", "Cut into small squares or strips with a knife or pastry wheel.", "Fry in batches in medium-hot oil, stirring, until light golden, about 6 to 8 minutes.", "Drain, cool completely, and store airtight."],
    tribeStory: "Chin chin is a beloved Nigerian snack, commonly linked with Yoruba celebrations and festive seasons, though it is enjoyed by communities across the country and neighbouring countries. Its exact origin is debated, and it likely evolved from fried pastry traditions along trade routes.",
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug);
export const categories = ["All", ...new Set(posts.map((p) => p.category))];
