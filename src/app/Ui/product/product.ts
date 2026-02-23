import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products: any[] = [];
  errorMessage = '';

  constructor(private apiservice: Apiservice) {}

  ngOnInit() {
    this.apiservice.getproducts().subscribe({
      next: (data: any) => {
        const products = Array.isArray(data) ? data : data?.products;
        this.products = Array.isArray(products) ? products : [];
        console.log('Products response', data);
      },
      error: (err) => {
        console.error('Failed to load products', err);
        this.errorMessage =
          'Unable to load products at the moment. Please try again later.';
      },
    });
  }
}
