import { Component } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CartService } from 'src/app/services/cart.service';
import { FoodService } from 'src/app/services/food.service';
import { Food } from 'src/app/shared/models/Food';


@Component({
  selector: 'app-food-page',
  templateUrl: './food-page.component.html',
  styleUrls: ['./food-page.component.css']
})
export class FoodPageComponent {
  food!:Food;

  constructor(private activateroute:ActivatedRoute,private foodservice:FoodService,private cartservice:CartService,private router:Router)
  {
    let foodObservable:Observable<Food>;
    
    this.activateroute.params.subscribe((param)=>{
      if(param.foodId)
      {
        foodservice.getFoodById(param.foodId).subscribe((serverfood)=>{
          this.food=serverfood
        })
      }
    
    })

  }

  addToCart()
  {
    this.cartservice.addtocart(this.food);
    this.router.navigateByUrl('/cart-page')
  }
}
