import { Injectable } from '@angular/core';
import { Cart } from '../shared/models/Cart';
import { BehaviorSubject, Observable } from 'rxjs';
import { Food } from '../shared/models/Food';
import { CartItem } from '../shared/models/CartItem';
import { jsDocComment } from '@angular/compiler';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cart:Cart=this.getLocalStorage();
  private CartSubject:BehaviorSubject<Cart>=new BehaviorSubject(this.cart);

  constructor() { }


  addtocart(food:Food):void{
    let cartItem=this.cart.items.find((item)=>item.food.id===food.id)
    if(cartItem)
      return;
    this.cart.items.push(new CartItem(food))
    this.setLocacalStorage();
  }

  removeCart(foodId:string):void{
    this.cart.items=this.cart.items.filter((item=>item.food.id !== foodId))
    this.setLocacalStorage();
  }

  changeQuantity(foodId:string,quantity:number)
  {
    let cartitem=this.cart.items.find(item=>item.food.id===foodId)
    if(!cartitem)
      return
    cartitem.quantity=quantity;
    cartitem.price=quantity*cartitem.food.price;
    this.setLocacalStorage();
  }

  clearCart()
  {
    this.cart=new Cart();
    this.setLocacalStorage();
  }

  getObservable():Observable<Cart>
  {
    return this.CartSubject.asObservable();
  }

  getCart():Cart{
    return this.CartSubject.value;
    
  }

  private setLocacalStorage():void{
    this.cart.totalprice=this.cart.items.reduce((prevsum,currentitem)=>prevsum+currentitem.price,0)
    this.cart.totalcount=this.cart.items.reduce((prevsum,currentitem)=>prevsum+currentitem.quantity,0)

    const cartjson=JSON.stringify(this.cart)
    localStorage.setItem('Cart',cartjson)
    this.CartSubject.next(this.cart)
  }
  private getLocalStorage():Cart{
    const cartjson=localStorage.getItem('Cart')
    return cartjson? JSON.parse(cartjson): new Cart();
  }



  
}
