import { Injectable, signal } from '@angular/core';
import { Product } from '../models/products.models';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cart = signal<Product[]>([ 
  ]);

  removeFromCart(id:number){
    this.cart.set(this.cart().filter((p) => p.id !== id))
  }

  addToCart(product: Product){
    this.cart.set([...this.cart(),product])
  }

  constructor() { }
}
