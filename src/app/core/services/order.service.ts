import { Injectable } from '@angular/core';
import { Order } from '../models/models';

export interface OrderTotals { subtotal: number; tax: number; deliveryFee: number; total: number; }

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly ordersKey = 'orders';
  private readonly lastKey = 'lastOrder';

  readonly TAX_RATE = 0.05;
  readonly DELIVERY_FEE = 40;
  readonly FREE_DELIVERY_ABOVE = 500;

  calculateTotals(subtotal: number, type: 'delivery' | 'pickup'): OrderTotals {
    const tax = Math.round(subtotal * this.TAX_RATE);
    const deliveryFee =
      type === 'pickup' || subtotal === 0 || subtotal >= this.FREE_DELIVERY_ABOVE
        ? 0 : this.DELIVERY_FEE;
    return { subtotal, tax, deliveryFee, total: subtotal + tax + deliveryFee };
  }

  placeOrder(data: Omit<Order, 'id' | 'date'>): Order {
    const order: Order = {
      ...data,
      id: 'ORD-' + Date.now(),
      date: new Date().toISOString()
    };
    const all = this.getOrders();
    all.unshift(order);                                   // newest first
    localStorage.setItem(this.ordersKey, JSON.stringify(all));
    localStorage.setItem(this.lastKey, JSON.stringify(order));
    return order;
  }

  getLastOrder(): Order | null {
    try { return JSON.parse(localStorage.getItem(this.lastKey) || 'null'); }
    catch { return null; }
  }

  getOrders(): Order[] {
    try { return JSON.parse(localStorage.getItem(this.ordersKey) || '[]'); }
    catch { return []; }
  }
}