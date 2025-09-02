import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User } from '../shared/models/User'
import {IUserLogin} from '../shared/models/IUserLogin'
import { HttpClient } from '@angular/common/http';
import { USER_LOGIN_URL,USER_REGISTER_URL } from '../shared/constants/urls';
import { ToastrService } from 'ngx-toastr';
import { UserRegister } from '../shared/models/UserRegister';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  
  USER_KEY="user"

  private userSubject=new BehaviorSubject<User>(this.getLocalStorage());
  public userObservable:Observable<User>;
  constructor(private http:HttpClient,private toasterService:ToastrService) { 
    this.userObservable=this.userSubject.asObservable();
  }


  login(userLogin:IUserLogin):Observable<User>{  
    return this.http.post<User>(USER_LOGIN_URL,userLogin).pipe(tap({
      next:(user:User)=>{
        this.setLocalStorage(user);
        localStorage.setItem('token',user.token)
        this.userSubject.next(user);
        this.toasterService.success(
          `welcome to FoodMine ${user.name}!
          Login Successfull`
        )
      },
      error:(errorResponse:any)=>{
        this.toasterService.error(errorResponse.error,"Login Failed");
      }
    })
   );  
  }


  register(userRegiser:UserRegister): Observable<User>{
    return this.http.post<User>('http://localhost:5000/api/users/register',userRegiser).pipe(
      tap({
        next: (user) => {
          this.setLocalStorage(user);
          localStorage.setItem('token',user.token)
          this.userSubject.next(user);
          this.toasterService.success(
            `Welcome to the Foodmine ${user.name}`,
            'Register Successful'
          )
        },
        error: (errorResponse) => {
          this.toasterService.error(errorResponse.error,
            'Register Failed')
        }
      })
    )
  }

  logout()
  {
    this.userSubject.next(new User());
    localStorage.removeItem(this.USER_KEY)
    localStorage.removeItem('token')
    window.location.reload();
  }

  private setLocalStorage(user:User)
  {
    localStorage.setItem(this.USER_KEY,JSON.stringify(user));
  }
  private getLocalStorage():User{
    const user=localStorage.getItem(this.USER_KEY)
    if(user)
    {
      return JSON.parse(user) as User
    }
    return new User();
  }

  public get currentUser():User
  {
    return this.userSubject.value;
  }
}
