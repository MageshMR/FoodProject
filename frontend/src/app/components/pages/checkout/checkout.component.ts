import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from 'src/app/services/cart.service';
import { OrderService } from 'src/app/services/order.service';
import { UserService } from 'src/app/services/user.service';
import { Order } from 'src/app/shared/models/Order';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit{
  order:Order=new Order();
  checkoutForm!:FormGroup;
  constructor(private fb:FormBuilder,private cartservice:CartService,private userservice:UserService,private toastservice:ToastrService,private orderservice:OrderService,private router:Router)
  {
    const cart=this.cartservice.getCart();
    this.order.items=cart.items;
    this.order.totalPrice=cart.totalprice;
  }
  ngOnInit(): void {
    let{name,address}=this.userservice.currentUser;
    this.checkoutForm=this.fb.group({
      name: [name,Validators.required],
      address:[address,Validators.required]  
  })
  }

  get fc()
  {
    return this.checkoutForm.controls;
  }

  createOrder()
  {
    if(this.checkoutForm.invalid)
    {
      this.toastservice.warning('Please fill the inputs','Invalid Inputs')
      return;
    }
    this.order.name=this.fc.name.value;
    this.order.address=this.fc.address.value;
    if(!this.order.addressLatLng)   {
      this.toastservice.warning('Please Select on the Map','Invalid Inputs')
      return;
    }
    this.orderservice.create(this.order).subscribe((next)=>{
      this.router.navigate(['/payments'])
    },(error)=>{
      this.toastservice.error(error.error,'Cart')
    })

    
  }
}
