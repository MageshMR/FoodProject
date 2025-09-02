import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  searchterm="";
constructor(private route:Router,activatedroute:ActivatedRoute)
{
  activatedroute.params.subscribe((param)=>
  {
    if(param.searchTerm)
    {
      this.searchterm=param.searchTerm;
    }
  })

}
search(term:string)
{
  this.route.navigateByUrl('/search/'+term)
  
}


}
