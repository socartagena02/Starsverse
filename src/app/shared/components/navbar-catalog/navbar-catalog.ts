import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MiniCart } from '../mini-cart/mini-cart';

@Component({
  selector: 'app-navbar-catalog',
  imports: [MiniCart],
  templateUrl: './navbar-catalog.html',
  styleUrl: './navbar-catalog.css'
})
export class NavbarCatalog {
  isMiniCartOpen = false;
  constructor(private router: Router) {
  }
  goToLogin(): void{
    this.router.navigate(['/login']);
  }
}
