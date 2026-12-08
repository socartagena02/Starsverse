import { Products } from "../models/products-models";

export interface cartItem {
    product: Products;
    quantity: number;
}