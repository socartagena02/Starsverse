
import { Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../models/products-models';
import { PRODUCTS } from '../../data/products';
import { NavbarCatalog } from '../../shared/components/navbar-catalog/navbar-catalog';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CurrencyPipe, NavbarCatalog, Footer],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {

  private route = inject(ActivatedRoute);

  product?: Products;
  selectedImage = 0;
  quantity = 1;

  ngOnInit(): void {
    const id = String(this.route.snapshot.paramMap.get('id'));

    this.product = PRODUCTS.find(p => p.id === id);
  }

  get discountPercentage(): number {
    if (!this.product?.precioOriginal ||
        this.product.precioOriginal <= this.product.price) {
      return 0;
    }

    return Math.round(
      ((this.product.precioOriginal - this.product.price) /
        this.product.precioOriginal) * 100
    );
  }

  selectImage(index: number): void {
    this.selectedImage = index;
  }

  increaseQuantity(): void {
    this.quantity++;
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
}
