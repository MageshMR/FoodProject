import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import { User } from 'src/app/shared/models/User';
import { UserRegister } from 'src/app/shared/models/UserRegister';
import {PasswordsMatchValidator} from '../../../shared/validators/PasswordMatchValidators'

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit{

  registerForm:FormGroup=new FormGroup({})
  isSubmitted = false;


  constructor(private formBuilder: FormBuilder,private userService: UserService,private router:Router,) 
  {

  }

  ngOnInit(): void {
   this.registerForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(5)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(5)]],
      confirmPassword: ['', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]]
    },{
      validators: PasswordsMatchValidator('password','confirmPassword')
    });
  }

  get fc() {
    return this.registerForm.controls;
  }

  submit(){
    this.isSubmitted = true;
    if(this.registerForm.invalid) return;

    const user :UserRegister = {
      name: this.registerForm.value.name,
      email: this.registerForm.value.email,
      password: this.registerForm.value.password,
      confirmpassword: this.registerForm.value.confirmPassword,
      address: this.registerForm.value.address
    };
    this.userService.register(user).subscribe(()=>{
          this.router.navigate(['']);
    })
  }


}
