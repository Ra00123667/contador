import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-contador',
  templateUrl: './contador.page.html',
  styleUrls: ['./contador.page.scss'],
  standalone: false,
})
export class ContadorPage implements OnInit {
  count: number = 0;
  step: number = 1;

  constructor() { }

  ngOnInit() {
    this.loadFromLocalStorage();
  }

  loadFromLocalStorage() {
    const savedCount = localStorage.getItem('contador_value');
    if (savedCount !== null) {
      this.count = parseInt(savedCount, 10);
      if (isNaN(this.count) || this.count < 0) {
        this.count = 0;
      }
    }
  }

  saveToLocalStorage() {
    localStorage.setItem('contador_value', this.count.toString());
  }

  increment() {
    this.count += this.step;
    this.saveToLocalStorage();
  }

  decrement() {
    this.count -= this.step;
    if (this.count < 0) {
      this.count = 0; // Prevent negative values based on preference
    }
    this.saveToLocalStorage();
  }

  reset() {
    this.count = 0;
    this.saveToLocalStorage();
  }
}
