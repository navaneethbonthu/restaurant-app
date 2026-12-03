import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { cartNotEmptyGuard } from './core/guards/cart-not-empty.guard';

const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/home/home.module').then((m) => m.HomeModule),
  },
  {
    path: 'menu',
    loadChildren: () =>
      import('./features/menu/menu.module').then((m) => m.MenuModule),
  },
  {
    path: 'item/:id',
    loadChildren: () =>
      import('./features/item-detail/item-detail.module').then(
        (m) => m.ItemDetailModule,
      ),
  },
  {
    path: 'cart',
    loadChildren: () =>
      import('./features/cart/cart.module').then((m) => m.CartModule),
  },
  {
    path: 'checkout',
    canActivate: [cartNotEmptyGuard], // no "Guard" class, just the function
    loadChildren: () =>
      import('./features/checkout/checkout.module').then(
        (m) => m.CheckoutModule,
      ),
  },
  {
    path: 'confirmation',
    loadChildren: () =>
      import('./features/order-confirmation/order-confirmation.module').then(
        (m) => m.OrderConfirmationModule,
      ),
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
