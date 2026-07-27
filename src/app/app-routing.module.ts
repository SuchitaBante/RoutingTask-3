import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './shared/components/home/home.component';
import { ProductdashboardComponent } from './shared/components/productdashboard/productdashboard.component';
import { ProductFormComponent } from './shared/components/product-form/product-form.component';
import { ProductComponent } from './shared/components/product/product.component';
import { UserdashboardComponent } from './shared/components/userdashboard/userdashboard.component';
import { UserComponent } from './shared/components/user/user.component';
import { UserFormComponent } from './shared/components/user-form/user-form.component';
import { FairsComponent } from './shared/components/fairs/fairs.component';
import { FairsdashboardComponent } from './shared/components/fairsdashboard/fairsdashboard.component';
import { FairdetailsComponent } from './shared/components/fairdetails/fairdetails.component';
import { AuthComponent } from './shared/components/auth/auth.component';
import { HomebannerComponent } from './shared/components/homebanner/homebanner.component';

const routes: Routes = [
  {
    path: '',
    component: AuthComponent
  },
  {
    path: 'home',
    component: HomebannerComponent
  },
  {
path: 'auth',
component:AuthComponent
  }
,
  
  {
    path: 'userdashboard',
    component: UserdashboardComponent,
    children: [
      {
        path: 'adduser',
        component: UserFormComponent
      },
      {
        path: ':userId/edit',
        component: UserFormComponent
      },
      {
        path: ':userId',
        component: UserComponent
      }
    ]
  },

  
  {
    path: 'productdashboard',
    component: ProductdashboardComponent,
    children: [
      {
        path: 'addproduct',
        component: ProductFormComponent
      },
      {
        path: ':productId/edit',
        component: ProductFormComponent
      },
      {
        path: ':productId/remove',
        component: ProductFormComponent
      },
      {
        path: ':productId',
        component: ProductComponent
      }
    ]
  },
{
path: 'fairs',
component:FairsdashboardComponent,
children: [
  {
    path: ':fairsId',
    component: FairdetailsComponent
  }
]
},

  
  {
    path: '**',
    redirectTo: 'home'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }