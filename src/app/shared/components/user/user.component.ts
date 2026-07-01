import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';
import { Iuser } from '../../models/Iuser';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {
  user!: Iuser
  userId!: string
  constructor(private routes: ActivatedRoute, private userservice: UserService, private router: Router, private matDialog: MatDialog, private snckbar: SnackbarService) { }

  ngOnInit(): void {
    this.fetchUsers()
  }
  fetchUsers() {
    this.routes.paramMap.subscribe(params => {
      this.userId = params.get('userId')!;
      console.log('Selected User:', this.userId);
      if (this.userId) {
        this.userservice.fetchUserById(this.userId).subscribe({
          next: (data: Iuser) => {
            this.user = data;
          },
          error: (err) => {
            console.error(err);
          }
        });
      }

    })
  }
  onRemoveUser() {
    let config = new MatDialogConfig()
    config.width = '400px'
    config.disableClose = true
    config.data = `Are You Sure you want to Remove the User With Id${this.userId}`;

    let matRef = this.matDialog.open(GetConfirmComponent, config)
    matRef.afterClosed().subscribe(res => {
      this.userservice.removeUser(this.userId).subscribe({
        next: res => {
          this.snckbar.opensnackbar(res.msg)
          const user = this.userservice.userArr;

          if (user.length > 0) {
            this.router.navigate([
              '/userdashboard', user[0].userId
            ]);
          } else {
            this.router.navigate(['/userdashboard']);
          
        }
      },
          error: err => {
            console.log(err)
          }
        
      })
    })


  }
}