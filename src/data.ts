import { MenuItem, CustomIngredient, TimelineEvent, LocationItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'The Classic Burger',
    price: 12.99,
    description: 'Premium grass-fed beef patty with crisp lettuce, vine-ripened tomatoes, red onion, house-made pickles, and burger sauce on a toasted brioche bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewCount: 247,
    calories: 850,
    prepTime: 12,
    category: 'burgers',
    bannerText: 'SAVE 19%',
    badge: 'SIGNATURE',
    nutrition: {
      protein: '45g',
      carbs: '65g',
      fat: '28g'
    }
  },
  {
    id: '2',
    name: 'BBQ Bacon Stack',
    price: 15.99,
    description: 'Two Angus beef patties with smoky sweet BBQ sauce, applewood bacon, crispy golden onion rings, double cheddar cheese, and signature dill pickles.',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewCount: 489,
    calories: 1050,
    prepTime: 16,
    category: 'burgers',
    bannerText: 'SAVE 10%',
    badge: 'HOT',
    nutrition: {
      protein: '52g',
      carbs: '72g',
      fat: '38g'
    }
  },
  {
    id: '3',
    name: 'Mushroom Swiss Melt',
    price: 13.99,
    description: 'Juicy steakhouse blend beef patty topped with dynamic sautéed wild mushrooms, rich caramelized onions, melted Swiss cheese, and truffle garlic aioli.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewCount: 152,
    calories: 890,
    prepTime: 14,
    category: 'burgers',
    bannerText: 'SAVE 18%',
    badge: 'POPULAR',
    nutrition: {
      protein: '48g',
      carbs: '58g',
      fat: '31g'
    }
  },
  {
    id: '4',
    name: 'Crispy Chicken Deluxe',
    price: 11.99,
    description: 'Hand-breaded buttermilk chicken breast, leaf lettuce, vine-ripened tomatoes, crunchy pickles, and custom spicy chipotle mayo on a soft artisan sweet bun.',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviewCount: 138,
    calories: 720,
    prepTime: 15,
    category: 'burgers',
    bannerText: 'SAVE 14%',
    badge: 'SPICY',
    nutrition: {
      protein: '38g',
      carbs: '58g',
      fat: '17g'
    }
  },
  {
    id: '5',
    name: 'Truffle Parmesan Fries',
    price: 9.99,
    description: 'Double fried golden crispy potatoes tossed in white truffle oil, grated imported Parmesan cheese, and fresh flat-leaf parsley. Served with garlic dipper sauce.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewCount: 342,
    calories: 590,
    prepTime: 9,
    category: 'sides',
    bannerText: 'SAVE 17%',
    badge: 'BESTSELLER',
    nutrition: {
      protein: '14g',
      carbs: '78g',
      fat: '32g'
    }
  },
  {
    id: '6',
    name: 'Chocolate Dream Shake',
    price: 5.99,
    description: 'Belgian dark chocolate rich ice cream milk shake blended with chocolate cake bits, topped with heavy whipped cream, cherry, and dark chocolate shaving flakes.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewCount: 176,
    calories: 620,
    prepTime: 5,
    category: 'desserts',
    bannerText: 'SAVE 25%',
    badge: 'NEW',
    nutrition: {
      protein: '8g',
      carbs: '53g',
      fat: '22g'
    }
  },
  {
    id: '7',
    name: 'Triple Threat Burger',
    price: 18.99,
    description: 'Three stacked flame-grilled patties, melted aged cheddar layers, applewood bacon slices, caramelized onions, and our premium house bourbon sauce glaze.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewCount: 95,
    calories: 1250,
    prepTime: 18,
    category: 'burgers',
    badge: 'EXCLUSIVE',
    nutrition: {
      protein: '72g',
      carbs: '80g',
      fat: '54g'
    }
  },
  {
    id: '8',
    name: 'Loaded Animal Fries',
    price: 9.99,
    description: 'Hand-cut sea salt fries layered with hot cheddar cheese sauce, grilled burger crust bits, sweet grilled onions, and a splash of our top-secret spread.',
    image: 'https://images.unsplash.com/photo-1585109639-366815a0d713?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviewCount: 215,
    calories: 680,
    prepTime: 10,
    category: 'sides',
    bannerText: 'SAVE 15%',
    badge: 'BESTSELLER',
    nutrition: {
      protein: '18g',
      carbs: '64g',
      fat: '29g'
    }
  },
  {
    id: '9',
    name: 'Golden Onion Rings',
    price: 6.99,
    description: 'Thick-cut sweet white onions beer-battered and double crusted in crispy panko crumbs. Served with a pot of zesty house-made horseradish dip.',
    image: 'https://images.unsplash.com/photo-1639024471283-2bc7b3c6a267?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    reviewCount: 104,
    calories: 430,
    prepTime: 8,
    category: 'sides',
    badge: 'NEW',
    nutrition: {
      protein: '6g',
      carbs: '49g',
      fat: '16g'
    }
  },
  {
    id: '10',
    name: 'Artisanal Berry Lemonade',
    price: 4.50,
    description: 'Fresh-squeezed organic lemons balanced with pure cane sugar syrup and infused with real crushed forest blackberries and a slice of key lime.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewCount: 189,
    calories: 180,
    prepTime: 3,
    category: 'drinks',
    badge: 'EXCLUSIVE',
    nutrition: {
      protein: '0g',
      carbs: '42g',
      fat: '0g'
    }
  },
  {
    id: '11',
    name: 'Madagascan Vanilla Bean Shake',
    price: 5.99,
    description: 'Chilled cream shake spun with double real vanilla bean paste, fluffy whipped cream, white chocolate drizzle, and a crumbly buttery shortbread cookie crust.',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviewCount: 88,
    calories: 590,
    prepTime: 5,
    category: 'desserts',
    badge: 'NEW',
    nutrition: {
      protein: '7g',
      carbs: '58g',
      fat: '19g'
    }
  },
  {
    id: '12',
    name: 'Craft IP Burger Companion',
    price: 5.50,
    description: 'Local custom craft pale ale brewed specially to compliment the heavy marbling of a prime aged beef patty. Notes of subtle grapefruit & pine.',
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewCount: 142,
    calories: 220,
    prepTime: 2,
    category: 'drinks',
    badge: 'POPULAR',
    nutrition: {
      protein: '1g',
      carbs: '15g',
      fat: '0g'
    }
  }
];

