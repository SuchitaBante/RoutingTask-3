import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
msg!:string
  constructor(private snackBar:MatSnackBar ) { }
  opensnackbar(msg:string){
    this.snackBar.open(msg, "Close",{
      horizontalPosition:'center',
      verticalPosition:'bottom',
      duration:3000
    })
  }


}
