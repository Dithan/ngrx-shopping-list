import { Component, Input, input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadShoppingList } from '../store/shopping-list.actions';

@Component({
  selector: 'app-shopping-list',
  imports: [],
  templateUrl: './shopping-list.html',
  styleUrl: './shopping-list.scss',
})
export class ShoppingList implements OnInit {
  @Input() ingredients?: any[];
  constructor(private store: Store) {
    this.store.dispatch(loadShoppingList());
  }

  ngOnInit(): void {}
}
