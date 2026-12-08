import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-mini-cart',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, RouterLink],
  templateUrl: './mini-cart.html',
  styleUrl: './mini-cart.css',
})
export class MiniCart {
  @Input() isOpen = false;
  @Output() closeCart = new EventEmitter<void>();

  private cartService = inject(CartService);

  cartItems$ = this.cartService.cartItems$;
  totalPrice$ = this.cartService.totalPrice$;

  close(): void {
    this.closeCart.emit();
  }

  increase(productId: string, quantity: number): void {
  this.cartService.updateQuantity(productId, quantity + 1);
}

  decrease(productId: string, quantity: number): void {
    if (quantity > 1) {
      this.cartService.updateQuantity(productId, quantity - 1);
    }
  }

  remove(productId: string): void {
    this.cartService.removeFromCart(productId);
  }
}