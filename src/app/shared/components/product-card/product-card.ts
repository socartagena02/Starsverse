import { Component, Input } from "@angular/core";
import { CurrencyPipe } from "@angular/common";
import { Products } from "../../../models/products-models";
import { RouterLink } from "@angular/router";

@Component({
    selector: 'app-product-card',
    standalone: true,
    imports: [CurrencyPipe, RouterLink],
    templateUrl:'./product-card.html',
    styleUrl:'./product-card.css',
})

export class ProductCardComponent {
    @Input({ required: true }) product!: Products;
    
    get discountPercentage(): number {
        if (!this.product.precioOriginal || this.product.precioOriginal <= this.product.price){
            return 0;
        }
        return Math.round(
            ((this.product.precioOriginal - this.product.price)/ this.product.precioOriginal)*100
        );
    }
    get isComingSoon(): boolean {
        return this.product.isCommingSoon == true && this.product.isAvailable === false;
    }
}