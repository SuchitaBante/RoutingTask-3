import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/Iproduct.';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-productdashboard',
  templateUrl: './productdashboard.component.html',
  styleUrls: ['./productdashboard.component.scss']
})
export class ProductdashboardComponent implements OnInit {
products: Iproduct[] = [];
  selectedProductId = '';

  constructor(
    private productservice: ProductService,
    private router: Router,
    private routes: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.productservice.fetchproducts().subscribe({
      next: data => {

        this.products = data;

        if (this.products.length > 0 && !this.routes.firstChild) {
          this.router.navigate(['/productdashboard', this.products[0].pid]);
        }

  
        this.selectedProductId =
          this.routes.firstChild?.snapshot.params['productId'] ||
          this.products[0].pid;
      }
    });

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.selectedProductId =
          this.routes.firstChild?.snapshot.params['productId'] || '';
      });
  }

  trackByFun(index: number, product: Iproduct) {
    return product.pid;
  }
}