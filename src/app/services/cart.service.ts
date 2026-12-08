import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { Products } from '../models/products-models';
import { cartItem } from '../data/cart-item.model';

const STORAGE_KEY = 'starsverse-cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<cartItem[]>(this.loadFromStorage());
  cartItems$ = this.cartSubject.asObservable();

  totalQuantity$ = this.cartItems$.pipe(
    map(items => items.reduce((total, item) => total + item.quantity, 0))
  );

  totalPrice$ = this.cartItems$.pipe(
    map(items => items.reduce((total, item) => total + item.product.price * item.quantity, 0))
  );

  private loadFromStorage(): cartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private updateCart(items: cartItem[]): void {
    this.cartSubject.next(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
    }
  }

  addToCart(product: Products): void {
    if (!product.isAvailable || product.isCommingSoon) {
      console.warn('Producto no disponible o próximamente:', product);
      return;
    }

    const currentItems = this.cartSubject.value;
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      const updatedItems = currentItems.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      this.updateCart(updatedItems);
    } else {
      this.updateCart([...currentItems, { product, quantity: 1 }]);
    }
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity < 1) return;
    const updatedItems = this.cartSubject.value.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    this.updateCart(updatedItems);
  }

  removeFromCart(productId: string): void {
    const updatedItems = this.cartSubject.value.filter(item => item.product.id !== productId);
    this.updateCart(updatedItems);
  }

  clearCart(): void {
    this.updateCart([]);
  }
  getCartItems(): cartItem[] {
    return this.cartSubject.value;
  }
}