import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel } from '@angular/material/select';
import { RouterLink } from '@angular/router';

@Component({
  imports: [
    MatButton,
    RouterLink,
    MatFormField,
    MatLabel,
    MatInput
  ],
  selector: 'app-order-summary',
  styleUrl: './order-summary.component.scss',
  templateUrl: './order-summary.component.html',
})
export class OrderSummaryComponent {}
