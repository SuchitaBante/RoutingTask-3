import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './shared/components/home/home.component';
import { ProductdashboardComponent } from './shared/components/productdashboard/productdashboard.component';
import { ProductFormComponent } from './shared/components/product-form/product-form.component';
import { ProductComponent } from './shared/components/product/product.component';
import { UserdashboardComponent } from './shared/components/userdashboard/userdashboard.component';
import { UserComponent } from './shared/components/user/user.component';
import { UserFormComponent } from './shared/components/user-form/user-form.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: 'userdashboard',
    component: UserdashboardComponent,

    children: [
      {
        path: 'adduser',
        component: UserFormComponent
      },
      {
        path: ':userId',
        component: UserComponent
      },
      {
    path: ':userId/edit',
    component: UserFormComponent
    },
    {
    path: ':userId/remove',
    component: UserFormComponent
    }
  ]
},
  {
    path: 'productdashboard',
    component: ProductdashboardComponent
  },
  {
    path: 'product/addproduct',
    component: ProductFormComponent
  },
  {
    path: 'product/:productId',
    component: ProductComponent
  },
  {
    path: 'product/:productId/edit',
    component: ProductFormComponent
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
