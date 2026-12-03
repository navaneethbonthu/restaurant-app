import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { combineLatest } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { CartService } from 'src/app/core/services/cart.service';
import { OrderService } from 'src/app/core/services/order.service';


type OrderType = 'delivery' | 'pickup';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent {
  placing = false;

  form = this.fb.nonNullable.group({
    name:    ['', [Validators.required, Validators.minLength(3)]],
    phone:   ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    email:   ['', [Validators.required, Validators.email]],
    type:    ['delivery' as OrderType],
    address: ['', Validators.required],
    pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
    notes:   ['']
  });

  items$ = this.cart.items$;

  // recalculates whenever the cart or the Delivery/Pickup choice changes
  totals$ = combineLatest([
    this.cart.subtotal$,
    this.form.controls.type.valueChanges.pipe(startWith(this.form.controls.type.value))
  ]).pipe(map(([subtotal, type]) => this.orders.calculateTotals(subtotal, type)));

  constructor(
    private fb: FormBuilder,
    private cart: CartService,
    private orders: OrderService,
    private router: Router
  ) {}

  get isDelivery() { return this.form.controls.type.value === 'delivery'; }

  setType(type: OrderType) {
    const { type: typeCtrl, address, pincode } = this.form.controls;
    typeCtrl.setValue(type);

    if (type === 'delivery') {
      address.setValidators([Validators.required]);
      pincode.setValidators([Validators.required, Validators.pattern(/^\d{6}$/)]);
    } else {
      address.clearValidators();
      pincode.clearValidators();
      address.reset('');
      pincode.reset('');
    }
    address.updateValueAndValidity();
    pincode.updateValueAndValidity();
  }

  showError(name: keyof typeof this.form.controls) {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  placeOrder() {
    if (this.placing) { return; }

    if (this.form.invalid) {
      this.form.markAllAsTouched();          // reveals every error at once
      return;
    }
    const items = this.cart.snapshot;
    if (!items.length) { this.router.navigate(['/cart']); return; }

    this.placing = true;
    const v = this.form.getRawValue();
    const totals = this.orders.calculateTotals(
      items.reduce((s, x) => s + x.item.price * x.quantity, 0), v.type);

    this.orders.placeOrder({
      items,
      customer: { name: v.name.trim(), phone: v.phone, email: v.email.trim() },
      type: v.type,
      address: v.type === 'delivery'
        ? `${v.address.trim()} - ${v.pincode}` : undefined,
      ...totals
    });

    this.cart.clear();
    this.router.navigate(['/confirmation']);
  }
}