import { Component } from '@angular/core';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-food-card-skeleton',
  templateUrl: './food-card-skeleton.component.html',
  styleUrls: ['./food-card-skeleton.component.scss'],
  standalone: true,
  imports: [SkeletonModule]
})
export class FoodCardSkeletonComponent {

}
