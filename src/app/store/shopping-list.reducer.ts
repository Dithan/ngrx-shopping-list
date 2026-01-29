import { createReducer, on } from '@ngrx/store';
import { IShoppingListState } from './shopping-list.state';
import {
  loadShoppingList,
  loadShoppingListError,
  loadShoppingListSucess,
} from './shopping-list.actions';

export const initialState: IShoppingListState = {
  entities: [
    {
      id: 1,
      name: 'Milk',
      quantity: 1,
    },
  ],
  isLoading: false,
};

export const shoppingListReducer = createReducer(
  initialState,
  on(loadShoppingList, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(loadShoppingListSucess, (state, { entities }) => ({
    ...state,
    entities: entities,
    isLoading: false,
  })),
  on(loadShoppingListError, (state) => ({
    ...state,
    isLoading: false,
  })),
);
