import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';
import { Order } from 'src/app/shared/models/Order';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent {
  order:Order=new Order();
  constructor(private orderservice:OrderService,private router:Router)
  {
       this.orderservice.getNewOrderForCurrentUser().subscribe({
        next:(order)=>{
        this.order=order;
        },
      error:()=>{
      router.navigateByUrl('/checkout')
      }})
  }
}
