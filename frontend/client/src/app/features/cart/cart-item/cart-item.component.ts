import { Component, input } from '@angular/core';
import { CartItem } from '../../../shared/models/cart';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { MatButton, MatIconButton } from '@angular/material/button';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [
    RouterLink,
    MatButton,
    MatIcon,
    MatIconButton,
    CurrencyPipe
  ],
  selector: 'app-cart-item',
  styleUrl: './cart-item.component.scss',
  templateUrl: './cart-item.component.html',
})
export class CartItemComponent {
  item = input.required<CartItem>();
}
