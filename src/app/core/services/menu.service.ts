import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, retry, shareReplay } from 'rxjs/operators';
import { Category, FoodItem } from '../models/models';

interface MenuData {
  categories: Category[];
  items: FoodItem[];
}

@Injectable({ providedIn: 'root' })
export class MenuService {
  // Loaded once, then cached for every subscriber
 private data$ = this.http.get<MenuData>('assets/data/menu.json').pipe(
  retry(1),
  catchError(() => of({ categories: [], items: [] } as MenuData)),
  shareReplay(1)
);

  constructor(private http: HttpClient) {}

  getCategories(): Observable<Category[]> {
    return this.data$.pipe(map(d => d.categories));
  }

  getItems(): Observable<FoodItem[]> {
    return this.data$.pipe(map(d => d.items));
  }

  getItemById(id: number): Observable<FoodItem | undefined> {
    return this.data$.pipe(map(d => d.items.find(i => i.id === id)));
  }
}