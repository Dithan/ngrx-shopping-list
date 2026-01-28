import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShoppingList } from './shopping-list/shopping-list';
import { AddIngredient } from "./add-ingredient/add-ingredient";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ShoppingList, AddIngredient],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('ngrx-shopping-list');

  ingredients?: any[] = [
    {name: 'Apples', amount: 5},
    {name: 'Tomatoes', amount: 10},
  ];
}
