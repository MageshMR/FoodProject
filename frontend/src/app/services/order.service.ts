import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Order } from '../shared/models/Order';
import { ORDERS_CREATE_URL, ORDERS_NEW_ORDER_URL, ORDERS_PAYMENT_URL } from '../shared/constants/urls';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private http:HttpClient) { }
  create(order:Order)
  {
    return this.http.post<Order>(ORDERS_CREATE_URL,order);
  }
  getNewOrderForCurrentUser():Observable<Order>
  {
   return this.http.get<Order>(ORDERS_NEW_ORDER_URL);
  }
  pay(order:Order):Observable<string>{
    return this.http.post<string>(ORDERS_PAYMENT_URL,order)

  }
}
