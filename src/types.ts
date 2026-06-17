export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  calories: number;
  prepTime: number; // minutes
  category: 'burgers' | 'sides' | 'drinks' | 'desserts' | 'all';
  tags?: string[];
  bannerText?: string; // e.g., "SAVE 15%"
  badge?: 'POPULAR' | 'SIGNATURE' | 'BESTSELLER' | 'HOT' | 'SPICY' | 'NEW' | 'EXCLUSIVE' | null;
  nutrition?: {
    protein: string;
    carbs: string;
    fat: string;
  };
}

export interface CartItem {
  id: string; // unique cart item id (to allow multiple versions of same item with different customizations)
  menuItem: MenuItem;
  quantity: number;
  customIngredients?: CustomIngredient[];
  notes?: string;
  totalPrice: number;
}

export interface CustomIngredient {
  id: string;
  name: string;
  category: 'bun' | 'patty' | 'cheese' | 'veggie' | 'sauce';
  price: number;
  calories: number;
  color: string; // Tailwind color or custom style
  height: string; // visual heights
  zIndex: number;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface LocationItem {
  name: string;
  rating: number;
  reviewCount: number;
  address: string;
  phone: string;
  tags: string[];
}
