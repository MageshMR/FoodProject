import { Component } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import {User} from '../../../shared/models/User'
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  cartQuantity=0;
  user!:User;
  constructor(private cartservice:CartService,private userService:UserService)
  {
    this.cartservice.getObservable().subscribe((cart)=>{
      this.cartQuantity=cart.totalcount;
    })

    this.userService.userObservable.subscribe((user) => {
      this.user = user;
    })
  }

  logout()
  {
    this.userService.logout();
  }

  get isAuth()
  {
    return this.user.token
  }




}
