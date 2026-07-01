import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ProductComponent } from './shared/components/product/product.component';
import { ProductdashboardComponent } from './shared/components/productdashboard/productdashboard.component';
import { ProductFormComponent } from './shared/components/product-form/product-form.component';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';
import {MatDialogModule} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { HomeComponent } from './shared/components/home/home.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { MatButtonModule } from "@angular/material/button";
import { UserComponent } from './shared/components/user/user.component';
import { UserdashboardComponent } from './shared/components/userdashboard/userdashboard.component';
import { UserFormComponent } from './shared/components/user-form/user-form.component';
import {MatChipsModule} from '@angular/material/chips';
import {MatCardModule} from '@angular/material/card';

@NgModule({
  declarations: [
    AppComponent,
    ProductComponent,
    ProductdashboardComponent,
    ProductFormComponent,
    GetConfirmComponent,
    HomeComponent,
    NavbarComponent,
    UserComponent,
    UserdashboardComponent,
    UserFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatDialogModule,
    MatIconModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    FormsModule,
    MatButtonModule,
    MatChipsModule,
    MatCardModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
