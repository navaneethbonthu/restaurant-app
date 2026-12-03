import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoodCardSkeletonComponent } from './food-card-skeleton.component';

describe('FoodCardSkeletonComponent', () => {
  let component: FoodCardSkeletonComponent;
  let fixture: ComponentFixture<FoodCardSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FoodCardSkeletonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FoodCardSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
