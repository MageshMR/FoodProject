import { Component } from '@angular/core';
import { LoadService } from 'src/app/services/load.service';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.css']
})
export class LoadingComponent {
  
  isLoading!:Boolean;
  constructor(private loadingservice :LoadService)
  {
    this.loadingservice.isLoading.subscribe((loading)=>{
      this.isLoading=loading;
    })

  }
}
