import { createAction, props } from '@ngrx/store';
import { IShoppingListItem } from './shopping-list.state';

export const loadShoppingList = createAction('[Shopping List] Load Shoping List');
export const loadShoppingListSucess = createAction(
  '[Shopping List] Load Shopping List Sucess',
  props<{ entities: IShoppingListItem[] }>(),
);
export const loadShoppingListError = createAction('[Shopping List] load Shopping List Error');
