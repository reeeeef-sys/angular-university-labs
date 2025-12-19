import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 

export interface Product {
  name: string;
  category: string;
  price: number;
  stockCount: number;
}

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css'
})
export class ProductTableComponent {
  products: Product[] = [
    { name: 'Ноутбук', category: 'Електроніка', price: 1500, stockCount: 5 },
    { name: 'Мишка', category: 'Аксесуари', price: 20, stockCount: 15 },
    { name: 'Клавіатура', category: 'Аксесуари', price: 80, stockCount: 0 },
    { name: 'Монітор', category: 'Електроніка', price: 300, stockCount: 3 },
    { name: 'Флешка', category: 'Накопичувачі', price: 45, stockCount: 0 },
    { name: 'Навушники', category: 'Аксесуари', price: 120, stockCount: 8 }
  ];

  getPriceCategory(price: number): string {
    if (price < 50) return 'low';
    if (price <= 200) return 'medium';
    return 'high';
  }
}