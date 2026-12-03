import { TestBed } from '@angular/core/testing';

import { CartNotEmptyGuard } from './cart-not-empty.guard';

describe('CartNotEmptyGuard', () => {
  let guard: CartNotEmptyGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(CartNotEmptyGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
