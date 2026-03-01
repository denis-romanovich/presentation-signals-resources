import { makeAutoObservable } from 'mobx';

class CartStore {
  count = 0;

  constructor() {
    makeAutoObservable(this);
  }

  addToCart() {
    this.count++;
  }
}

export const cartStore = new CartStore();