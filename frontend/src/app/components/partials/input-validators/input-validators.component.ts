import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AbstractControl } from '@angular/forms';

const VALIDATORS_MESSAGE:any={
  required:'should not be empty',
  email:'email is not Valid',
  minlength: 'Field is too short',
  notMatch: 'Password and Confirm does not match'
}


@Component({
  selector: 'input-validators',
  templateUrl: './input-validators.component.html',
  styleUrls: ['./input-validators.component.css']
})
export class InputValidatorsComponent implements OnInit,OnChanges{

  @Input()
  control!:AbstractControl;
  @Input()
  shownErrorWhen:boolean=true;
  errorMessage:string[]=[]

  ngOnChanges(changes: SimpleChanges): void {
    this.checkValidator();
  }

  ngOnInit(): void {
    this.control.statusChanges.subscribe(()=>{
    this.checkValidator();
  }) 

  this.control.valueChanges.subscribe(()=>{
    this.checkValidator();
  })
 }

  checkValidator()
  {
    const errors=this.control.errors;
    if(!errors)
    {
      this.errorMessage=[]
      return
    }
    const errorkey=Object.keys(errors)
    this.errorMessage=errorkey.map(key=>VALIDATORS_MESSAGE[key])
  }

}
