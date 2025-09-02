import { Component, Input } from '@angular/core';
import { Order } from 'src/app/shared/models/Order';

@Component({
  selector: 'order-items',
  templateUrl: './order-items.component.html',
  styleUrls: ['./order-items.component.css']
})
export class OrderItemsComponent {

  @Input()
  order!:Order;

  orderdetail!:Order;

  set orderdetails(order:Order)
  {
    this.orderdetail=order;
  }

  get orderdetails()
  {
    return this.orderdetail;
  }

  constructor()
  {

  }
}
