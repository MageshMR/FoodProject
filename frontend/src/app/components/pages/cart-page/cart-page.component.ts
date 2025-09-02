import { Component } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { Cart } from 'src/app/shared/models/Cart';
import { CartItem } from 'src/app/shared/models/CartItem';

@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.css']
})
export class CartPageComponent {
  cart!:Cart;
  constructor(private cartservice:CartService)
  {
    this.cartservice.getObservable().subscribe((cart)=>{
      this.cart=cart;
    })
  }

  removeFromCart(cartItem:CartItem)
  {
    this.cartservice.removeCart(cartItem.food.id)
  }

 chanageQuantity(cartItem:CartItem,quantitytoString:string)
 {
  const quantity=parseInt(quantitytoString);
  this.cartservice.changeQuantity(cartItem.food.id,quantity)
 }

}
