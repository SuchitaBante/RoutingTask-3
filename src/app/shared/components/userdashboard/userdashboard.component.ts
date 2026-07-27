import { Component, OnInit } from '@angular/core';
import { Iuser } from '../../models/Iuser';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-userdashboard',
  templateUrl: './userdashboard.component.html',
  styleUrls: ['./userdashboard.component.scss']
})
export class UserdashboardComponent implements OnInit {
 UserArr!:Array<Iuser>

  constructor(private userservice:UserService, private snackBar:SnackbarService, private router:Router) { }

  ngOnInit(): void {
    this.getUsers()
  }
getUsers(){
this.userservice.fetchUsers().subscribe({
  next:data=>{
    this.UserArr=data
    if (this.UserArr.length>0){
      this.router.navigate([
        '/userdashboard', this.UserArr[0].userId
      ])
    }
  },
  error: err =>{
    this.snackBar.opensnackbar(err)
  }
})
}
   
}
 