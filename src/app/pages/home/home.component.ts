import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { ProductCardComponent } from '../../shared/components/product-card/product-card';
import { CategoryCard } from '../../shared/components/category-card/category-card';

import { PRODUCTS } from '../../data/products';
import { CATEGORIES } from '../../data/categories';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-home',
  imports: [NavbarComponent, ProductCardComponent, CategoryCard, Footer],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  products = PRODUCTS;
  categories = CATEGORIES;

  get offerProduct() {
    return this.products.filter(
      product => product.precioOriginal !== undefined && product.precioOriginal > product.price

    );
  }
 
  get newProduct() {
    const today = new Date();
    today.setHours(23, 59, 59, 999);

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    thirtyDaysAgo.setHours(0, 0, 0, 0);

    return this.products
      .filter(product => {
        if (!product.fechaAgregado) return false;
        if (product.isCommingSoon) return false;
        if (product.isAvailable === false) return false;

        const addedDate = new Date(`${product.fechaAgregado}T00:00:00`);

        return addedDate >= thirtyDaysAgo && addedDate <= today;
      })
      .sort((a, b) =>
        b.fechaAgregado!.localeCompare(a.fechaAgregado!)
      )
      .slice(0, 4);
  }

  get featuredProduct() {
    return this.products.slice(0,4);
  }

  get comingSoonProducts(){
    const today = new Date().toISOString().split('T')[0];
    
    return this.products.filter(product =>
      product.isCommingSoon &&
      product.releaseDate &&
      product.releaseDate >= today
    );
  }

 constructor(private router: Router){
 }
  searchProducts(){
    this.router.navigate(['/product']);
  }
}
