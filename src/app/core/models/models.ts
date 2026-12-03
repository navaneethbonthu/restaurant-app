export interface Category { id: number; name: string; icon: string; }

export interface FoodItem {
  id: number; name: string; description: string; price: number;
  image: string; categoryId: number; rating: number; isVeg: boolean;
}

export interface CartItem { item: FoodItem; quantity: number; }

export interface Order {
  id: string; items: CartItem[]; customer: { name: string; phone: string; email: string };
  type: 'delivery' | 'pickup'; address?: string;
  subtotal: number; tax: number; deliveryFee: number; total: number; date: string;
}