
import { Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { NavbarComponent } from '../../shared/components/navbar/navbar';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NavbarComponent],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.component.css'
})
export class ShoppingCartComponent {

  private cartService = inject(CartService);

  cartItem$ = this.cartService.cartItems$;
  totalPice$ = this.cartService.totalPrice$;

  isCheckOpen = false;

  openCheckout(): void {
    if (this.cartService.getCartItems().length === 0) {
      return;
    }

    this.isCheckOpen = true;
  }

  closeCkeckout(): void {
    this.isCheckOpen = false;
  }
}
