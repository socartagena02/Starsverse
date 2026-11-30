import { Component, Input } from '@angular/core';
import { Category } from '../../../models/category-models';

@Component({
  selector: 'app-category-card',
  templateUrl: './category-card.html',
  styleUrl: './category-card.css',
})
export class CategoryCard {
  @Input({ required: true }) category! : Category;
}
