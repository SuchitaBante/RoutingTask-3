import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { SnackbarService } from '../../services/snackbar.service';
import { ActivatedRoute, Router } from '@angular/router';
import { skip } from 'rxjs';
import { Iuser } from '../../models/Iuser';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  isInEditMode: boolean = false
  userForm!: FormGroup
  userId!: string


  constructor(private userservice: UserService, private snackBar: SnackbarService, private router: Router, private routes: ActivatedRoute) { }

  ngOnInit(): void {
    this.createUserForm();
    this.patchUserData();
    this.userForm.get('isAddSame')?.valueChanges.subscribe(res => {
      const currentAddress = this.userForm.get('address.current')?.value;

      if (res) {
        this.userForm.get('address.permanent')?.patchValue(currentAddress);

      } else {
        this.userForm.get('address.permanent')?.reset({
          country: 'India'
        })
      }
    })
    this.userForm.get('address.current')?.valueChanges.subscribe(address => {
      if (this.userForm.get('isAddSame')?.value) {
        this.userForm.get('address.permanent')?.patchValue(address);
      }
    })
  }
  onAddSkill() {

  if (this.skillArr.length > 0) {
    const lastSkill = this.skillArr.at(this.skillArr.length - 1);

    if (!lastSkill.value || lastSkill.value.trim() === '') {
      lastSkill.markAsTouched();
      return;
    }
  }

  this.skillArr.push(
    new FormControl('', Validators.required)
  );
}
  get skillArr(): FormArray {
    return this.userForm.get('skills') as FormArray;
  }

  get formControls() {
    return this.userForm.controls
  }
  patchUserData() {
    this.routes.paramMap.subscribe(params => {
      this.userId = params.get('userId')!;

      if (this.userId) {
        this.isInEditMode = true;
        this.userservice.fetchUserById(this.userId).subscribe({
          next: res => {
            console.log('Fetched User:', res);
            this.skillArr.clear();
            res.skills.forEach(skill => {
              this.skillArr.push(
                new FormControl(skill, Validators.required)
              );
            });
            this.userForm.patchValue(res);
          }
        })

      }
    })
  }
  createUserForm() {
    this.userForm = new FormGroup({
      userName: new FormControl(null, [Validators.required]),
      userRole: new FormControl('Candidate'),
      profileDescription: new FormControl(null, [Validators.required]),
      profileImage: new FormControl(null, [Validators.required]),
      experienceYears: new FormControl(null, [Validators.required]),
      isActive: new FormControl(null, [Validators.required]),
      isAddSame: new FormControl(false),
      skills: new FormArray([]),

      address: new FormGroup({
        current: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl(null, [Validators.required]),
          zipcode: new FormControl(null, [Validators.required])
        }),
        permanent: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl(null, [Validators.required]),
          zipcode: new FormControl(null)
        })
      })

    })
  }
 onAddUser() {

  if (this.userForm.invalid) {
    this.userForm.markAllAsTouched();
    return;
  }

  const user: Iuser = {
    ...this.userForm.value,
    userId: Date.now().toString()
  };

  this.userservice.createuser(user).subscribe({
    next: res => {
      console.log(res);
      this.userForm.reset();
      this.skillArr.clear();
      this.snackBar.opensnackbar(res.msg);
      this.router.navigate(['/userdashboard']);
    },
    error: err => {
      console.log(err);
    }
  });

}

  onUpdateUser() {

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched()
    } else {
      let UpdatedObj: Iuser = {
        ...this.userForm.value,
        userId: this.userId
      }
      this.userservice.onUpdateUser(UpdatedObj).subscribe({
        next: res => {
          this.isInEditMode = false
          this.userForm.reset()
          this.snackBar.opensnackbar(res.msg)
          this.router.navigate(['userdashboard'])
        },
        error: err => {
          console.log(err)
        }
      })
    }


  }
 onRemoveSkill(index: number) {
  this.skillArr.removeAt(index);
}
}

