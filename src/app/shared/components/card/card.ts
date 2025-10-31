import {Component, EventEmitter, inject, Input, Output, signal} from '@angular/core';
import {Car } from '../../models/product.model';
import {CurrencyPipe, NgOptimizedImage} from '@angular/common';
import {MatExpansionPanel} from '@angular/material/expansion';
import {Button} from '../../ui/button/button';
import {Router} from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [
    NgOptimizedImage,
    CurrencyPipe,
    MatExpansionPanel,
    Button
  ],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  @Input({ required: true }) car!: Car;
  @Output() select = new EventEmitter<Car>();
  private router = inject(Router);

  open = signal(false);

  toggle(): void {
    this.open.set(!this.open());
    this.select.emit(this.car);
  }

  onDetails() {
    this.router.navigate(['/cars', encodeURIComponent(this.car.id)]);
  }
}