export const CUSTOM_INGREDIENTS: CustomIngredient[] = [
  { id: 'beef', name: 'Premium Beef Patty', category: 'patty', price: 3.00, calories: 240, color: '#4a2511', height: 'h-8 md:h-9', zIndex: 10 },
  { id: 'bacon', name: 'Applewood Smokey Bacon', category: 'patty', price: 1.50, calories: 80, color: '#800c0c', height: 'h-4', zIndex: 11 },
  { id: 'cheddar', name: 'Aged Cheddar Cheese', category: 'cheese', price: 0.75, calories: 110, color: '#f59e0b', height: 'h-2 w-11/12 mx-auto rounded-sm shadow-inner', zIndex: 8 },
  { id: 'swiss', name: 'Melted Swiss Cheese', category: 'cheese', price: 0.75, calories: 100, color: '#fef08a', height: 'h-2 w-11/12 mx-auto rounded-sm shadow-inner', zIndex: 9 },
  { id: 'lettuce', name: 'Crisp Romaine Lettuce', category: 'veggie', price: 0.50, calories: 5, color: '#22c55e', height: 'h-5 w-11/12 mx-auto rounded-md border-b-2 border-green-600', zIndex: 6 },
  { id: 'tomato', name: 'Vine-Ripened Tomato', category: 'veggie', price: 0.50, calories: 10, color: '#ef4444', height: 'h-5 w-5/6 mx-auto rounded-lg', zIndex: 7 },
  { id: 'onion', name: 'Caramelized Sweet Onion', category: 'veggie', price: 0.50, calories: 30, color: '#b45309', height: 'h-3 w-5/6 mx-auto rounded-md', zIndex: 5 },
  { id: 'sauce', name: 'Signature Burger Sauce', category: 'sauce', price: 0.25, calories: 50, color: '#f97316', height: 'h-2 w-4/5 mx-auto rounded', zIndex: 3 }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '2015',
    title: 'First BurgerHub Opens',
    description: 'We started as a single humble retro-fitted food truck on the corner of 4th Street, serving local midnight cravers fresh hand-pressed patties.'
  },
  {
    year: '2017',
    title: 'Expanded to 3 Locations',
    description: 'With lineups extending blocks away, we established our flagship brick-and-mortar storefronts in downtown, northside, and east districts.'
  },
  {
    year: '2020',
    title: 'National Best Burger Award',
    description: 'Voted "Ultimate Cheat Meal" of the year by Foodies Weekly and introduced our signature double-fermented brioche bun recipe.'
  },
  {
    year: '2023',
    title: 'Launched Customizable Customizer',
    description: 'Inaugurated our interactive build-your-own food applet allowing diners to engineer, cost-track, and order bespoke food stacks.'
  },
  {
    year: '2026',
    title: '15+ Stores & Going Green',
    description: 'Committed to 100% grass-fed organic beef suppliers, fully bio-degradable custom containers, and clean hybrid dispatch delivery fleets.'
  }
];

export const LOCATIONS: LocationItem[] = [
  {
    name: 'Downtown Flagship',
    rating: 4.9,
    reviewCount: 1240,
    address: '125 Burger Street, Core Business District',
    phone: '(555) 123-4561',
    tags: ['DINE IN', 'TAKEOUT', 'BAR WE', 'WiFi']
  },
  {
    name: 'Northside District Store',
    rating: 4.8,
    reviewCount: 812,
    address: '456 Food Avenue, North District Hub',
    phone: '(555) 321-7892',
    tags: ['DINE IN', 'DRIVE THRU', 'TAKEOUT']
  },
  {
    name: 'Westgate Shopping Mall',
    rating: 4.7,
    reviewCount: 541,
    address: 'Westgate Mall Annex, Suite 109, Food Court',
    phone: '(555) 456-7890',
    tags: ['FOOD COURT', 'TAKEOUT', 'SEATING']
  }
];
