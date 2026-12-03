import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FoodItem } from 'src/app/core/models/models';

@Component({
  selector: 'app-food-card',
  templateUrl: './food-card.component.html',
  styleUrls: ['./food-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FoodCardComponent {
  @Input() item!: FoodItem;
  @Input() eager = false;                    // new
  @Output() add = new EventEmitter<FoodItem>();

  onImgError(e: Event) {
    (e.target as HTMLImageElement).src = 'assets/images/placeholder.jpg';
  }
}