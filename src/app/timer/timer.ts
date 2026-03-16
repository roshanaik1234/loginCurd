import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-timer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timer.html',
  styleUrl: './timer.css',
})
export class Timer implements OnInit {

  time: Date = new Date();
  interval: any;

  ngOnInit() {
    this.interval = setInterval(() => {
      this.time = new Date();
    }, 1000);
  }
}