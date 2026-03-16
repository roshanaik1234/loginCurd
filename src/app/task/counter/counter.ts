import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  counter: number = 0;
  
  increment() {
    this.counter++;
  }
  decrement() {
    if(this.counter > 0){
     this.counter--;
    }else{
      alert("Counter cannot be negative");
    }    
  }
  reset() {
    this.counter = 0;
  }
}
