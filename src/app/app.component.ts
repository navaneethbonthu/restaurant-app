import { Component } from '@angular/core';
import { PwaService } from './core/services/pwa.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  // title = 'restaurant-app';
  constructor(public pwa: PwaService) {}
}
