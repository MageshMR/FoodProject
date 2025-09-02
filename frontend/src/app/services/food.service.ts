import { Injectable } from '@angular/core';
import { sample_foods, sample_tags } from 'src/data';
import {Food} from '../shared/models/Food'
import {Tag} from '../shared/models/Tag'
import { map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import {FOOD_URL,FOOD_BY_SEARCH_URL,FOOD_TAGS_URL,FOOD_BY_SEARCH_TAG_URL,FOOD_BY_ID_URL} from '../shared/constants/urls'

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  constructor(private http:HttpClient) { }
  getAll():Observable<Food[]>{
    return this.http.get<Food[]>(FOOD_URL)
  }

  getAllBySearch(searchTerm:string):Observable<Food[]>
  {
    return this.http.get<Food[]>(FOOD_BY_SEARCH_URL+searchTerm)
  }

  getAllTag():Observable<Tag[]>
  {
    return this.http.get<Tag[]>(FOOD_TAGS_URL)
  }
  getAllFoodByTag(tag:string):Observable<Food[]>{
    return tag =='All'?
    this.getAll():
    this.http.get<Food[]>(FOOD_BY_SEARCH_TAG_URL+tag)
  }
 getFoodById(foodId:string):Observable<Food>
 {
  return this.http.get<Food>(`http://localhost:5000/api/foods/${foodId}`)
 }


}
