import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [],
  standalone:true,
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
 id = '';
  route = inject(ActivatedRoute);
   ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') ?? '';
  }
}