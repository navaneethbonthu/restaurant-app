import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { ToastModule } from 'primeng/toast';
import { SkeletonModule } from 'primeng/skeleton';
import { NgModule } from '@angular/core';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav.component';
import { FoodCardComponent } from './components/food-card/food-card.component';
import { HeaderComponent } from './components/header/header.component';
import { QuantitySelectorComponent } from './components/quantity-selector/quantity-selector.component';

const PRIME = [ButtonModule, InputTextModule, InputTextareaModule, ToastModule, SkeletonModule];
const COMPONENTS = [HeaderComponent, BottomNavComponent, FoodCardComponent, QuantitySelectorComponent];

@NgModule({
  declarations: COMPONENTS,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, ...PRIME],
  exports: [CommonModule, RouterModule, ReactiveFormsModule, ...PRIME, ...COMPONENTS]
})
export class SharedModule {}


