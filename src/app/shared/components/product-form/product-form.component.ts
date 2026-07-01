import { Component, OnInit } from '@angular/core';
import { FormControl, FormControlName, FormGroup, Validators } from '@angular/forms';
import { Iproduct } from '../../models/Iproduct.';
import { SnackbarService } from '../../services/snackbar.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  isInEditMode: boolean = false
  productForm!: FormGroup
  productId!: string
  productobj!: Iproduct
  DisableUpdatebtn: boolean = false

  constructor(private _snackBar: SnackbarService, private router: Router, private routes: ActivatedRoute, private productservice: ProductService) { }

  ngOnInit(): void {
    this.createproductform()
    this.patchproductdata()
  }
  patchproductdata() {
    const id = this.routes.snapshot.paramMap.get('productId');

    if (id) {
      this.productId = id;
      this.isInEditMode = true;

      this.productservice.fetchproductsById(id).subscribe({
        next: (res) => {
          this.productForm.patchValue(res);
        }
      });
    }
  }
  createproductform() {
    this.productForm = new FormGroup({
      pname: new FormControl(null, [Validators.required]),
      pprice: new FormControl(null, [Validators.required]),
      pstatus: new FormControl(null, [Validators.required]),
      pdescription: new FormControl(null, [Validators.required]),
      pimage: new FormControl(null, [Validators.required]),
      canReturn: new FormControl(1)
    })
  }

  onAddProduct() {
    let productobj = this.productForm.value;
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched()
    } else {
      let product: Iproduct = {
        ...this.productForm.value,
        pid: Date.now().toString()
      }
      this.productservice.createProduct(product).subscribe({
        next: res => {
          console.log(res);
          this.productForm.reset()
          this._snackBar.opensnackbar(res.msg)
          this.router.navigate(['/productdashboard'])

        },
        error: err => {
          console.log(err);
        }

      })
    }

  }
onUpdate(){
if(this.productForm.invalid){
  this.productForm.markAllAsTouched()
}else{
  let UpdatedObj:Iproduct={
    ...this.productForm.value,
    pid: this.productId
  }
  this.productservice.onUpdateProduct(UpdatedObj).subscribe({
    next:res =>{
      this.productForm.reset()
      this.isInEditMode=false
      this._snackBar.opensnackbar(res.msg)
      this.router.navigate(['productdashboard'])
    },
    error: err=>{
      console.log(err)
    }
  })
}



  
}


}


