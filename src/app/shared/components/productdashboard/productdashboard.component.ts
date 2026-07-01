import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/Iproduct.';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-productdashboard',
  templateUrl: './productdashboard.component.html',
  styleUrls: ['./productdashboard.component.scss']
})
export class ProductdashboardComponent implements OnInit {
products: Array<Iproduct>=[]
  constructor(private productservice:ProductService, private router:ActivatedRoute) { }

  ngOnInit(): void {
    this.productservice.fetchproducts().subscribe({
      next: data =>{
        this.products =data
      },
      error: err => {
        console.log(err)
      }
    })
  }
    trackByFun(id:number, product:Iproduct){
      return product.pid
    }
  }
 

  

