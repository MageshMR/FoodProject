import { Component, OnInit } from '@angular/core';
import { FoodService } from 'src/app/services/food.service';
import {Food} from '../../../shared/models/Food'
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{
  foods:Food[]=[];
  constructor(private foodservices:FoodService,private activateroute:ActivatedRoute)
  {
    
  }

 ngOnInit(): void {
   this.loadAndSearchData();
  }

 loadAndSearchData()
 {
   this.activateroute.params.subscribe((param)=>
    {
      let foodObservable:Observable<Food[]>;
      if(param.searchTerm)
      {
        foodObservable=this.foodservices.getAllBySearch(param.searchTerm);
      }else if(param.tag)
      {
        foodObservable=this.foodservices.getAllFoodByTag(param.tag);
      }
      else{
        foodObservable=this.foodservices.getAll();
      }

      foodObservable.subscribe((serverFood)=>
      {
        console.log(serverFood);
        this.foods=serverFood;
      })
    })
 }
  
}
