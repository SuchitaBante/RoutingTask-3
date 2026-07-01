import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/Iproduct.';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, Router, Routes } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  productobj!: Iproduct
  productId!: string
  constructor(private proservice: ProductService, private router: Router, private routes: ActivatedRoute, private snackBar: MatSnackBar, private matDialog: MatDialog, private _snackbar: SnackbarService) { }

  ngOnInit(): void {
    this.getAllProducts()
  }
  getAllProducts() {

    this.routes.params.subscribe(param => {
      this.productId = param['productId']
      if (this.productId) {
        this.proservice.fetchproductsById(this.productId).subscribe({
          next: data => {
            this.productobj = data
          }
        })
      }
    })


  }

  onEditProduct() {
    this.router.navigate(['/product', this.productId, 'edit'], {
      queryParamsHandling: 'preserve',
      relativeTo: this.routes
    })




  }
  onRemoveproduct() {
    let config = new MatDialogConfig()
    config.width = '400px',
      config.disableClose = true
    config.data = ` Are you Sure you want to Remove the Product With id${this.productId}`;


    let matref = this.matDialog.open(GetConfirmComponent, config)
    matref.afterClosed().subscribe(res => {
      if (res) {
        this.proservice.removeProduct(this.productId).subscribe({
          next: res => {
            this._snackbar.opensnackbar(res.msg)
            this.router.navigate(['productdashboard'])
          },
          error: err => {
            console.log(err)
          }
        })
      }
    })




  }

}
