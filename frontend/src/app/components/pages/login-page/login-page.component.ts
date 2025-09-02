import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute ,Router} from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {
  loginform:FormGroup;
  isSubmitted=false;
  returnUrl='';

  constructor(private fb:FormBuilder,private router:Router,private activatedRoute:ActivatedRoute,private userservice:UserService)
  {
    this.loginform=this.fb.group({
      email:['',[Validators.required,Validators.email]],
      password:['',Validators.required]
    })
    this.returnUrl=this.activatedRoute.snapshot.queryParams.returnUrl;
  }

  //loginform.control.email
  //fc.email

  get fc(){
    return this.loginform.controls;
  }

  submit()
  {
    this.isSubmitted=true;
    if(this.loginform.invalid)
      return;
    
    this.userservice.login({email:this.fc.email.value,password:this.fc.password.value}).subscribe(()=>{
    this.router.navigateByUrl(this.returnUrl)
    })
  }



}
